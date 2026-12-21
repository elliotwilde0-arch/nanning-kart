// 圈速状态机：三扇 AC 门线（TIME_0/1/2 的 L/R 端点）做线段穿越判定。
// 规则来源 docs/玩法设计-v1.md 2.3 与附录 C：助跑不计时；过门 0 开表；门序 0→1→2→0；无效原因只增不减；复位不判无效。
import { CONFIG } from './config.js';

const ARM_DIST = 0.8;        // 门后侧武装阈值 (m)
const GATE_COOLDOWN = 2.0;   // 同门最短事件间隔 (s)
// 约 1.18 km 的赛道，30 秒相当于均速约 142 km/h，高于目前最快车型的标称极速。
export const MIN_LAP_MS = 30000;
export const MAX_LAP_MS = 180000;
export const inLapRange = ms => Number.isFinite(ms) && ms >= MIN_LAP_MS && ms <= MAX_LAP_MS;
const GATE_TOL = 0.5;        // 门端容差 (m)

export class LapSession {
  constructor(track, course) {
    this.course = course;
    this.gates = CONFIG.gateKeys.map((key, i) => {
      const Lm = track.matrices[key + '_L'];
      const Rm = track.matrices[key + '_R'];
      if (!Lm || !Rm) throw new Error('缺少门线矩阵 ' + key);
      const L = { x: Lm[12], z: Lm[14] };
      const R = { x: Rm[12], z: Rm[14] };
      let fx = Lm[8], fz = Lm[10];
      const fl = Math.hypot(fx, fz) || 1;
      fx /= fl; fz /= fl;
      const dx = R.x - L.x, dz = R.z - L.z;
      const width = Math.hypot(dx, dz);
      const nearest = course.nearestIndex((L.x + R.x) / 2, (L.z + R.z) / 2);
      return {
        index: i, key, L, R, width,
        gx: dx / width, gz: dz / width,
        nx: fx, nz: fz,
        nearest,
        s: course.lane[nearest].s,
        armed: false, lastEvent: -Infinity,
        tangentDot: fx * course.tangents[nearest].x + fz * course.tangents[nearest].z,
      };
    });
    this.resetAll();
  }

  resetAll() {
    this.state = 'runout';
    this.expected = 0;
    this.lapNo = 0;
    this.lapStart = 0;
    this.sectorStart = 0;
    this.sectors = [];
    this.invalid = new Set();
    this.lastLap = null;
    for (const g of this.gates) { g.armed = false; g.lastEvent = -Infinity; }
  }

  /** 把门武装状态与当前位置同步（出生/复位后调用） */
  resync(pos) {
    for (const g of this.gates) {
      const d = (pos.x - g.L.x) * g.nx + (pos.z - g.L.z) * g.nz;
      g.armed = d <= -ARM_DIST;
      g.lastEvent = -Infinity;
    }
  }

  addInvalid(reason) {
    if (this.state === 'timing') this.invalid.add(reason);
  }

  signedDist(g, x, z) {
    return (x - g.L.x) * g.nx + (z - g.L.z) * g.nz;
  }

  /** 子步级推进：p0→p1 运动线段，时间 t0→t1（模拟秒）。返回事件数组 */
  update(p0, p1, t0, t1, suppressed = false) {
    const events = [];
    const dx = p1.x - p0.x, dz = p1.z - p0.z;
    const len = Math.hypot(dx, dz);
    const sub = Math.max(1, Math.ceil(len / 0.5));
    for (let k = 0; k < sub; k++) {
      const u0 = k / sub, u1 = (k + 1) / sub;
      const ax = p0.x + dx * u0, az = p0.z + dz * u0;
      const bx = p0.x + dx * u1, bz = p0.z + dz * u1;
      const ta = t0 + (t1 - t0) * u0, tb = t0 + (t1 - t0) * u1;
      for (const g of this.gates) {
        const d0 = this.signedDist(g, ax, az);
        const d1 = this.signedDist(g, bx, bz);
        if (d0 <= -ARM_DIST) g.armed = true;
        if (d0 < 0 && d1 >= 0) {
          // 跨过门平面（正向）
          const u = d0 / (d0 - d1);
          const ix = ax + (bx - ax) * u, iz = az + (bz - az) * u;
          const w = (ix - g.L.x) * g.gx + (iz - g.L.z) * g.gz;
          const inside = w >= -GATE_TOL && w <= g.width + GATE_TOL;
          if (inside) {
            if (g.armed && !suppressed && ta - g.lastEvent >= GATE_COOLDOWN - 1e-6 && tb > g.lastEvent) {
              g.lastEvent = ta + (tb - ta) * u;
              g.armed = false;
              this.handleGate(g, g.lastEvent, events);
            }
          } else {
            g.armed = false;
          }
        } else if (d1 <= -ARM_DIST) {
          g.armed = true;
        }
      }
    }
    return events;
  }

  handleGate(g, t, events) {
    const idx = g.index;
    if (idx === 0) {
      if (this.state === 'runout') {
        this.startLap(t, events);
        return;
      }
      // timing: 必须以 expected===0 结束
      if (this.expected !== 0) this.invalid.add('cut');
      this.finishLap(t, events);
      this.startLap(t, events);
      return;
    }
    if (this.state !== 'timing') return;
    if (this.expected === idx) {
      this.sectors.push(t - this.sectorStart);
      this.sectorStart = t;
      this.expected = (idx + 1) % 3;
      events.push({ type: 'sector', gate: idx, time: t, sectorMs: Math.round((t - this.lapStart) * 1000) });
    } else {
      this.invalid.add('cut');
      this.expected = (idx + 1) % 3;
    }
  }

  startLap(t, events) {
    this.state = 'timing';
    this.lapNo += 1;
    this.lapStart = t;
    this.sectorStart = t;
    this.sectors = [];
    this.invalid = new Set();
    this.expected = 1;
    events.push({ type: 'lapStart', lapNo: this.lapNo, time: t });
  }

  finishLap(t, events) {
    const lapTimeMs = Math.round((t - this.lapStart) * 1000);
    const reasons = [...this.invalid];
    const valid = reasons.length === 0 && inLapRange(lapTimeMs);
    if (!inLapRange(lapTimeMs)) reasons.push(lapTimeMs < MIN_LAP_MS ? 'short' : 'long');
    const sectors = this.sectors.slice();
    if (this.state === 'timing') sectors.push(t - this.sectorStart);
    const lap = {
      type: 'lap',
      lapNo: this.lapNo,
      lapTimeMs,
      valid,
      reasons,
      sectorsMs: sectors.map((s) => Math.round(s * 1000)),
      time: t,
    };
    this.lastLap = lap;
    events.push(lap);
  }

  snapshot(t) {
    const timing = this.state === 'timing';
    let offTrack = false;
    return {
      state: this.state,
      lapNo: this.lapNo,
      timing,
      currentMs: timing ? Math.max(0, Math.round((t - this.lapStart) * 1000)) : 0,
      sectorMs: timing ? Math.max(0, Math.round((t - this.sectorStart) * 1000)) : 0,
      sectors: this.sectors.slice(),
      invalidReasons: [...this.invalid],
      lastLap: this.lastLap,
      expected: this.expected,
    };
  }
}
