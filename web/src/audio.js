// 引擎与环境音：采样来自 KART240701 各车 FMOD bank（已转 OGG），WebAudio 按转速交叉淡化 + 变调。
// 每个车型 profile: { dir, files:{idle,mid,high,off,skid,roll,up?,down?}, refs:{idle,mid,high,off} }
import { clamp, CONFIG } from './config.js';
import { assetUrl } from './runtime-assets.js';

export class KartAudio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.loading = null;
    this.profile = null;
  }

  async start(profile) {
    if (this.ready) { this.resume(); return; }
    if (this.loading) return this.loading;
    this.profile = profile;
    this.loading = this._init(profile).catch((e) => {
      console.warn('[audio] init failed', e);
      this.ready = false;
    });
    return this.loading;
  }

  async _init(profile) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error('no AudioContext');
    const ctx = new AC();
    this.ctx = ctx;
    const slots = Object.entries(profile.files || {});
    const bufs = {};
    await Promise.all(slots.map(async ([slot, name]) => {
      const ab = await (await fetch(assetUrl(`./assets/kart/${profile.dir}/${name}.ogg`))).arrayBuffer();
      bufs[slot] = await ctx.decodeAudioData(ab);
    }));
    this.buffers = bufs;
    this.master = ctx.createGain();
    this.master.gain.value = 0.0001;
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-9; limiter.knee.value=6; limiter.ratio.value=5;
    limiter.attack.value=.004; limiter.release.value=.11;
    this.master.connect(limiter).connect(ctx.destination);
    this.effects=ctx.createGain();
    this.effects.gain.value=.75;
    this.effects.connect(this.master);
    this.intake=ctx.createBiquadFilter();
    this.intake.type='lowpass';
    this.intake.frequency.value=2900;
    this.intake.Q.value=.55;
    this.intake.connect(this.master);
    this.loops = {};
    for (const slot of ['idle', 'mid', 'high', 'off', 'skid', 'roll']) {
      if (!bufs[slot]) continue;
      const src = ctx.createBufferSource();
      src.buffer = bufs[slot];
      src.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(g);
      g.connect(['idle','mid','high','off'].includes(slot)?this.intake:this.master);
      src.start(0);
      this.loops[slot] = { src, g };
    }
    // 窄带路噪独立于打滑采样，平稳过弯时保留轻微摩擦声。
    const noise = ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const data = noise.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
    this.scrub = ctx.createGain();
    this.scrub.gain.value = 0;
    this.band = ctx.createBiquadFilter();
    this.band.type = 'bandpass';
    this.band.Q.value = 1.4;
    const sound = ctx.createBufferSource();
    sound.loop = true;
    sound.buffer = noise;
    sound.connect(this.band).connect(this.scrub).connect(this.master);
    sound.start();
    this.noise=noise;
    const bed=(type,freq,q)=>{
      const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), level=ctx.createGain();
      src.buffer=noise; src.loop=true; filter.type=type;
      filter.frequency.value=freq; filter.Q.value=q; level.gain.value=0;
      src.connect(filter).connect(level).connect(this.effects);
      src.start(0,Math.random());
      return {filter,level};
    };
    this.wind=bed('lowpass',450,.47);
    this.chain=bed('bandpass',1100,7);
    this.rough=bed('bandpass',190,1.5);
    const pulse=ctx.createOscillator();
    pulse.type='triangle';
    const bass=ctx.createGain(); bass.gain.value=0;
    pulse.connect(bass).connect(this.effects); pulse.start();
    this.exhaust={pulse,bass};
    const flutter=ctx.createOscillator(), depth=ctx.createGain();
    depth.gain.value=0;
    flutter.connect(depth).connect(this.rough.level.gain);
    flutter.start(); this.flutter=flutter; this.depth=depth;
    this.ready = true;
    this.resume();
  }

  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); }
  setMuted(m) { this.muted = !!m; if(this.master)this._set(this.master.gain,m?0:.85,.015); }

  _set(param, value, tc = 0.04) {
    if (this.ctx) param.setTargetAtTime(value, this.ctx.currentTime, tc);
  }

  update(kart, input, effects=.75) {
    if (!this.ready || !this.ctx || this.ctx.state !== 'running' || !this.profile) return;
    const K = CONFIG.kart;
    const rpm = kart.rpm;
    const thr = input.throttle;
    const range = Math.max(1, K.limiterRpm - K.idleRpm);
    const f = clamp((rpm - K.idleRpm) / range, 0, 1.05);
    // 三段交叉淡化：idle [0,.30] → 混合到 .45 → mid [.45,.68] → 混合到 .82 → high [.82+]
    const g = { idle: 0, mid: 0, high: 0 };
    if (f < 0.30) g.idle = 1;
    else if (f < 0.45) { const k = (f - 0.30) / 0.15; g.idle = 1 - k; g.mid = k; }
    else if (f < 0.68) g.mid = 1;
    else if (f < 0.82) { const k = (f - 0.68) / 0.14; g.mid = 1 - k; g.high = k; }
    else g.high = 1;
    // 离合接合前转速可长时间不变。用负载混入中频，补上踩油瞬态。
    const load = kart.shiftTimer > 0 ? 0 : clamp(thr,0,1);
    const now = this.ctx.currentTime;
    const dt = clamp(now - (this.lastMixTime ?? now),0,.1);
    this.lastMixTime = now;
    this.slowLoad = load + ((this.slowLoad ?? 0)-load)*Math.exp(-dt/.19);
    const attack = Math.max(0,load-this.slowLoad);
    const low = clamp(1-f/.55,0,1);
    const body = load*low*.74;
    g.idle *= 1-body;
    g.mid += (1-g.mid)*body;
    const offW = (thr < 0.05 && f > 0.35) ? 0.85 : (kart.gear < 0 ? 0.45 : 0);
    const engVol = (kart.shiftTimer>0?.38:1)*(.72 + .38*load + .14*attack)*(1-.5*offW);
    const vol = this.muted ? 0 : 1;
    this._set(this.master.gain, vol * 0.85, 0.06);
    const air=clamp(kart.speedKmh/125,0,1.2);
    const dirt=kart.surface==='GRASS'?1:kart.surface==='RUNOFF'?.44:0;
    const rpmHz=rpm/(K.limiterRpm>9000?60:120);
    this._set(this.effects.gain,effects);
    this._set(this.intake.frequency,1650+2400*f+5600*load+2000*attack,.025);
    this._set(this.exhaust.pulse.frequency,Math.max(32,rpmHz),.021);
    this._set(this.exhaust.bass.gain,.014+.056*load+.055*attack,.025);
    this._set(this.wind.filter.frequency,270+840*air);
    this._set(this.wind.level.gain,.31*air*air,.12);
    this._set(this.chain.filter.frequency,480+1950*air);
    this._set(this.chain.level.gain,air*(.084+.115*load+.06*kart.axleSlip));
    this._set(this.rough.filter.frequency,132+190*air);
    this._set(this.rough.level.gain,.63*kart.kerb+.48*dirt*air,.018);
    this._set(this.flutter.frequency,clamp(Math.abs(kart.speed)/.8,6,53),.018);
    this._set(this.depth.gain,.43*kart.kerb,.016);
    const refs = this.profile.refs || { idle: 3600, mid: 8500, high: 12000, off: 10000 };
    if (this.loops.idle) { this._set(this.loops.idle.g.gain, g.idle * 0.62 * engVol); this._set(this.loops.idle.src.playbackRate, clamp(rpm / refs.idle, 0.65, 1.45), 0.03); }
    if (this.loops.mid) { this._set(this.loops.mid.g.gain, g.mid * 0.55 * engVol); this._set(this.loops.mid.src.playbackRate, clamp(rpm / refs.mid + low*(.08*load + .08*attack), 0.68, 1.45), 0.03); }
    if (this.loops.high) { this._set(this.loops.high.g.gain, g.high * 0.52 * engVol); this._set(this.loops.high.src.playbackRate, clamp(rpm / refs.high, 0.72, 1.3), 0.03); }
    if (this.loops.off) { this._set(this.loops.off.g.gain, offW * 0.58); this._set(this.loops.off.src.playbackRate, clamp(rpm / refs.off, 0.65, 1.4), 0.03); }
    // 侧滑与胎噪
    const vLat = Math.abs(kart.vx * Math.cos(kart.yaw) - kart.vz * Math.sin(kart.yaw));
    const moving = clamp((kart.speedKmh-5)/29,0,1);
    const braking = kart.gear>0 ? kart.brakePressure : 0;
    const loadOnTires = Math.hypot(kart.tireLoad,braking*.77);
    const scrub = moving * clamp((loadOnTires-.25)/.8,0,1);
    const drift = Math.max(kart.slip,clamp((vLat-.65)/2.5,0,1));
    const skid = moving * clamp(.38*clamp((loadOnTires-.78)/.32,0,1)+drift,0,1);
    this._set(this.scrub.gain,.16*scrub+.07*kart.kerb+.105*kart.axleSlip,.035);
    this._set(this.band.frequency,550+moving*450+650*drift,.05);
    if (this.loops.skid) { this._set(this.loops.skid.g.gain, skid * 0.62); this._set(this.loops.skid.src.playbackRate, clamp(.67+kart.speedKmh/220+.23*drift,.67,1.45), 0.05); }
    const rolling = clamp(kart.speedKmh / 120, 0, 1) * 0.3 * (kart.surface === 'ROAD' ? 1 : 0.4);
    if (this.loops.roll) { this._set(this.loops.roll.g.gain, rolling); this._set(this.loops.roll.src.playbackRate, clamp(kart.speedKmh / 70, 0.45, 1.9), 0.05); }
  }

  oneShot(key, gain = 0.5, rate = 1) {
    if (!this.ready || this.muted || !this.buffers || !this.buffers[key]) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.buffers[key];
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    g.gain.value = gain;
    src.connect(g); g.connect(this.master);
    src.start();
  }

  onShift(e) {
    if (e.dir === 'up') this.oneShot('up', 0.5, 0.95);
    else if (e.dir === 'down') this.oneShot('down', 0.45, 1.0);
    else if (e.dir === 'reverse') this.oneShot('down', 0.4, 0.8);
  }

  onWall(impact) {
    if(!this.ready || this.muted || this.ctx.state!=='running')return;
    const ctx=this.ctx,t=ctx.currentTime;
    if(t-(this.lastHit??-1)<.095)return;
    this.lastHit=t;
    const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
    src.buffer=this.noise;filter.type='lowpass';
    filter.frequency.setValueAtTime(760,t);
    filter.frequency.exponentialRampToValueAtTime(90,t+.14);
    gain.gain.setValueAtTime(clamp(impact*.11,.12,1.2),t);
    gain.gain.exponentialRampToValueAtTime(.001,t+.23);
    src.connect(filter).connect(gain).connect(this.effects);
    src.start();src.stop(t+.24);
  }
}
