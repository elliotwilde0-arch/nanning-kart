import {resetRoad,contact as sampleRoad,roadPlane,steerAxles} from './road.js';
// 卡丁车动力学：固定步长，输入 = 转向[-1..1]/油门[0..1]/刹车[0..1]。
// 动力与传动取自 reg_otk_kz（power.lut 扭矩曲线、6 挡齿比、终传 2.7、14,000 rpm 断油、换挡 130/140 ms，自动升降挡）。
// 纯 JS（无渲染依赖），可在 Node 里跑物理回归。
import { CONFIG, clamp, torqueAt } from './config.js';

const G = 9.81;
const RPM_PER_RAD = 60 / (2 * Math.PI); // 9.5493

export class KartSim {
  constructor(world) {
    this.brakePressure = 0;
    this.world = world; resetRoad(this);
    this.pos = { x: 0, y: 0, z: 0 };
    this.yaw = 0;
    this.vx = 0; this.vz = 0;
    this.yawRate = 0;
    this.steer = 0;
    this.surface = 'ROAD';
    this.normal = { x: 0, y: 1, z: 0 };
    this.grounded = true;
    this.contacts = 0;
    this.lastWallHit = null;
    this.airTime = 0;
    // 传动状态
    this.gear = 1;         // -1 倒车, 1..6 前进挡
    this.rpm = CONFIG.kart.idleRpm;
    this.shiftTimer = 0;
    this.shiftTotal = 0;
    this.shiftTarget = 1;
    this.reverseHold = 0;
    this.shiftCount = 0;
    this.limiterHits = 0;
    this._driveFactor = 0;
  }

  /** 放到 (x,z) 并对齐 yaw；速度归零，贴地，回到 1 挡怠速 */
  placeAt(x, z, yaw, hintY = null) {
    this.brakePressure = 0;
    resetRoad(this); this.pos.x = x; this.pos.z = z;
    this.yaw = yaw;
    this.vx = 0; this.vz = 0; this.yawRate = 0; this.steer = 0;
    this.gear = 1; this.rpm = CONFIG.kart.idleRpm;
    this.shiftTimer = 0; this.shiftTarget = 1; this.reverseHold = 0;
    const fromY = hintY !== null ? hintY + 2 : 500;
    const hit = this.world.groundAt(x, z, fromY) || this.world.groundAt(x, z, 500);
    if (hit) {
      this.pos.y = hit.y;
      this.normal = { x: hit.nx, y: hit.ny, z: hit.nz };
      this.surface = hit.surface;
      this.grounded = true;
      this.airTime = 0;
    } else {
      this.grounded = false;
    }
  }

  get speed() {
    return this.vx * Math.sin(this.yaw) + this.vz * Math.cos(this.yaw);
  }

  get speedKmh() {
    return Math.abs(this.speed) * 3.6;
  }

  get gearLabel() {
    return this.gear < 0 ? 'R' : String(this.gear);
  }

  _beginShift(to, time, dir, events) {
    if (this.shiftTimer > 0) return false;
    this.shiftTarget = to;
    this.shiftTimer = time;
    this.shiftTotal = time;
    this.shiftCount++;
    events.push({ type: 'shift', dir, from: this.gear, to });
    return true;
  }

  /** 固定步推进；返回本步事件（撞墙 / 换挡） */
  step(dt, input) {
    const K = CONFIG.kart;
    const events = [];
    const targetSteer = clamp(input.steer, -1, 1);
    const dS = targetSteer - this.steer;
    const rate = Math.abs(targetSteer) > Math.abs(this.steer) ? K.steerBuildRate : K.steerReturnRate;
    const maxDs = rate * dt;
    this.steer += Math.abs(dS) <= maxDs ? dS : Math.sign(dS) * maxDs;

    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    let vLong = this.vx * s + this.vz * c;
    let vLat = this.vx * c - this.vz * s;
    const surf = CONFIG.surfaces[this.surface] || CONFIG.surfaces.ROAD;
    const gripMu = surf.friction / 0.99;
    sampleRoad(this,s,c,dt);
    let crrMul = 1;
    if (surf.key === 'GRASS') crrMul = 7;
    else if (surf.key === 'RUNOFF') crrMul = 2.2;
    else if (surf.key === 'KERB' || surf.key === 'RUMBLE') crrMul = 1.15;
    const crr = K.crr * crrMul;

    const throttle = clamp(input.throttle, 0, 1);
    // 踏板显示保留真实指令，制动建压约 140 ms，松开立即释放。
    const pedal = clamp(input.brake, 0, 1);
    this.brakePressure = Math.min(pedal, this.brakePressure + dt / .14);
    const brake = this.brakePressure;
    let aLong = 0;
    this.driveAccel=0;

    // ---------- 倒车 / 前进挡切换 ----------
    if (this.gear < 0) {
      if (throttle > 0.05 && vLong > -0.4) {
        this.gear = 1; this.shiftTimer = 0; this.reverseHold = 0; this.rpm = K.idleRpm;
      }
    } else if (vLong < 0.35 && brake > 0.3 && throttle < 0.05) {
      this.reverseHold += dt;
      if (this.reverseHold >= K.reverseHoldTime) {
        this.gear = -1; this.shiftTimer = 0; this.reverseHold = 0;
        events.push({ type: 'shift', dir: 'reverse', from: 1, to: -1 });
      }
    } else {
      this.reverseHold = 0;
    }

    if (this.gear < 0) {
      // ---------- 倒车 ----------
      this.shiftTimer = 0;
      if (brake > 0.02 && vLong > -K.reverseMaxSpeed) aLong -= brake * K.reverseAccel;
      const rpmW = (Math.abs(vLong) / K.wheelRadius) * Math.abs(K.reverseRatio) * K.finalDrive * RPM_PER_RAD;
      this.rpm = clamp(Math.max(rpmW, K.idleRpm), 0, K.limiterRpm + 400);
      this._driveFactor = brake > 0.02 ? 0.5 : 0;
    } else {
      // ---------- 6 挡序列式（自动离合 / 自动换挡）----------
      if (this.shiftTimer > 0) {
        this.shiftTimer -= dt;
        if (this.shiftTimer <= 0) {
          this.shiftTimer = 0;
          this.gear = this.shiftTarget;
          events.push({ type: 'gear', gear: this.gear });
        }
      }
      const ratio = K.gears[this.gear - 1];
      const rpmWheel = (Math.abs(vLong) / K.wheelRadius) * ratio * K.finalDrive * RPM_PER_RAD;
      if (this.shiftTimer <= 0 && vLong > 0.8) {
        if (rpmWheel >= K.shiftUpRpm && this.gear < K.gears.length && throttle > 0.05) {
          this._beginShift(this.gear + 1, K.shiftUpTime, 'up', events);
        } else if (this.gear > 1) {
          const downTh = throttle > 0.05 ? K.shiftDownRpm : K.downshiftCoastRpm;
          if (rpmWheel < downTh) this._beginShift(this.gear - 1, K.shiftDownTime, 'down', events);
        }
      }
      if (this.shiftTimer <= 0) {
        const rpmUse = Math.max(rpmWheel, K.launchRpm);
        if (throttle > 0 && vLong >= -0.3 && rpmUse < K.limiterRpm) {
          const T = torqueAt(rpmUse);
          let fAccel = throttle * T * ratio * K.finalDrive / K.wheelRadius * K.driveEfficiency / K.mass;
          const surfMul = surf.drivable ? gripMu : gripMu * 0.55;
          const cap = K.tractionAccel * Math.min(surfMul,this.rearGrip)*Math.sqrt(1-.72*this.rearUse**2);
          if (fAccel > cap) fAccel = cap;
          this.driveAccel=fAccel;
          aLong += fAccel;
        } else if (rpmUse >= K.limiterRpm && throttle > 0.05) {
          this.limiterHits++;
        }
        // 发动机制动（松油门）：COAST_REF 4 Nm @12500 rpm 随转速缩放
        if (throttle < 0.02 && vLong > 0.4) {
          const coastT = K.coastTorqueRef * (0.35 + Math.min(1, rpmWheel / K.coastRpmRef));
          aLong -= (1-.75*brake) * (coastT * ratio * K.finalDrive) / K.wheelRadius / K.mass;
        }
        this.rpm = clamp(Math.max(rpmWheel, throttle > 0.05 ? K.launchRpm : K.idleRpm), 0, K.limiterRpm + 400);
        this._driveFactor = throttle > 0.05 ? 1 : 0;
      } else {
        this.rpm = clamp(this.rpm - 9000 * dt, K.idleRpm, K.limiterRpm);
        this._driveFactor = 0;
      }
      if (brake > 0 && vLong > 0.05) aLong -= brake * K.brakeDecel * (surf.drivable ? 1 : 0.55) * Math.sqrt(1-.44*(this.frontUse**2+this.rearUse**2)/2);
    }

    // ---------- 阻力 ----------
    const drag = (0.5 * K.airDensity * K.cdA * vLong * Math.abs(vLong)) / K.mass;
    let roll = 0;
    if (Math.abs(vLong) > 0.05) roll = Math.sign(vLong) * crr * G;
    else if (throttle < 0.02 && brake < 0.02) vLong = 0;
    aLong -= drag + roll + Math.sign(vLong)*this.kerbLoad*Math.min(4, Math.abs(vLong)*.19);
    if (throttle < 0.02 && brake < 0.02 && Math.abs(vLong) < 4) {
      aLong -= Math.sign(vLong) * 2.4 * (1 - Math.abs(vLong) / 4);
    }

    const prevVLong = vLong;
    vLong += aLong * dt;
    if (this.gear > 0 && brake > 0 && throttle < 0.05 && prevVLong > 0.0 && vLong < 0) vLong = 0;
    if (this.gear < 0 && vLong < -K.reverseMaxSpeed) vLong = -K.reverseMaxSpeed;
    if (throttle < 0.02 && brake < 0.02 && Math.abs(vLong) < 0.22) vLong = 0;

    vLat=steerAxles(this,vLong,vLat,aLong,brake,dt);
    vLong -= this.cornerDrag*dt;
    this.vx = vLong * s + vLat * c;
    this.vz = vLong * c - vLat * s;
    this.yaw += this.yawRate * dt;

    // ---------- 积分位置 ----------
    this.pos.x += this.vx * dt;
    this.pos.z += this.vz * dt;

    // ---------- 硬墙碰撞（前后两个圆）----------
    const s2 = Math.sin(this.yaw), c2 = Math.cos(this.yaw);
    let contact = null;
    for (const off of [K.bodyCircleOffset, -K.bodyCircleOffset]) {
      const cx = this.pos.x + s2 * off, cz = this.pos.z + c2 * off;
      const res = this.world.resolveCircle(cx, cz, K.bodyRadius);
      if (res) {
        this.pos.x += res.x - cx; this.pos.z += res.z - cz;
        const vn = this.vx * res.nx + this.vz * res.nz;
        if (vn < 0) {
          const impact = -vn;
          this.vx -= 1.12 * vn * res.nx;
          this.vz -= 1.12 * vn * res.nz;
          this.vx *= 0.965; this.vz *= 0.965;
          contact = { nx: res.nx, nz: res.nz, depth: res.depth, impact, surface: res.surface };
        }
      }
    }
    if (contact) {
      this.contacts++;
      this.yawRate *= 0.55;
      if (contact.impact > 1.2) {
        events.push({ type: 'wall', ...contact });
        this.lastWallHit = contact;
      }
    }

    // ---------- 贴地 ----------
    const center = this.world.groundAt(this.pos.x, this.pos.z, this.pos.y + 0.9);
    const hit = center && roadPlane(this,center,s,c);
    if (hit) {
      const dy = hit.y - this.pos.y;
      const maxStep = (1.5 + Math.abs(vLong)*.22) * dt;
      this.pos.y += Math.abs(dy) <= maxStep ? dy : Math.sign(dy) * maxStep;
      this.normal.x += (hit.nx - this.normal.x) * Math.min(1, 12 * dt);
      this.normal.y += (hit.ny - this.normal.y) * Math.min(1, 12 * dt);
      this.normal.z += (hit.nz - this.normal.z) * Math.min(1, 12 * dt);
      const nl = Math.hypot(this.normal.x, this.normal.y, this.normal.z) || 1;
      this.normal.x /= nl; this.normal.y /= nl; this.normal.z /= nl;
      this.surface = hit.surface;
      this.grounded = true;
      this.airTime = 0;
      this.vx += G * this.normal.y * this.normal.x * dt;
      this.vz += G * this.normal.y * this.normal.z * dt;
    } else {
      this.grounded = false;
      this.airTime += dt;
    }
    return events;
  }
}


