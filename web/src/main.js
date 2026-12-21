import {timingBoard} from './timing-board.js';
import {createLighting} from './lighting.js'
import {frameStats} from './frame-stats.js'
import {buildEnvironment} from './environment.js'
import {createTelemetry} from './telemetry.js'
import {installMusic} from './music.js';
import {createGarage} from './garage.js';
import {installDisplay} from './display.js';
// 南宁国际卡丁车 v8.2.0 · 离线 Web 计时练习
// 装配：渲染 / 真实赛道资产 / 碰撞世界 / 车辆动力学 / 圈速状态机 / 输入 / HUD / 本地存档
import * as padControls from './controls.js';
import * as THREE from 'three';
import { CONFIG, clamp } from './config.js';
import { loadTrack } from './track.js';
import { buildCollisionWorld } from './collision.js';
import { makeCourse } from './course.js';
import { LapSession, MIN_LAP_MS, MAX_LAP_MS } from './lap.js';
import { KartSim } from './kart.js';
import { resolveKartCollisions } from './kart-collision.js';
import { buildKartVisual } from './kart-mesh.js';
import { disposeKartModel } from './kart-assets.js';
import { KartAudio } from './audio.js';
import { InputController } from './input.js';
import { loadStore, saveStore, recordLap, clearRecords, storageKeyFor } from './store.js';
import { VEHICLES, getVehicle, buildKartConfig } from './vehicles.js';
import { LanClient, buildWsUrl, roomInvite } from './net.js';
import { buildRemoteKart } from './remote-kart.js';
import './style.css'; import './garage.css'; import './interface.css';

const $ = (id) => document.getElementById(id);

const fmtTime = (ms) => {
  if (ms == null || !Number.isFinite(ms)) return '--:--.---';
  const v = Math.max(0, Math.round(ms));
  const m = Math.floor(v / 60000);
  const s = Math.floor((v % 60000) / 1000);
  const r = v % 1000;
  return `${m}:${String(s).padStart(2, '0')}.${String(r).padStart(3, '0')}`;
};
const reasonText = (reasons) => {
  const map = { out: '出界', reverse: '逆行', cut: '切角/漏门', short: '少于'+MIN_LAP_MS/1000+'秒', long: '超过'+MAX_LAP_MS/1000+'秒', time: '时长超限' };
  return reasons.map((r) => map[r] || r).join(' · ');
};

const app = {
  state: 'loading', // loading | start | drive | paused | error
  view: 'cockpit',
  simTime: 0,
  gateSuppressUntil: 0,
  offTimer: 0,
  revTime: 0,
  revDist: 0,
  toastUntil: 0,
  lastLap: null,
  frameMs: 16.7,
  frames: 0,
  fps: 60,
  fpsAcc: 0, fpsFrames: 0,
  portraitBlocked: false,
  hasTouch: false,
  saveOk: true,
  storeDirtyAt: 0,
  clearArmed: 0,
  audioOn: true,
  vehicleId: null,
  mode: 'single', // single | lan
  lan: {
    connected: false, id: null, color: null, colorIdx: 0, phase: 'lobby', laps: 3, max: 7, players: [],
    timeLimit: 0, hostId: null, goAt: 0,
    myReady: false, inGrid: false, slot: -1, active: false, finished: false, lapsDone: 0, bestMs: null, lastLap: null,
    rank: 0, fieldSize: 0, startSim: 0, finishMs: null, lastSend: 0, error: '', remotes: new Map(),
    preparing: false, tickSeen: null, hostOverride: '',
  },
};

const diag = (window.__diag = {
  state: 'loading', view: 'cockpit', fps: 0, ms: 0, calls: 0, tris: 0,
  kmh: 0, lapMs: 0, lapState: 'runout', surface: 'ROAD', simTime: 0,
  pos: [0, 0, 0], yaw: 0, laps: 0, offTrack: false, gateEvents: 0,
});

async function init() {
  const params = new URLSearchParams(location.search);
  // Android 壳应用注入的桥：存在即 App 环境（内置房间服务监听本机 4173，可作为主机；也可填朋友主机地址加入）
  const APP = (typeof window !== 'undefined' && window.KartApp) ? window.KartApp : null;
  // 在线构建（vite build --mode online）：纯静态托管没有 /ws 房间服务，联机入口与连接全部禁用。
  // 本地 dev（development）、默认 build（production）、App 构建均不受影响。
  const IS_ONLINE = import.meta.env.MODE === 'online';
  if (APP) document.body.classList.add('app');
  if (IS_ONLINE) {
    // 兜底：即使 HTML 已被构建插件处理，运行时也保证看不到联机入口/文案。
    document.querySelector('#mode-tabs .tab[data-mode="lan"]')?.remove();
    const sub = document.querySelector('.brand-sub');
    if (sub) sub.textContent = sub.textContent.replace(' / 局域网对战', '');
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }
  // 触屏设备识别：按媒体查询/触点数/UA 在启动时直接显示虚拟按钮（旧逻辑等按到隐藏按钮才加 class，死锁）
  const mq = (q) => !!(window.matchMedia && window.matchMedia(q).matches);
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  const touchPoints = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
  const touchDevice = params.has('touch') || mq('(pointer: coarse)') || (mq('(hover: none)') && touchPoints) || (uaMobile && touchPoints);
  if (touchDevice) {
    document.body.classList.add('touch');
    app.hasTouch = true;
  }

  const input = new InputController();
  input.attach();
  input.on('touchdetected', () => { app.hasTouch = true; });

  // ---------- 操作方式（方向盘 + 推杆 / 左刹车右油门按钮 + 体感）----------
  function updateControlUi() {
    const mode = input.controlMode;
    const st = input.tiltStatus();
    document.querySelectorAll('[data-ctl]').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.ctl === mode);
      if (tab.dataset.ctl !== 'tilt') return;
      tab.disabled = !st.active;
      tab.classList.toggle('hidden', st.needsPermission);
      tab.textContent = st.active ? '按钮 + 体感' : '体感不可用';
    });
    document.querySelectorAll('[data-tilt-permission]').forEach((btn) => {
      btn.classList.toggle('hidden', !st.needsPermission);
      btn.disabled = st.pending;
      btn.textContent = st.pending ? '等待授权…' : st.error ? '重新授权体感' : '允许体感';
    });
    const hint = $('ctl-hint');
    hint.textContent = mode === 'tilt' ? '左刹车 · 右油门 · 倾斜手机转向（可点校准）'
      : st.needsPermission ? st.error : '';
    hint.classList.toggle('warn', !!st.error && st.needsPermission);
  }
  document.querySelectorAll('[data-ctl], [data-tilt-permission]').forEach((t) => {
    t.addEventListener('click', () => {
      if (app.state !== 'start' && app.state !== 'paused') return;
      if (t.hasAttribute('data-tilt-permission')) input.requestTiltPermission();
      else input.setControlMode(t.dataset.ctl);
    });
  });
  $('btn-tilt-cal').addEventListener('click', () => input.recalibrate());
  input.on('tiltlost', () => {
    if (app.state === 'drive') showToast({ kind: 'warn', title: '体感信号中断', sub: '已切换到方向盘和推杆' });
  });
  input.on('controlmode', updateControlUi);
  input.on('tilt', updateControlUi);
  updateControlUi();

  let savedVehicleId = null;
  try { savedVehicleId = localStorage.getItem('nkv1:vehicle'); } catch (e) { /* ignore */ }
  let vehicle = getVehicle(savedVehicleId) || VEHICLES[0];
  let storeKey = storageKeyFor(vehicle.id);
  let storeRes = loadStore(storeKey);
  let store = storeRes.store;
  const board=timingBoard(fmtTime);
  app.saveOk = storeRes.ok;
  app.vehicleId = vehicle.id;
  Object.assign(CONFIG.kart, buildKartConfig(vehicle));

  // ---------- 渲染基础 ----------
  const canvas = $('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  // 手机 GPU 受像素填充限制：移动端像素比上限 1.25，桌面保持 2
  const isMobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileUA ? 1.25 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd9e3ec);
  scene.fog = new THREE.FogExp2(0xced9dd, 0.00235);

  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.05, 4000);
  scene.add(camera);

  // 光照：斜射日光与天空散射
  const sunEl = (36 * Math.PI) / 180;
  const sunHeading = (108 * Math.PI) / 180;
  const sunDir = new THREE.Vector3(
    Math.sin(sunHeading) * Math.cos(sunEl),
    Math.sin(sunEl),
    Math.cos(sunHeading) * Math.cos(sunEl)
  ).normalize();
  const hemi = new THREE.HemisphereLight(0xd4e7ff, 0xa78c75, 1.48);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe4bd, 3.05);
  sun.position.copy(sunDir).multiplyScalar(400);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbcd4ff, 0.32);
  fill.position.set(-sunDir.x * 300, 180, -sunDir.z * 300);
  scene.add(fill);

  const switchLight=createLighting(renderer,scene,sun,hemi,fill,sunDir)

  window.addEventListener('nk-light',()=>switchLight(padControls.lighting))

  // ---------- 资产装载 ----------
  const setProgress = (p, label) => {
    $('loadbar-fill').style.width = `${Math.round(clamp(p, 0, 1) * 100)}%`;
    if (label) $('loadtext').textContent = `正在装载 ${label} … ${Math.round(p * 100)}%`;
  };
  let loaded;
  try {
    loaded = await loadTrack(renderer, setProgress);

  } catch (err) {
    console.error(err);
    app.state = 'error';
    $('loadtext').textContent = '赛道加载中断，请确认主机仍在前台、两台设备连着同一 Wi-Fi';
    const el = $('loaderr');
    el.classList.remove('hidden');
    el.textContent = String(err.message || err) + ' ';
    const retry = document.createElement('button');
    retry.className = 'tab';
    retry.textContent = '重新加载';
    retry.onclick = () => location.reload();
    el.appendChild(retry);
    return;
  }
  setProgress(1, '赛道');
  scene.add(loaded.group);

  await switchLight(padControls.lighting);

  const world = buildCollisionWorld(loaded.collisionBuffer, loaded.track);
  const course = makeCourse(loaded.track);
  const environment=buildEnvironment(renderer,scene,loaded.group,sun,sunDir,world,isMobileUA);
  let lap = new LapSession(loaded.track, course);
  const telemetry=createTelemetry(course,padControls.settings,()=>storeKey,()=>app.mode==='single',lap.gates);

  const sm = loaded.track.matrices[CONFIG.spawnMatrix];
  const spawn = { x: sm[12], y: sm[13], z: sm[14], yaw: Math.atan2(sm[8], sm[10]) };

  const kart = new KartSim(world);
  kart.placeAt(spawn.x, spawn.z, spawn.yaw, spawn.y);
  lap.resync(kart.pos);
  let routeIdx = course.nearestIndex(kart.pos.x, kart.pos.z);

  // ---------- 车辆模型：在开始驾驶时按所选车辆装载（失败回退程序化占位车） ----------
  let kartModel = null;
  let kartVis = null;
  let loadedVehicleId = null;
  let loadingAssets = false;
  let audio = new KartAudio();
  const garage=createGarage(renderer,scene);
  window.addEventListener('nk-light',()=>garage.invalidate());

  async function loadVehicleAssets(veh) {
    loadingAssets = true;
    app.state = 'loadingVehicle';
    $('start').classList.add('hidden');
    $('hud').classList.add('hidden');
    $('loading').classList.remove('hidden');
    $('loadbar-fill').style.width = '0%';
    $('loadtext').textContent = `正在装载 ${veh.name} …`;
    try {
      const model = await garage.take(veh, (p, label) => {
        $('loadbar-fill').style.width = `${Math.round(clamp(p, 0, 1) * 100)}%`;
        if (label) $('loadtext').textContent = `正在装载 ${veh.name} · ${label}`;
      });
      if (kartVis) { scene.remove(kartVis.kart); camera.remove(kartVis.overlay); kartVis = null; }
      if (kartModel) { scene.remove(kartModel.root); disposeKartModel(kartModel); kartModel = null; }
      kartModel = model;
      kartModel.camera = { ...kartModel.camera, ...(veh.camera || {}) };
      kartModel.root.traverse(m=>{if(m.isMesh){m.castShadow=!m.material.transparent;m.receiveShadow=true}});
      scene.add(kartModel.root);
      kartModel.setPose(kart.pos.x, kart.pos.y + kartModel.groundOffsetY, kart.pos.z, spawn.yaw, 0, 0);
      kartModel.setView(app.view);
    } catch (err) {
      console.warn('[kart] 模型加载失败，回退程序化占位车', err);
      if (kartModel) { scene.remove(kartModel.root); disposeKartModel(kartModel); kartModel = null; }
      if (!kartVis) {
        kartVis = buildKartVisual();
        scene.add(kartVis.kart);
        camera.add(kartVis.overlay);
        applyView();
      }
    }
    $('loading').classList.add('hidden');
    app.state = 'start';
    loadedVehicleId = kartModel ? veh.id : null;
    loadingAssets = false;
    lastTs = performance.now();
  }

  // 初始视角偏好
  app.view = store.view === 'chase' ? 'chase' : 'cockpit';
  applyView();

  // ---------- 小地图 ----------
  const mmCanvas = $('minimap');
  const mctx = mmCanvas.getContext('2d');
  const mmW = mmCanvas.width, mmH = mmCanvas.height;
  const mmBg = document.createElement('canvas');
  mmBg.width = mmW; mmBg.height = mmH;
  const mmPad = 18;
  const mb = course.bounds;
  const mmScale = Math.min((mmW - mmPad * 2) / (mb.maxX - mb.minX), (mmH - mmPad * 2) / (mb.maxZ - mb.minZ));
  const mmOx = (mmW - (mb.maxX - mb.minX) * mmScale) / 2 - mb.minX * mmScale;
  const mmOz = (mmH - (mb.maxZ - mb.minZ) * mmScale) / 2 - mb.minZ * mmScale;
  {
    const bctx = mmBg.getContext('2d');
    bctx.lineJoin = 'round';
    bctx.lineCap = 'round';
    bctx.strokeStyle = 'rgba(255,255,255,0.22)';
    bctx.lineWidth = 10;
    bctx.beginPath();
    course.lane.forEach((p, i) => { const x = mmOx + p.x * mmScale, y = mmOz + p.z * mmScale; if (i === 0) bctx.moveTo(x, y); else bctx.lineTo(x, y); });
    bctx.closePath();
    bctx.stroke();
    bctx.strokeStyle = 'rgba(255,255,255,0.88)';
    bctx.lineWidth = 4.5;
    bctx.stroke();
    // Labels sit outside the racing line. Gate zero ends S3 and starts the next lap.
    bctx.font = 'bold 22px Arial, sans-serif';
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    for (const gate of lap.gates) {
      const x = mmOx + (gate.L.x + gate.R.x) * mmScale / 2;
      const y = mmOz + (gate.L.z + gate.R.z) * mmScale / 2;
      const left = gate.index === 0;
      const tx = left ? 30 : x + (gate.index === 1 ? 83 : 58);
      const ty = y - (gate.index === 1 ? 14 : 20);
      const color = left ? '#ffd052' : '#80e4ff';
      bctx.strokeStyle = color;
      bctx.lineWidth = 2;
      bctx.beginPath(); bctx.moveTo(x,y); bctx.lineTo(tx,ty); bctx.stroke();
      bctx.fillStyle = '#0b1420';
      bctx.fillRect(tx-19,ty-14,38,28);
      bctx.fillStyle = color;
      bctx.fillText('S' + (gate.index || 3),tx,ty+1);
      bctx.strokeStyle = '#0b1420';
      bctx.lineWidth = 2.5;
      bctx.beginPath(); bctx.arc(x,y,6.5,0,Math.PI*2); bctx.fill(); bctx.stroke();
    }
  }
  const drawMinimap = () => {
    mctx.clearRect(0, 0, mmW, mmH);
    mctx.drawImage(mmBg, 0, 0);
    for (const rem of lan.remotes.values()) {
      mctx.fillStyle = rem.label.style.borderColor;
      mctx.strokeStyle = '#17242b';
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(mmOx + rem.group.position.x * mmScale, mmOz + rem.group.position.z * mmScale, 5, 0, Math.PI * 2);
      mctx.fill(); mctx.stroke();
    }
    const x = mmOx + kart.pos.x * mmScale, y = mmOz + kart.pos.z * mmScale;
    mctx.fillStyle = app.offTimer > 0.05 ? '#ff6b6b' : '#ff7a3d';
    mctx.strokeStyle = '#fff';
    mctx.lineWidth = 2.5;
    mctx.beginPath(); mctx.arc(x, y, 6.5, 0, Math.PI * 2); mctx.fill(); mctx.stroke();
  };

  // ---------- 物理循环 ----------
  const FIXED = 1 / CONFIG.physicsHz;
  let acc = 0;
  let lastTs = performance.now();
  let camChase = new THREE.Vector3();
  let camSnap = true, showingGrid = false;
  const gridCenter = new THREE.Vector3();
  let wheelSpinF = 0, wheelSpinR = 0;
  let stepOverflow = 0;

  function placeAtSpawn() {
    board.reset();
    telemetry.clear();
    kart.placeAt(spawn.x, spawn.z, spawn.yaw, spawn.y);
    lap.resync(kart.pos);
    routeIdx = course.nearestIndex(kart.pos.x, kart.pos.z);
    app.offTimer = 0; app.revTime = 0; app.revDist = 0;
    app.gateSuppressUntil = 0;
    app.lastLap = null;
    acc = 0;
    camSnap = true;
    updateWheels(0);
  }

  function renderVehiclePicker() {
    const box = $('vehicle-grid');
    if(app.mode==='single')garage.select(vehicle);
    $('car-title').textContent=vehicle.name;
    $('car-index').textContent='0'+(VEHICLES.indexOf(vehicle)+1)+' / 05';
    $('car-stats').innerHTML='<span>极速估计<b>'+vehicle.topKmh+' km/h</b></span><span>传动<b>'+vehicle.gearsLabel+'</b></span><span>个人最佳<b>'+(store.best?fmtTime(store.best.ms):'--:--.---')+'</b></span>';
    box.innerHTML = '';
    for (const v of VEHICLES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vcard' + (v.id === vehicle.id ? ' selected' : '');
      btn.dataset.vehicle = v.id;
      btn.setAttribute('aria-pressed',String(v.id===vehicle.id));
      btn.innerHTML='<em>0'+(VEHICLES.indexOf(v)+1)+'</em><span><b>'+v.name+'</b><small>'+v.tag+'</small></span><strong>'+v.topKmh+' <small>km/h</small></strong>';
      btn.addEventListener('click', () => { if (app.state === 'start' && !loadingAssets) selectVehicle(v); });
      box.appendChild(btn);
    }
  }

  function selectVehicle(v) {
    vehicle = v;
    try { localStorage.setItem('nkv1:vehicle', v.id); } catch (e) { /* ignore */ }
    storeKey = storageKeyFor(v.id);
    const r = loadStore(storeKey);
    store = r.store; app.saveOk = r.ok;
    app.vehicleId = v.id;
    app.lastLap = null;
    Object.assign(CONFIG.kart, buildKartConfig(v));
    placeAtSpawn();
    lap.resetAll();
    lap.resync(kart.pos);
    renderVehiclePicker();
    $('vehicle-name').textContent = v.name;
    if (app.mode === 'lan') onLanProfileChange();
  }

  function changeVehicle() {
    saveStore(store, storeKey);
    if (IS_ONLINE && app.state==='paused') {
      padControls.closeSettings();
      input.clear();
      disarmClear();
      audio.ctx?.close().catch(()=>{});
      audio=new KartAudio();
      if(kartModel){scene.remove(kartModel.root);disposeKartModel(kartModel);kartModel=null}
      loadedVehicleId=null;
      app.state='start';
      $('pause').classList.add('hidden');
      $('hud').classList.add('hidden');
      $('toast').classList.add('hidden');
      $('start').classList.remove('hidden');
      selectVehicle(vehicle);
      return;
    }
    if (!APP && app.mode === 'single' && autoJoin) {
      const next = new URL(location.href);
      next.searchParams.set('lan', '0');
      history.replaceState(null, '', next);
    }
    location.reload();
  }

  async function startDriving() {
    if (app.state !== 'start' || loadingAssets || app.mode !== 'single') return;
    padControls.closeSettings();
    startAudio();
    if (loadedVehicleId !== vehicle.id) {
      await loadVehicleAssets(vehicle);
      if (app.state !== 'start') return;
    }
    kartModel?.setDriverColor(0xffba24);
    $('vehicle-name').textContent = vehicle.name;
    app.state = 'drive';
    $('start').classList.add('hidden');
    $('hud').classList.remove('hidden');
    lastTs = performance.now();
    acc = 0;
    if (!app.saveOk) showToast({ kind: 'warn', title: '本地存档不可用', sub: '本次成绩不会保留' });
  }

  function togglePause() {
    if (app.mode === 'lan' && app.state === 'drive') return; // 局域网比赛不允许单机暂停
    if (app.state === 'drive') {
      app.state = 'paused';
      input.clear();
      audio.suspend();
      $('pause').classList.remove('hidden');
      board.review(app.mode==='single');
      telemetry.refresh();
      const s = store.stats;
      $('pause-info').textContent = `已完成 ${s.laps} 圈 · 有效 ${s.valid} · 无效 ${s.invalid} · 复位 ${s.resets} 次`;
      if (app.lastLap && !app.lastLap.valid) {
        $('pause-info').textContent += ' · 上一圈 '+fmtTime(app.lastLap.lapTimeMs)+' 无效（'+reasonText(app.lastLap.reasons)+'）';
      }
      disarmClear();
    } else if (app.state === 'paused') {
      padControls.closeSettings();
      app.state = 'drive';
      $('pause').classList.add('hidden');
      audio.resume();
      input.clear();
      lastTs = performance.now();
      acc = 0;
    }
  }

  const pedals = ['gas','brake'].map(id => $('meter-'+id));
  function showPedals(gas,brake) {
    diag.gasInput = Math.round(gas*1000)/1000;
    diag.brakeInput = Math.round(brake*1000)/1000;
    for (const row of pedals) {
      const value = row === pedals[0] ? gas : brake;
      const label = String(Math.round(value*100));
      if (row.lastElementChild.textContent === label) continue;
      row.lastElementChild.textContent = label;
      row.querySelector('i').style.transform = 'scaleX('+label/100+')';
    }
  }

  function returnToGrid() {
    placeAtSpawn();
    lap.resetAll();
    lap.resync(kart.pos);
    if (app.state === 'paused') togglePause();
    else input.clear();
    acc = 0;
    showPedals(0,0);
    $('toast').classList.add('hidden');
  }

  function toggleCamera() {
    app.view = app.view === 'cockpit' ? 'chase' : 'cockpit';
    store.view = app.view;
    saveStore(store, storeKey);
    applyView();
    camSnap = true;
    for (let i = 0; i < 6; i++) updateWheels(0);
  }

  function applyView() {
    const cockpit = app.view === 'cockpit';
    if (kartModel) kartModel.setView(app.view);
    if (kartVis) {
      kartVis.kart.visible = !cockpit;
      kartVis.overlay.visible = cockpit;
    }
    $('camera-label').textContent = cockpit ? '驾驶舱' : '追尾';
  }

  function startAudio() {
    if (!window.AudioContext && !window.webkitAudioContext) {
      $('audio-label').textContent = '无音频';
      $('btn-audio').disabled = true;
      app.audioOn = false;
      return;
    }
    const engine=audio;
    engine.start(vehicle.audio).then(() => engine.setMuted(!app.audioOn));
  }
  function toggleAudio() {
    if ($('btn-audio').disabled) return;
    app.audioOn = !app.audioOn;
    audio.setMuted(!app.audioOn);
    $('audio-label').textContent = app.audioOn ? '音效开' : '音效关';
  }

  function flash() {
    const f = $('flash');
    f.classList.add('on');
    requestAnimationFrame(() => f.classList.remove('on'));
  }

  function doReset() {
    if (app.state !== 'drive') return;
    if (app.mode === 'lan' && !app.lan.active) return;
    const N = course.lane.length;
    let target = null;
    for (let back = 0; back <= 9; back++) {
      const i = ((routeIdx - back) % N + N) % N;
      const p = course.lane[i];
      const s = p.s;
      const nearFinish = s > course.total - 6 || s < 6;
      if (nearFinish) continue;
      const hit = world.groundAt(p.x, p.z, p.y + 3) || world.groundAt(p.x, p.z, 500);
      if (hit && CONFIG.surfaces[hit.surface] && CONFIG.surfaces[hit.surface].valid) {
        target = { i, x: p.x, z: p.z, yaw: Math.atan2(course.tangents[i].x, course.tangents[i].z), hintY: hit.y };
        break;
      }
    }
    if (!target) {
      target = { i: course.nearestIndex(spawn.x, spawn.z), x: spawn.x, z: spawn.z, yaw: spawn.yaw, hintY: spawn.y };
    }
    kart.placeAt(target.x, target.z, target.yaw, target.hintY);
    routeIdx = target.i;
    telemetry.split();
    lap.resync(kart.pos);
    app.gateSuppressUntil = app.simTime + 1.0;
    app.offTimer = 0; app.revTime = 0; app.revDist = 0;
    input.clear();
    acc = 0;
    camSnap = true;
    flash();
    store.stats.resets += 1;
    saveStore(store, storeKey);
  }

  function clearRecordsAction() {
    const btn = $('btn-clear');
    const now = performance.now();
    if (!app.clearArmed || now - app.clearArmed > 3000) {
      app.clearArmed = now;
      btn.textContent = '再点一次确认清空';
      return;
    }
    clearRecords(store);
    board.reset();
    telemetry.erase();
    app.lastLap = null;
    saveStore(store, storeKey);
    disarmClear();
    if (app.state === 'paused') {
      const s = store.stats;
      $('pause-info').textContent = `已完成 ${s.laps} 圈 · 有效 ${s.valid} · 无效 ${s.invalid} · 复位 ${s.resets} 次`;
    }
  }
  function disarmClear() {
    app.clearArmed = 0;
    $('btn-clear').textContent = '清空本地记录';
  }

  function handleLapEvents(events) {
    for (const e of events) {
      if (e.type === 'lapStart') {
        diag.gateEvents++;
        // 完圈和下一圈开表发生在同一物理步，保留刚刚显示的完圈提示。
        if (e.lapNo === 1) $('toast').classList.add('hidden');
      } else if (e.type === 'lap') {
        diag.gateEvents++;
        if (app.mode === 'lan') {
          if (!lan.inGrid || !lan.active || lan.finished) continue;
          app.lastLap = e;
          lan.lastLap = e;
          lan.lapsDone += 1;
          if (e.valid && (lan.bestMs == null || e.lapTimeMs < lan.bestMs)) lan.bestMs = e.lapTimeMs;
          showToast({
            kind: e.valid ? 'ok' : 'bad',
            title: `第 ${lan.lapsDone}/${lan.laps} 圈${e.valid ? '' : ' · 无效'}`,
            time: fmtTime(e.lapTimeMs),
            sub: e.valid ? (lan.bestMs === e.lapTimeMs ? '本场最快圈' : `本场最快 ${fmtTime(lan.bestMs)}`) : `无效原因：${reasonText(e.reasons)}`,
          });
          if (lan.lapsDone >= lan.laps) {
            lan.finished = true;
            lan.finishMs = Math.round((e.time - lan.startSim) * 1000);
            lanClient.sendFinish({ totalMs: lan.finishMs, bestMs: lan.bestMs, lapsDone: lan.lapsDone });
            input.clear();
            showToast({
              kind: 'best',
              title: '完赛！等待其他车手…',
              time: fmtTime(lan.finishMs),
              sub: lan.bestMs != null ? `本场最快圈 ${fmtTime(lan.bestMs)}` : '',
            });
          }
          continue;
        }
        const result=board.finish(e,store);
        const res = recordLap(store, e);
        saveStore(store, storeKey);
        app.lastLap = e;
        showToast({
          kind: e.valid ? (res.isBest ? 'best' : 'ok') : 'bad',
          title: e.valid ? (res.isBest ? '新纪录！' : '有效圈') : `无效圈 · ${reasonText(e.reasons)}`,
          time: fmtTime(e.lapTimeMs),
          sub: res.isBest && res.prevBest
            ? `旧最佳 ${fmtTime(res.prevBest)} → ${fmtTime(e.lapTimeMs)}`
            : '',
        });
        $('toast').querySelector('.tm').dataset.tone=result.colors[3];
        if(e.valid&&!document.body.classList.contains('touch')){
          const line=document.createElement('div');
          line.className='finish-splits';
          e.sectorsMs.forEach((ms,i)=>{
            const cell=document.createElement('span');
            cell.dataset.tone=result.colors[i];
            cell.textContent='S'+(i+1)+' '+(ms/1000).toFixed(3);
            line.append(cell);
          });
          $('toast').append(line);
        }
      }
    }
  }

  function showToast({ kind, title, time, sub }) {
    const el = $('toast');
    el.className = kind;
    el.innerHTML = `<div class="tt">${title}</div>${time ? `<div class="tm mono">${time}</div>` : ''}${sub ? `<div class="td">${sub}</div>` : ''}`;
    app.toastUntil = performance.now() + 3200;
  }

  let liveWarnSurface = 'ROAD';

  function updateWheels(dt) {
    const s = Math.sin(kart.yaw), c = Math.cos(kart.yaw);
    if (!kartVis) return;
    for (const w of kartVis.wheels) {
      const isFront = w.front;
      w.pivot.rotation.y = isFront ? -kart.steer * 0.42 : 0;
      w.mesh.rotation.x = isFront ? wheelSpinF : wheelSpinR;
    }
  }

  function updateDrivingRules(dt) {
    // 四轮表面 → 出界判定
    const s = Math.sin(kart.yaw), c = Math.cos(kart.yaw);
    const allInvalid = kart.wheelHits.length===4 && !kart.wheelHits.some(hit=>CONFIG.surfaces[hit?.surface]?.valid);
    if (allInvalid) app.offTimer = Math.min(2, app.offTimer + dt);
    else app.offTimer = Math.max(0, app.offTimer - dt * 3);
    if (app.offTimer > 0.30) lap.addInvalid('out');

    // 进度/逆行
    routeIdx = course.nearestIndex(kart.pos.x, kart.pos.z, routeIdx, 15);
    const tan = course.tangents[routeIdx];
    const along = kart.vx * tan.x + kart.vz * tan.z;
    const spd = Math.abs(kart.speed);
    if (spd > 2 && along < -1.0) {
      app.revTime += dt;
      app.revDist += Math.max(0, -along) * dt;
      if (app.revTime >= 2.5 || app.revDist >= 20) lap.addInvalid('reverse');
    } else {
      app.revTime = Math.max(0, app.revTime - dt * 1.5);
      if (along >= -0.2) app.revDist = Math.max(0, app.revDist - dt * 2.0);
    }
  }

  function applyKartVisual(dt) {
    const s = Math.sin(kart.yaw), c = Math.cos(kart.yaw);
    const n = kart.normal;
    const pitch = Math.atan2(n.x * s + n.z * c, n.y);
    const roll = -Math.atan2(n.x * c - n.z * s, n.y);
    if (kartModel) {
      kartModel.setPose(kart.pos.x, kart.pos.y + kart.bump*.6 + (kartModel.groundOffsetY || 0), kart.pos.z, kart.yaw, pitch, roll);
      kartModel.update(kart.steer, wheelSpinF, showingGrid ? 'chase' : app.view,kart,wheelSpinR);
    } else if (kartVis) {
      kartVis.kart.position.set(kart.pos.x, kart.pos.y, kart.pos.z);
      kartVis.kart.rotation.order = 'YXZ';
      kartVis.kart.rotation.set(pitch, kart.yaw, roll);
      if (app.view === 'chase') updateWheels(dt);
    }
  }

  function updateCamera(dt) {
    const s = Math.sin(kart.yaw), c = Math.cos(kart.yaw);
    const sf = CONFIG.surfaces[kart.surface] || CONFIG.surfaces.ROAD;
    const kmh = kart.speedKmh;
    const gridView = app.mode === 'lan' && lan.inGrid && !lan.active && lan.phase === 'countdown';
    if (gridView !== showingGrid) {
      showingGrid = gridView;
      const view = gridView ? 'chase' : app.view;
      if (kartModel) kartModel.setView(view);
      if (kartVis) {
        kartVis.kart.visible = view === 'chase';
        kartVis.overlay.visible = view === 'cockpit';
      }
      camSnap = true;
    }
    applyKartVisual(dt);
    if (!gridView && app.view === 'cockpit') {
      const pitchFromRoad = Math.atan2(kart.normal.x*s+kart.normal.z*c,kart.normal.y);
      const motion=padControls.settings.motion/100;
      const sway=motion*clamp(-kart.latG*.022,-.035,.035);
      const surge=motion*clamp(-kart.longG*.032,-.032,.039);
      const bob = motion*(kart.bump + Math.sin(app.simTime * 31) * Math.min(0.004, kmh * 0.00005) + (sf.rumble ? Math.sin(app.simTime * 64) * 0.006 * Math.min(1, kmh / 40) : 0));
      if (kartModel) {
        const eye = kartModel.camera.eye;
        const ex = kart.pos.x + c * (eye[0]+sway) + s * (eye[2]+surge);
        const ez = kart.pos.z - s * (eye[0]+sway) + c * (eye[2]+surge);
        const ey = kart.pos.y + eye[1] + bob;
        camera.position.set(ex, ey, ez);
        camera.up.set(0, 1, 0);
        const pitchCam = -pitchFromRoad + (kartModel.camera.pitchDeg * Math.PI) / 180 + motion*clamp(kart.longG*.019,-.023,.018);
        const cosP = Math.cos(pitchCam), sinP = Math.sin(pitchCam);
        const look = 20;
        camera.lookAt(ex + s * cosP * look, ey + sinP * look, ez + c * cosP * look);
        camera.rotateZ(0.55 * (kart.normal.x*c-kart.normal.z*s) - motion*clamp(kart.latG*.018,-.036,.036));
        if (camera.fov !== kartModel.camera.fov) { camera.fov = kartModel.camera.fov; camera.updateProjectionMatrix(); }
      } else {
        // 回退：程序化驾驶舱
        const eyeH = 0.98 + bob;
        const px = kart.pos.x + s * 0.06, pz = kart.pos.z + c * 0.06, py = kart.pos.y + eyeH;
        camera.position.set(px, py, pz);
        camera.up.set(0, 1, 0);
        camera.lookAt(px + s * 14, py - 0.34 + Math.abs(kart.yawRate) * 0.12, pz + c * 14);
        camera.rotateZ(-kart.steer * 0.024 * Math.min(1, kmh / 25) - clamp(kart.yawRate * 0.018, -0.05, 0.05));
        if (camera.fov !== 62) { camera.fov = 62; camera.updateProjectionMatrix(); }
        const leds = kartVis.cockpitLeds;
        const lit = Math.round(clamp(kmh / 130, 0, 1) * 5);
        for (let i = 0; i < leds.length; i++) {
          if (!leds[i]) continue;
          const onColor = i < 3 ? 0x5ee6a8 : i === 3 ? 0xffd23f : 0xff6b6b;
          leds[i].material.color.setHex(i < lit ? onColor : 0x2f343a);
        }
        kartVis.steerWheelSpin.rotation.z = -kart.steer * 2.0;
        for (const w of kartVis.overlay.children) {
          if (w.name && w.name.startsWith('frontWheel')) w.rotation.y = -kart.steer * 0.42;
        }
      }
    } else {
      // 同排发车格相距约 5.5 m，仅在倒计时时拉远镜头，起跑即恢复驾驶视角。
      const center = gridView ? gridCenter : kart.pos;
      const back = gridView ? Math.max(6.0, 10.4 / camera.aspect) : 3.0, up = gridView ? 3.0 : 1.3;
      const tx = center.x - s * back, ty = center.y + up, tz = center.z - c * back;
      if (camSnap) { camChase.set(tx, ty, tz); camSnap = false; }
      else {
        const k = 1 - Math.exp(-dt * 9);
        camChase.x += (tx - camChase.x) * k;
        camChase.y += (ty - camChase.y) * k;
        camChase.z += (tz - camChase.z) * k;
      }
      camera.position.copy(camChase);
      camera.up.set(0, 1, 0);
      camera.lookAt(center.x + s * 0.5, center.y + 0.5, center.z + c * 0.5);
      if (camera.fov !== 64) { camera.fov = 64; camera.updateProjectionMatrix(); }
    }

  }

  function handleKartEvents(events) {
    for (const e of events) {
      if (e.type === 'wall') {
        diag.lastWallMs = Math.round(performance.now());
        audio.onWall(e.impact || 5);
      } else if (e.type === 'kart') {
        // 联机斗车：与远端车相撞（applied = 冲量冷却外真正施加了冲量的一次碰撞）
        diag.kartContacts = (diag.kartContacts || 0) + 1;
        if (e.applied) {
          diag.kartHits = (diag.kartHits || 0) + 1;
          diag.lastKartHitMs = Math.round(performance.now());
          diag.lastKartImpact = Math.round((e.impact || 0) * 100) / 100;
        }
        if (e.applied && e.impact > 0.5) audio.onWall(Math.min(e.impact, 12));
      } else if (e.type === 'shift') {
        audio.onShift(e);
        diag.gearShifts = (diag.gearShifts || 0) + 1;
      }
    }
  }

  // ================= 局域网对战（客户端） =================
  const lanClient = new LanClient();
  const lan = app.lan;
  const START_MATRICES = loaded.track.matrices;
  const lanTmpVec = new THREE.Vector3();

  function gridPose(slot) {
    const m = START_MATRICES[`AC_START_${slot}`] || START_MATRICES['AC_START_0'];
    const x = m[12], z = m[14], yaw = Math.atan2(m[8], m[10]);
    const hit = world.groundAt(x, z, (m[13] || 0) + 5) || world.groundAt(x, z, 500);
    return { x, y: hit ? hit.y : m[13], z, yaw };
  }
  const lanHex = (c) => '#' + ((Number(c) || 0) >>> 0).toString(16).padStart(6, '0').slice(-6);
  function lanSetStatus(text, cls) {
    const el = $('lan-status');
    if (!el) return;
    el.textContent = text;
    el.className = 'lan-status ' + (cls || 'off');
  }
  function lanNameValue() {
    const el = $('lan-name');
    const v = (el && el.value ? el.value : '').replace(/[<>]/g, '').trim().slice(0, 10);
    return v || '车手';
  }
  function lanVehicleName(id) {
    const v = getVehicle(id);
    return v ? v.name : String(id || '');
  }
  // ---------- 房间设置：圈数 / 比赛时间（仅房主可改）----------
  const TIME_OPTIONS = [0, 180, 300, 480, 600, 900];
  const timeLabel = (sec) => (sec > 0 ? `${Math.round(sec / 60)} 分钟` : '不限时');
  const lanIsHost = () => lan.connected && lan.id != null && lan.hostId === lan.id;
  function updateLanSettingsUi() {
    const box = $('lan-settings');
    if (!box) return;
    box.classList.toggle('readonly', !lanIsHost());
    const lapsEl = $('ls-laps');
    if (lapsEl) lapsEl.textContent = String(lan.laps);
    const timeEl = $('ls-time');
    if (timeEl) timeEl.textContent = timeLabel(lan.timeLimit);
    const owner = $('ls-owner');
    if (owner) {
      if (!lan.connected) owner.textContent = '';
      else if (lanIsHost()) owner.textContent = '你是房主，可修改';
      else {
        const h = (lan.players || []).find((p) => p.id === lan.hostId);
        owner.textContent = h ? `房主：${h.name} 设置中` : '等待房主';
      }
    }
    const hint = $('lan-hint');
    if (hint) hint.textContent = `同一 Wi-Fi 最多 7 人 · 至少 2 人，全员准备后发车 · ${lan.laps} 圈${lan.timeLimit ? ' · 限时 ' + timeLabel(lan.timeLimit) : ''}`;
  }
  function sendLanSettings(patch) {
    if (app.mode !== 'lan' || !lanIsHost() || lan.phase !== 'lobby') return;
    lanClient.sendSettings(patch);
  }
  function stepLanTime(dir) {
    let i = TIME_OPTIONS.indexOf(lan.timeLimit);
    if (i < 0) i = TIME_OPTIONS.findIndex((v) => v >= lan.timeLimit);
    if (i < 0) i = TIME_OPTIONS.length - 1;
    const next = TIME_OPTIONS[clamp(i + dir, 0, TIME_OPTIONS.length - 1)];
    if (next !== lan.timeLimit) sendLanSettings({ timeLimitSec: next });
  }
  function renderLanRoster() {
    const box = $('lan-roster');
    if (!box) return;
    const ps = lan.players || [];
    if (!ps.length) {
      box.innerHTML = '<div class="lan-empty">暂无车手：同一 Wi-Fi 下其他手机/电脑打开本页即可加入</div>';
      return;
    }
    box.innerHTML = '';
    for (const p of ps) {
      const div = document.createElement('div');
      div.className = 'lan-player' + (p.id === lan.id ? ' me' : '') + (p.ready ? ' ready' : '');
      let stTxt;
      if (lan.phase === 'lobby' || lan.phase === 'finished') stTxt = p.ready ? '已准备' : '未准备';
      else if (p.spectator) stTxt = '下局';
      else if (p.finished) stTxt = '完赛';
      else stTxt = `圈 ${p.lapsDone || 0}`;
      div.innerHTML = `<span class="dot" style="background:${lanHex(p.color)}"></span><span class="pname"></span><span class="pveh"></span><span class="pstate"></span>`;
      div.querySelector('.pname').textContent = p.name + (p.id === lan.id ? '（我）' : '');
      div.querySelector('.pname').classList.toggle('host', p.id === lan.hostId);
      div.querySelector('.pveh').textContent = lanVehicleName(p.vehicle);
      div.querySelector('.pstate').textContent = stTxt;
      box.appendChild(div);
    }
  }
  function updateLanLobbyUi() {
    renderLanRoster();
    updateLanSettingsUi();
    const btn = $('btn-ready');
    if (!btn) return;
    const canReady = app.mode === 'lan' && lan.connected && lan.phase === 'lobby' && !lan.inGrid;
    btn.disabled = !canReady;
    btn.textContent = lan.myReady ? '取消准备' : '准备';
    btn.classList.toggle('accent-ready', !!lan.myReady);
    if (lan.error) { lanSetStatus(lan.error, 'off'); return; }
    if (!lan.connected) return;
    if (lan.phase === 'countdown' || lan.phase === 'racing') lanSetStatus(lan.inGrid ? '比赛中' : '比赛进行中 · 等待下一局', 'wait');
    else if (lan.phase === 'finished') lanSetStatus('结算中', 'wait');
    else if (lan.connected) lanSetStatus(`已连接${lanConnLabel()} · ${lan.players.length}/${lan.max} 人`, 'ok');
  }
  function onLanProfileChange() {
    if (app.mode !== 'lan' || !lan.connected) return;
    lanClient.updateProfile({ name: lanNameValue(), vehicle: vehicle.id });
    try { localStorage.setItem('nkv1:playerName', lanNameValue()); } catch (_) { /* ignore */ }
  }
  // App 内：本机地址提示 + 可填朋友主机地址加入
  function lanSelfInfo() {
    if (!APP) return null;
    let ip = '', port = 4173;
    try { ip = String(APP.getLanIp ? (APP.getLanIp() || '') : ''); } catch (_) { /* ignore */ }
    try { port = Number(APP.getPort ? APP.getPort() : 0) || 4173; } catch (_) { /* ignore */ }
    return { ip, port };
  }
  let copyTimer;
  const shareHint = () => APP && !lan.hostOverride
    ? '朋友用同一 Wi-Fi 在浏览器打开 · 请保持主机在前台'
    : '将网址发给同一 Wi-Fi 下的朋友，用浏览器打开';
  function updateLanHostUi() {
    $('lan-host-row').classList.toggle('hidden', !APP);
    const info = APP && !lan.hostOverride ? lanSelfInfo() : null;
    const url = info ? (info.ip && roomInvite(info.ip + ':' + info.port)) : roomInvite(lan.hostOverride);
    const self = $('lan-self-addr');
    const link = $('lan-link');
    self.classList.toggle('hidden', !url && !info);
    self.classList.toggle('off', !url);
    $('btn-lan-copy').classList.toggle('hidden', !url);
    if (link.textContent !== url || !url) {
      clearTimeout(copyTimer);
      link.textContent = url;
      $('lan-copy-status').textContent = url ? shareHint() : '未检测到局域网地址，请连接 Wi-Fi 或开启手机热点';
    }
  }
  async function copyRoomLink() {
    updateLanHostUi();
    const link = $('lan-link');
    const url = link.textContent;
    if (!url) return;
    let ok = false;
    try {
      if (APP?.copyLanUrl) ok = APP.copyLanUrl(url) === true;
      if (!ok && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch { /* 普通 HTTP 或权限受限时使用选区复制 */ }
    if (!ok) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(link);
      selection.removeAllRanges();
      selection.addRange(range);
      try { ok = document.execCommand('copy'); } catch { /* 保留选区 */ }
      if (ok) selection.removeAllRanges();
    }
    if (link.textContent !== url) return;
    $('lan-copy-status').textContent = ok ? '已复制网址，发给朋友用浏览器打开' : '请长按上方网址，选择复制';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { $('lan-copy-status').textContent = shareHint(); }, 3200);
  }
  const lanConnLabel = () => lan.hostOverride ? ' ' + new URL(buildWsUrl(lan.hostOverride)).host : '';
  function connectLanRoom(hostText) {
    if (IS_ONLINE) return; // 在线构建：任何路径都不发 ws（含 __game.connectLanRoom）
    if (app.mode !== 'lan') return;
    const host = APP ? String(hostText == null ? '' : hostText).trim() : '';
    try { buildWsUrl(host); } catch {
      lanSetStatus('房间地址无效，请粘贴主机复制的网址', 'off');
      return;
    }
    lan.hostOverride = host;
    lan.connected = false;
    lan.id = null;
    lan.error = '';
    lan.phase = 'lobby';
    lan.players = [];
    lan.hostId = null;
    lan.inGrid = false; lan.active = false; lan.preparing = false; lan.tickSeen = null;
    lan.finished = false; lan.myReady = false; lan.rank = 0; lan.fieldSize = 0;
    clearRemotes();
    input.clear();
    $('lan-results').classList.add('hidden');
    $('lan-countdown').classList.add('hidden');
    $('hud').classList.add('hidden');
    $('start').classList.remove('hidden');
    app.state = 'start';
    lanClient.reconnect({ name: lanNameValue(), vehicle: vehicle.id }, host);
    updateLanHostUi();
    updateLanLobbyUi();
  }
  function removeRemote(id) {
    const rem = lan.remotes.get(id);
    if (!rem) return;
    scene.remove(rem.group);
    rem.vis.dispose();
    if (rem.label && rem.label.parentNode) rem.label.parentNode.removeChild(rem.label);
    lan.remotes.delete(id);
  }
  function clearRemotes() {
    for (const id of [...lan.remotes.keys()]) removeRemote(id);
    const labels = $('lan-labels');
    if (labels) labels.innerHTML = '';
  }
  function createRemote(id, meta, pose) {
    const vis = buildRemoteKart(meta?.color ?? 0xffffff, meta?.vehicle, renderer,
      vehicle.id === meta?.vehicle ? kartModel : null);
    vis.group.position.set(pose.x, pose.y, pose.z);
    vis.group.rotation.order = 'YXZ';
    vis.group.rotation.set(0, pose.yaw, 0);
    scene.add(vis.group);
    const label = document.createElement('div');
    label.className = 'lan-tag';
    label.style.borderColor = lanHex(meta ? meta.color : 0xffffff);
    label.textContent = meta ? meta.name : '车手';
    label.style.display = 'none';
    $('lan-labels').appendChild(label);
    const rem = {
      id, vis, group: vis.group, label,
      samples: [{ t: performance.now(), x: pose.x, y: pose.y, z: pose.z, yaw: pose.yaw, steer: 0, kmh: 0 }],
      spin: 0, lastSeen: performance.now(), name: meta ? meta.name : id,
    };
    lan.remotes.set(id, rem);
    return rem;
  }
  function updateLanFrame(dt) {
    if (!lan.remotes.size) return;
    const now = performance.now();
    const rt = now - 110;
    const W = window.innerWidth, H = window.innerHeight;
    let nearest = null, nearestDistance = 15;
    camera.updateMatrixWorld();
    for (const rem of lan.remotes.values()) {
      const s = rem.samples;
      if (!s.length) continue;
      let a = s[0], b = s[0];
      if (now - s[s.length - 1].t > 450 || s.length === 1) {
        b = s[s.length - 1]; a = b;
      } else {
        for (let i = 0; i < s.length - 1; i++) {
          if (s[i].t <= rt && s[i + 1].t >= rt) { a = s[i]; b = s[i + 1]; break; }
        }
        if (a === b) { b = s[s.length - 1]; a = s[Math.max(0, s.length - 2)]; }
      }
      const u = b.t > a.t ? clamp((rt - a.t) / (b.t - a.t), 0, 1) : 1;
      const x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u, z = a.z + (b.z - a.z) * u;
      let dyaw = b.yaw - a.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      const yaw = a.yaw + dyaw * u;
      rem.spin += ((b.kmh || 0) / 3.6 / rem.vis.radius) * dt;
      rem.vis.update(x, y, z, yaw, (a.steer || 0) * (1 - u) + (b.steer || 0) * u, rem.spin, camera.position, world);
      lanTmpVec.set(x, y + 1.22, z).project(camera);
      const on = lanTmpVec.z > -1 && lanTmpVec.z < 1 && Math.abs(lanTmpVec.x) < 1 && Math.abs(lanTmpVec.y) < 1;
      if (on) {
        if (rem.label.hasAttribute('data-arrow')) {
          delete rem.label.dataset.arrow;
          delete rem.label.dataset.distance;
        }
        rem.label.style.display = 'block';
        rem.label.style.left = `${((lanTmpVec.x * 0.5 + 0.5) * W).toFixed(1)}px`;
        rem.label.style.top = `${((-lanTmpVec.y * 0.5 + 0.5) * H).toFixed(1)}px`;
      } else {
        rem.label.style.display = 'none';
        const d = Math.hypot(x - kart.pos.x, z - kart.pos.z);
        if (lan.active && d < nearestDistance) { nearest = rem; nearestDistance = d; }
      }
    }
    // 驾驶舱看不到侧后方，只提示最近的一名车手，避免多人时堆叠。
    if (nearest) {
      const v = lanTmpVec.copy(nearest.group.position).applyMatrix4(camera.matrixWorldInverse);
      const left = v.x < 0;
      const arrow = v.z > Math.abs(v.x) * 2 ? '↓' : left ? (v.z > 0 ? '↙' : '←') : (v.z > 0 ? '↘' : '→');
      const distance = Math.round(nearestDistance) + ' m';
      if (nearest.label.dataset.arrow !== arrow) nearest.label.dataset.arrow = arrow;
      if (nearest.label.dataset.distance !== distance) nearest.label.dataset.distance = distance;
      nearest.label.style.display = 'block';
      nearest.label.style.left = '50%';
      nearest.label.style.top = '12%';
    }
  }
  // 斗车：把远端车整理成碰撞体列表。
  // 渲染位是 110 ms 之前的插值结果，高速时与真车相差 1 m 以上，直接拿来判碰撞会让后车「提前刹停」；
  // 所以碰撞用「最新一次采样 + 按其速度外推到当前时刻」的位置与速度。
  const bodyBuf = [];
  function remoteBodies() {
    bodyBuf.length = 0;
    const now = performance.now();
    for (const rem of lan.remotes.values()) {
      if (now - rem.lastSeen > 600) continue; // 断流的车不参与碰撞
      const last = rem.samples[rem.samples.length - 1];
      if (!last) continue;
      const age = Math.min(0.2, Math.max(0, (now - last.t) / 1000));
      const v = Math.max(0, (last.kmh || 0) / 3.6);
      const s = Math.sin(last.yaw), c = Math.cos(last.yaw);
      bodyBuf.push({
        id: rem.id,
        x: last.x + s * v * age, y: last.y, z: last.z + c * v * age, yaw: last.yaw,
        vx: s * v, vz: c * v,
      });
    }
    return bodyBuf;
  }
  function enterLanLobbyView() {
    lan.inGrid = false;
    lan.active = false;
    lan.preparing = false;
    lan.tickSeen = null;
    lan.finished = false;
    lan.lapsDone = 0;
    lan.bestMs = null;
    lan.lastLap = null;
    lan.rank = 0;
    lan.fieldSize = 0;
    clearRemotes();
    input.clear();
    $('lan-results').classList.add('hidden');
    $('lan-countdown').classList.add('hidden');
    $('pause').classList.add('hidden');
    $('hud').classList.add('hidden');
    $('start').classList.remove('hidden');
    $('toast').classList.add('hidden');
    app.state = 'start';
    updateLanLobbyUi();
  }
  function lanAbort(msg) {
    if (app.mode !== 'lan') return;
    lan.inGrid = false;
    lan.active = false;
    lan.preparing = false;
    lan.tickSeen = null;
    lan.finished = false;
    clearRemotes();
    input.clear();
    $('lan-countdown').classList.add('hidden');
    $('lan-results').classList.add('hidden');
    $('hud').classList.add('hidden');
    $('start').classList.remove('hidden');
    app.state = 'start';
    lanSetStatus(msg || '连接断开，重连中…', 'off');
    updateLanLobbyUi();
  }
  async function beginLanGrid(m) {
    app.mode = 'lan';
    const me = (m.grid || []).find((g) => g.id === lan.id);
    lan.slot = me ? me.slot : -1;
    lan.inGrid = !!me;
    lan.laps = m.laps || lan.laps;
    lan.timeLimit = m.timeLimit || 0;
    lan.round = m.round;
    lan.fiveLights = m.lights === 5;
    lan.phase = 'countdown';
    lan.tickSeen = null;
    lan.preparing = false;
    if (!me) { updateLanLobbyUi(); return; }
    if (loadedVehicleId !== vehicle.id) {
      // 车模首次装载可能超过 1 s：期间 tick/go 照常到达，由 tickSeen 记录，装载完直接按最新进度发车
      lan.preparing = true;
      try { await loadVehicleAssets(vehicle); } finally { lan.preparing = false; }
    }
    if ((lan.phase !== 'countdown' && lan.phase !== 'racing') || !lan.inGrid || m.round !== lan.round) return;
    clearRemotes();
    kartModel?.setDriverColor(lan.color ?? 0xffba24);
    const pose = gridPose(me.slot);
    const adjacent = m.grid.find(g => g.slot === (me.slot ^ 1));
    const other = adjacent ? gridPose(adjacent.slot) : pose;
    gridCenter.set((pose.x + other.x) / 2, pose.y, (pose.z + other.z) / 2);
    kart.placeAt(pose.x, pose.z, pose.yaw, pose.y);
    lap.resetAll();
    lap.resync(kart.pos);
    routeIdx = course.nearestIndex(kart.pos.x, kart.pos.z);
    app.lastLap = null; app.offTimer = 0; app.revTime = 0; app.revDist = 0; app.gateSuppressUntil = 0;
    app.offTimer = 0;
    acc = 0; camSnap = true; wheelSpinF = 0; wheelSpinR = 0;
    input.clear();
    lan.active = false; lan.finished = false; lan.lapsDone = 0; lan.bestMs = null; lan.lastLap = null;
    lan.rank = 0; lan.fieldSize = (m.grid || []).length; lan.finishMs = null; lan.startSim = app.simTime; lan.lastSend = 0;
    $('start').classList.add('hidden');
    $('lan-results').classList.add('hidden');
    $('hud').classList.remove('hidden');
    $('hint-center').classList.add('hidden');
    app.state = 'drive';
    // 远端车手先摆在各自发车格
    for (const g of m.grid || []) {
      if (g.id === lan.id) continue;
      const meta = (lan.players || []).find((p) => p.id === g.id) || null;
      const gp = gridPose(g.slot);
      createRemote(g.id, meta, { x: gp.x, y: gp.y, z: gp.z, yaw: gp.yaw });
    }
    if (lan.tickSeen === 0 || lan.phase === 'racing') {
      lanGoVisual();
    } else {
      showLights(lan.fiveLights ? 0 : (6 - (lan.tickSeen || m.secs || 3)));
      if (lan.fiveLights) lanClient.send({ t: 'gridReady', round: m.round });
    }
    lastTs = performance.now();
    const yawCam = pose.yaw;
    camera.position.set(pose.x, pose.y + 0.9, pose.z);
    camera.lookAt(pose.x + Math.sin(yawCam) * 14, pose.y + 0.64, pose.z + Math.cos(yawCam) * 14);
  }
  const lamps = Array.from(document.querySelectorAll('#lan-lights i'));
  let lightTimer;
  function showLights(lit, start = false) {
    clearTimeout(lightTimer);
    const cd = $('lan-countdown');
    cd.classList.remove('hidden');
    cd.classList.toggle('go', start);
    lamps.forEach((lamp, i) => lamp.classList.toggle('lit', i < lit));
    const label = start ? '熄灯发车' : lit ? '红灯 ' + lit + ' / 5' : '等待车手就位';
    $('lan-lights').setAttribute('aria-label', label);
    $('lan-count-sub').textContent = start ? '' : (!lit ? '等待车手就位' :
      '熄灯发车 · ' + lan.laps + ' 圈' + (lan.timeLimit ? ' · ' + timeLabel(lan.timeLimit) : ''));
    if (start) lightTimer = setTimeout(() => cd.classList.add('hidden'), 460);
  }
  function lanGoVisual() {
    if (lan.active) return;
    showLights(0, true);
    lan.active = true;
    lan.phase = 'racing';
    lan.startSim = app.simTime;
    lan.goAt = performance.now();
    // 灯亮时物理冻结。保留按住的油门，统一从熄灯帧起生效。
    lastTs = performance.now();
    acc = 0;
    startAudio();
  }

  lanClient.on('status', (st) => {
    if (app.mode !== 'lan') return;
    lan.connected = st.state === 'open';
    if (st.state === 'connecting') {
      if (!lan.error) lanSetStatus(lan.hostOverride ? '连接' + lanConnLabel() + ' …' : (APP ? '连接本机房间…' : '连接中…'), 'wait');
    } else if (st.state === 'closed') {
      lan.players = [];
      lan.id = null;
      lan.myReady = false;
      if (!lan.error) lan.error = '重连中，请检查同一 Wi-Fi、主机前台和设备隔离设置';
      if (lan.inGrid || app.state === 'drive' || app.state === 'results') lanAbort('与房间断开，已退出本局');
    } else if (st.state === 'error') {
      lan.error = st.error || '连接失败';
      lanSetStatus(lan.error, 'off');
    } else if (st.state === 'open') {
      lan.error = '';
      lanSetStatus('已连接', 'ok');
    }
    updateLanLobbyUi();
  });
  lanClient.on('welcome', (m) => {
    lan.id = m.id; lan.color = m.color; lan.colorIdx = m.colorIdx;
    lan.laps = m.laps || 3; lan.max = m.max || 7; lan.phase = m.phase || 'lobby';
    lan.timeLimit = m.timeLimit || 0; lan.hostId = m.hostId || null;
    lan.error = '';
    updateLanLobbyUi();
  });
  lanClient.on('lobby', (m) => {
    lan.phase = m.phase || lan.phase;
    lan.laps = m.laps || lan.laps;
    lan.timeLimit = m.timeLimit || 0;
    lan.hostId = m.hostId || null;
    lan.players = m.players || [];
    const me = lan.players.find((p) => p.id === lan.id);
    lan.myReady = !!(me && me.ready);
    if (m.phase === 'lobby') {
      // 房间回到等待厅（含倒计时中有人掉线被取消）：无论此前处于装载/发车格/结果页，都统一回到开始页
      enterLanLobbyView();
    }
    updateLanLobbyUi();
  });
  lanClient.on('countdown', (m) => {
    if (app.mode !== 'lan') return;
    lan.phase = 'countdown';
    lan.laps = m.laps || lan.laps;
    lan.timeLimit = m.timeLimit || 0;
    $('lan-countdown').classList.add('hidden');
    beginLanGrid(m).catch((e) => { console.error(e); lanSetStatus('进入比赛失败', 'off'); });
  });
  lanClient.on('tick', m => {
    if (!lan.inGrid || lan.phase !== 'countdown' || m.round !== lan.round) return;
    if (m.n > 0) {
      lan.tickSeen = m.n;
      if (!lan.preparing) showLights(m.lit ?? (6 - m.n));
    } else if (!lan.fiveLights) {
      lan.tickSeen = 0;
      if (!lan.preparing) lanGoVisual();
    }
  });
  lanClient.on('go', m => {
    if (!lan.inGrid || lan.phase !== 'countdown' || m.round !== lan.round) return;
    lan.tickSeen = 0;
    if (!lan.preparing) lanGoVisual();
  });
  lanClient.on('state', (m) => {
    if (app.mode !== 'lan') return;
    if (!lan.inGrid || lan.preparing) return;
    const pts = m.p || [];
    const order = m.order || [];
    const idx = order.indexOf(lan.id);
    if (idx >= 0) lan.rank = idx + 1;
    lan.fieldSize = order.length || lan.fieldSize;
    const now = performance.now();
    for (const p of pts) {
      if (p.id === lan.id) continue;
      // 老版房间尚未收到玩家首帧时发送全零占位，保留其真实发车格。
      if (p.hasState === false || ![p.x, p.y, p.z, p.yaw].every(Number.isFinite)
          || (p.x === 0 && p.y === 0 && p.z === 0)) continue;
      let rem = lan.remotes.get(p.id);
      if (!rem) {
        const meta = lan.players.find((x) => x.id === p.id) || p;
        rem = createRemote(p.id, meta, p);
      }
      rem.samples.push({ t: now, x: p.x, y: p.y, z: p.z, yaw: p.yaw, steer: p.steer, kmh: p.kmh, finished: p.finished });
      if (rem.samples.length > 12) rem.samples.shift();
      rem.lastSeen = now;
    }
    for (const id of [...lan.remotes.keys()]) {
      if (!pts.some((p) => p.id === id) && now - lan.remotes.get(id).lastSeen > 3000) removeRemote(id);
    }
  });
  lanClient.on('playerLeft', (p) => removeRemote(p.id));
  lanClient.on('error', (m) => {
    lan.error = m.error || '房间错误';
    lanSetStatus(lan.error, 'off');
    updateLanLobbyUi();
  });
  lanClient.on('raceEnd', (m) => {
    if (app.mode !== 'lan') return;
    lan.phase = 'finished';
    lan.active = false;
    lan.preparing = false;
    lan.inGrid = false;
    input.clear();
    $('lan-countdown').classList.add('hidden');
    $('hud').classList.add('hidden');
    clearRemotes();
    const list = $('lan-results-list');
    list.innerHTML = '';
    const sub = document.createElement('div');
    sub.className = 'res-sub';
    const endReason = { all: '全员完赛', grace: '完赛宽限到时', timeout: '比赛时间到' }[m.reason] || '';
    if (m.timeLimit) lan.timeLimit = m.timeLimit;
    sub.textContent = `${m.laps || lan.laps} 圈${lan.timeLimit ? ' · 限时 ' + timeLabel(lan.timeLimit) : ''} · ${(m.results || []).length} 人${endReason ? ' · ' + endReason : ''}`;
    list.appendChild(sub);
    let mineRank = null;
    for (const r of m.results || []) {
      const row = document.createElement('div');
      row.className = 'res-row' + (r.id === lan.id ? ' me' : '') + (r.finished ? '' : ' dnf');
      row.innerHTML = `<span class="res-rank">${r.rank}</span><span class="res-dot" style="background:${lanHex(r.color)}"></span><span class="res-name"></span><span class="res-veh"></span><span class="res-time"></span><span class="res-best"></span>`;
      row.querySelector('.res-name').textContent = r.name + (r.id === lan.id ? '（我）' : '');
      row.querySelector('.res-veh').textContent = lanVehicleName(r.vehicle);
      row.querySelector('.res-time').textContent = r.finished && r.totalMs != null ? fmtTime(r.totalMs) : `未完成 ${r.lapsDone || 0}/${m.laps || lan.laps}`;
      row.querySelector('.res-best').textContent = r.bestMs != null ? `最快 ${fmtTime(r.bestMs)}` : '最快 --';
      list.appendChild(row);
      if (r.id === lan.id) mineRank = r.rank;
    }
    if (mineRank) {
      const t = document.createElement('div');
      t.className = 'res-sub';
      t.style.marginTop = '8px';
      t.textContent = `你的名次：第 ${mineRank} 名`;
      list.appendChild(t);
    }
    $('lan-results').classList.remove('hidden');
    app.state = 'results';
    updateLanLobbyUi();
  });

  function setMode(mode) {
    garage.invalidate();
    if (IS_ONLINE && mode === 'lan') return; // 在线构建：__game.setMode('lan') 也进不了联机界面
    if (mode !== 'single' && mode !== 'lan') return;
    if (app.mode === mode) return;
    if (app.state !== 'start') return; // 仅开始页可切换
    app.mode = mode;
    document.querySelectorAll('#mode-tabs .tab').forEach((t) => t.classList.toggle('active', t.dataset.mode === mode));
    const card = document.querySelector('.start-card');
    if (card) card.classList.toggle('lan-mode', mode === 'lan');
    $('single-actions').classList.toggle('hidden', mode === 'lan');
    $('lan-panel').classList.toggle('hidden', mode !== 'lan');
    if (mode === 'lan') {
      // App：输入框显示当前主机（空 = 本机房间）；浏览器：始终同源
      if (APP) { const hi = $('lan-host'); if (hi) hi.value = lan.hostOverride || ''; }
      connectLanRoom(APP ? lan.hostOverride : '');
    } else {
      lanClient.disconnect();
      lan.connected = false;
      lan.inGrid = false; lan.active = false; lan.finished = false; lan.myReady = false;
      lan.players = [];
      clearRemotes();
      $('lan-countdown').classList.add('hidden');
      $('lan-results').classList.add('hidden');
      placeAtSpawn();
      lap.resetAll();
      lap.resync(kart.pos);
      app.lastLap = null;
      updateLanLobbyUi();
    }
  }

  // ---------- 主循环 ----------
  const measure=frameStats()
  function frame(ts) {
    requestAnimationFrame(frame);
    const rawDt = Math.min(Math.max((ts - lastTs) / 1000, 0.001), CONFIG.maxFrameDt);
    lastTs = ts;
    padControls.poll(input,app,disarmClear,kart.speedKmh);
    input.update(rawDt, app.state === 'start');
    app.frames++;
    app.frameMs += (rawDt * 1000 - app.frameMs) * 0.08;
    app.fpsAcc += rawDt; app.fpsFrames++;
    if (app.fpsAcc >= 0.5) { app.fps = app.fpsFrames / app.fpsAcc; app.fpsAcc = 0; app.fpsFrames = 0; }

    const lanFrozen = app.mode === 'lan' && app.state === 'drive' && !lan.active;
    const driving = app.state === 'drive' && !app.portraitBlocked && !lanFrozen;
    if (driving) {
      acc += rawDt;
      let steps = 0;
      const snapInput = app.mode === 'lan' && lan.finished ? { steer: 0, throttle: 0, brake: 0.4 } : padControls.sample(input,rawDt);
      // 斗车碰撞体：每帧取一次远端车的渲染位，本帧所有物理步复用
      const bodies = (app.mode === 'lan' && lan.inGrid && lan.remotes.size) ? remoteBodies() : null;
      while (acc >= FIXED && steps < 16) {
        const p0x = kart.pos.x, p0z = kart.pos.z;
        const ev = kart.step(FIXED, snapInput);
        if (bodies && bodies.length) {
          for (const hit of resolveKartCollisions(kart, bodies, undefined, app.simTime)) ev.push(hit);
        }
        app.simTime += FIXED;
        const rotation=kart.speed*FIXED/CONFIG.kart.wheelRadius;
        wheelSpinF+=rotation;
        wheelSpinR+=kart.axleSpeed*FIXED/CONFIG.kart.wheelRadius;
        const sup = app.simTime < app.gateSuppressUntil;
        const lapEvents = lap.update({ x: p0x, z: p0z }, { x: kart.pos.x, z: kart.pos.z }, app.simTime - FIXED, app.simTime, sup);
        telemetry.record(app.simTime,kart,snapInput,lapEvents);
        handleLapEvents(lapEvents);
        handleKartEvents(ev);
        padControls.vibrate(kart,ev);
        acc -= FIXED; steps++;
      }
      if (acc > FIXED * 8) { acc = 0; stepOverflow++; }
      updateDrivingRules(rawDt);
      // 车轮滚动角（模型轮径 0.139 m）


      showPedals(snapInput.throttle,snapInput.brake);
      audio.update(kart, snapInput,padControls.settings.effects/100);
    }

    if ((app.state === 'drive' || app.state === 'paused' || app.state === 'start') && (kartModel || kartVis)) {
      updateCamera(driving ? rawDt : 0);
    } else if (app.state === 'loading' || app.state === 'loadingVehicle' || (!kartModel && !kartVis)) {
      camera.position.set(spawn.x, spawn.y + 0.9, spawn.z);
      camera.lookAt(spawn.x + Math.sin(spawn.yaw) * 14, spawn.y + 0.64, spawn.z + Math.cos(spawn.yaw) * 14);
    }

    if (app.mode === 'lan' && lan.inGrid && lan.active) {
      const nowMs = performance.now();
      if (nowMs - lan.lastSend >= 50) {
        lan.lastSend = nowMs;
        const sRoute = course.lane[routeIdx] ? course.lane[routeIdx].s : 0;
        lanClient.sendState({
          x: kart.pos.x, y: kart.pos.y, z: kart.pos.z, yaw: Math.atan2(Math.sin(kart.yaw), Math.cos(kart.yaw)), steer: kart.steer,
          kmh: kart.speedKmh, s: sRoute, lapsDone: lan.lapsDone, finished: lan.finished,
        });
      }
    }
    if (app.mode === 'lan') updateLanFrame(app.state === 'drive' ? rawDt : 0);

    // 体感转向指示（仅「按钮 + 体感」模式显示）
    if (input.controlMode === 'tilt') {
      const dot = $('tilt-dot');
      if (dot) dot.style.left = `${(50 + input.tilt.value * 46).toFixed(1)}%`;
      const txt = $('tilt-text');
      if (txt) {
        const want = `体感转向 ${input.tilt.value > 0.02 ? '右' : input.tilt.value < -0.02 ? '左' : ''} ${Math.round(Math.abs(input.tilt.value) * 100)}%`;
        if (txt.textContent !== want) txt.textContent = want;
      }
    }

    updateHud();
    environment(camera,app.state==='drive'||app.state==='paused',padControls.settings.shadows,padControls.settings.aggregate);
    if(app.state==='welcome')garage.drawWelcome(scene,course,world);
    else if(app.mode==='single' && app.state==='start')garage.draw();
    else if (app.state !== 'error') renderer.render(scene, camera);

    diag.state = app.state;
    diag.view = app.view;
    diag.fps = Math.round(app.fps * 10) / 10;
    diag.ms = Math.round(app.frameMs * 100) / 100;
    diag.calls = renderer.info.render.calls;
    diag.tris = renderer.info.render.triangles;
    diag.kmh = Math.round(kart.speedKmh * 10) / 10;
    diag.lapState = lap.state;
    diag.lapMs = lap.state === 'timing' ? Math.round((app.simTime - lap.lapStart) * 1000) : 0;
    diag.lapNo = lap.lapNo;
    diag.surface = kart.surface;
    diag.simTime = Math.round(app.simTime * 1000) / 1000;
    diag.pos = [Math.round(kart.pos.x * 100) / 100, Math.round(kart.pos.y * 100) / 100, Math.round(kart.pos.z * 100) / 100];
    diag.yaw = Math.round(kart.yaw * 1000) / 1000;
    diag.yawRate = Math.round(kart.yawRate * 1000) / 1000;
    diag.yawRate = Math.round(kart.yawRate * 1000) / 1000;
    diag.offTrack = app.offTimer > 0.05;
    diag.gear = kart.gear;
    diag.rpm = Math.round(kart.rpm);
    diag.shifts = kart.shiftCount;
    // 触屏方向盘视觉：按住拖动时跟手（输入角），松手后随物理 steer 平滑回正
    const wheelEl = $('steer-wheel');
    const wheelDeg = input.wheel.dragging ? input.wheel.angleDeg : kart.steer * input.wheel.maxDeg;
    if (wheelEl) wheelEl.style.transform = `rotate(${wheelDeg.toFixed(1)}deg)`;
    diag.wheelSteer = Math.round(input.wheel.steer * 1000) / 1000;
    diag.wheelDeg = Math.round(wheelDeg * 10) / 10;

    diag.controlMode = input.controlMode;
    diag.tiltActive = input.tilt.active;
    diag.tiltSource = input.tilt.source;
    diag.tiltValue = Math.round(input.tilt.value * 1000) / 1000;
    diag.tiltDeg = Math.round(input.tilt.rawDeg * 10) / 10;
    diag.tiltOffset = Math.round(input.tilt.offset * 10) / 10;
    diag.holdGas = Math.round(input.hold.gas.value * 1000) / 1000;
    diag.holdBrake = Math.round(input.hold.brake.value * 1000) / 1000;
    diag.kartHits = diag.kartHits || 0;
    diag.audio = audio.ready && audio.ctx && audio.ctx.state === 'running' ? 'running' : (audio.ready ? (audio.ctx && audio.ctx.state) : 'off');
    diag.mode = app.mode;
    diag.lanHost = lan.hostOverride;
    diag.lanUrl = lanClient.url || '';
    diag.app = !!APP;
    diag.lanPhase = lan.phase;
    diag.lanActive = lan.active;
    diag.lanRemotes = lan.remotes.size;
    diag.lanRealModels = 0;
    for (const rem of lan.remotes.values()) if (rem.vis.realModel?.visible) diag.lanRealModels++;
    diag.lanRank = lan.rank;
    diag.lanTimeLimit = lan.timeLimit;
    diag.lanHostId = lan.hostId;
    diag.lanIsHost = lanIsHost();
    diag.lanLapsDone = lan.lapsDone;
    diag.lanFinished = lan.finished;
    diag.lanCountdown = $('lan-countdown').classList.contains('hidden') ? '' : $('lan-lights').getAttribute('aria-label');
    diag.lanLights = diag.lanCountdown ? lamps.filter(el => el.classList.contains('lit')).length : 0;
    diag.lighting = scene.userData.lighting;
    diag.vehicle = app.vehicleId;
    diag.modelId = kartModel ? kartModel.modelId : null;
    diag.laps = store.stats.laps;
    diag.stepOverflow = stepOverflow;
    measure(ts,driving,diag);
  }

  // ---------- HUD ----------
  let lastHudState = '';
  function updateHud() {
    if (app.state === 'welcome' || app.state === 'loading' || app.state === 'start' || app.state === 'loadingVehicle' || app.state === 'error') return;
    const snap = lap.snapshot(app.simTime);
    const curEl = $('t-cur');
    const timingEl = $('timing');
    if (snap.timing) {
      curEl.textContent = fmtTime(snap.currentMs);
    } else {
      curEl.textContent = '--:--.---';
    }
    const invalidLive = snap.timing && snap.invalidReasons.length > 0;
    timingEl.classList.toggle('invalid', invalidLive);
    const lanSession = app.mode === 'lan' && lan.inGrid;
    $('t-best').textContent = lanSession
      ? (lan.bestMs != null ? fmtTime(lan.bestMs) : '--:--.---')
      : (store.best ? fmtTime(store.best.ms) : '--:--.---');
    const last = lanSession ? lan.lastLap : app.lastLap;
    $('t-last').textContent = last ? `${fmtTime(last.lapTimeMs)}${last.valid ? '' : ' ✕'}` : '--:--.---';
    board.update(snap,store,last,app.mode==='single');

    const chipState = $('chip-state');
    const chipOff = $('chip-off');
    const chipInv = $('chip-invalid');
    const lanPrep = app.mode === 'lan' && app.state === 'drive' && !lan.active;
    if (app.mode === 'lan' && lan.finished) {
      chipState.textContent = '已完赛 · 等待其他车手';
    } else if (snap.timing) {
      chipState.textContent = `第 ${snap.lapNo} 圈 · 计时中`;
    } else if (lanPrep) {
      chipState.textContent = '等待发车';
    } else if (kart.speedKmh < 1.5) {
      chipState.textContent = app.mode==='lan'?'踩油门起步':'准备发车';
    } else {
      chipState.textContent = '助跑中 · 过线开表';
    }
    // 局域网：名次 + 圈数进度
    const chipRank = $('chip-rank');
    if (app.mode === 'lan' && app.state === 'drive' && lan.inGrid && lan.rank > 0) {
      const fs = lan.fieldSize || (lan.players ? lan.players.length : 0);
      const prog = lan.finished ? '已完赛' : (lanPrep ? '发车准备' : `圈 ${Math.min(lan.lapsDone, lan.laps)}/${lan.laps}`);
      chipRank.textContent = `第 ${lan.rank}/${fs} 名 · ${prog}`;
      chipRank.classList.remove('hidden');
    } else {
      chipRank.classList.add('hidden');
    }
    chipOff.classList.toggle('hidden', !(app.offTimer > 0.06));
    // 限时赛：剩余时间
    const chipTime = $('chip-time');
    if (chipTime) {
      if (app.mode === 'lan' && lan.inGrid && lan.active && lan.timeLimit > 0) {
        const left = Math.max(0, lan.timeLimit - (performance.now() - lan.goAt) / 1000);
        chipTime.textContent = `剩余 ${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
        chipTime.classList.toggle('warn', left < 30);
        chipTime.classList.remove('hidden');
      } else {
        chipTime.classList.add('hidden');
      }
    }
    if (snap.timing && snap.invalidReasons.length) {
      chipInv.classList.remove('hidden');
      chipInv.textContent = `无效: ${reasonText(snap.invalidReasons)}`;
    } else {
      chipInv.classList.add('hidden');
    }

    $('speed').textContent = String(Math.round(kart.speedKmh));
    $('gear').textContent = kart.gearLabel;
    $('rpm').textContent = String(Math.round(kart.rpm));
    const idleR = CONFIG.kart.idleRpm || 0, limR = Math.max(1, CONFIG.kart.limiterRpm || 1);
    const rf = clamp((kart.rpm - idleR) / Math.max(1, limR - idleR), 0, 1);
    const fill = $('rpmfill');
    fill.style.width = `${Math.round(rf * 100)}%`;
    fill.classList.toggle('hot', rf > 0.92);
    const surfEl = $('surface-chip');
    const sf = CONFIG.surfaces[kart.surface] || CONFIG.surfaces.ROAD;
    surfEl.textContent = sf.valid ? sf.key : `${sf.key} · 无效路面`;
    surfEl.classList.toggle('off', !sf.valid);

    // 联机时左上角已有起步提示，中央留给前车和姓名。
    const hint = $('hint-center');
    if (app.mode === 'lan') {
      hint.classList.add('hidden');
    } else if (app.state === 'drive' && snap.state === 'runout' && kart.speedKmh < 1.5) {
      hint.classList.remove('hidden');
      hint.textContent = '踩油门起步';
    } else if (app.state === 'drive' && snap.state === 'runout') {
      hint.classList.remove('hidden');
      hint.textContent = '冲向起终点线开始计时';
    } else {
      hint.classList.add('hidden');
    }

    // toast 过期
    const toast = $('toast');
    if (app.toastUntil && performance.now() > app.toastUntil) {
      toast.classList.add('hidden');
      app.toastUntil = 0;
    }
    if (app.state === 'drive') drawMinimap();
  }

  // ---------- 事件接线 ----------
  input.on('startKey', () => {
    if (app.state === 'start') startDriving();
    else if (app.state === 'paused') togglePause();
  });
  input.on('reset', doReset);
  input.on('camera', () => { if (app.state === 'drive') toggleCamera(); });
  input.on('pause', () => { if (app.state === 'drive' || app.state === 'paused') togglePause(); });
  input.on('confirm', () => { if (app.state === 'start') startDriving(); else if (app.state === 'paused') togglePause(); });
  input.on('blur', () => { if (app.state === 'drive') togglePause(); });
  input.on('hidden', () => { if (app.state === 'drive') togglePause(); });
  input.on('audio', () => { if (app.state === 'drive') toggleAudio(); });

  $('btn-start').addEventListener('click', startDriving);
  $('btn-camera').addEventListener('click', () => { if (app.state === 'drive') toggleCamera(); });
  $('btn-reset').addEventListener('click', doReset);
  $('btn-pause').addEventListener('click', togglePause);
  $('btn-audio').addEventListener('click', () => { if (app.state === 'drive') toggleAudio(); });
  $('btn-resume').addEventListener('click', togglePause);
  $('btn-togrid').addEventListener('click', returnToGrid);
  $('btn-clear').addEventListener('click', clearRecordsAction);
  $('btn-change-car').addEventListener('click', changeVehicle);

  // ---------- 局域网对战 UI 接线 ----------
  document.querySelectorAll('#mode-tabs .tab').forEach((t) => {
    t.addEventListener('click', () => {
      if (app.state === 'start' && !loadingAssets) setMode(t.dataset.mode);
    });
  });
  $('btn-ready').addEventListener('click', () => {
    if (app.mode === 'lan' && lan.connected && lan.phase === 'lobby' && !lan.inGrid) {
      // 借这次点击手势解锁 WebAudio（手机浏览器/WebView 自动播放策略：GO 由消息触发，不能到那时才建音频上下文）
      startAudio();
      lanClient.setReady(!lan.myReady);
    }
  });
  $('lan-name').addEventListener('input', () => onLanProfileChange());
  $('ls-laps-dec').addEventListener('click', () => sendLanSettings({ laps: clamp(lan.laps - 1, 1, 9) }));
  $('ls-laps-inc').addEventListener('click', () => sendLanSettings({ laps: clamp(lan.laps + 1, 1, 9) }));
  $('ls-time-dec').addEventListener('click', () => stepLanTime(-1));
  $('ls-time-inc').addEventListener('click', () => stepLanTime(1));
  $('btn-lan-lobby').addEventListener('click', () => {
    if (app.mode === 'lan') lanClient.requestLobby();
  });
  // App 内：输入朋友的主机地址加入（或点「本机」回自己的房间）
  $('btn-lan-join').addEventListener('click', () => {
    if (app.mode !== 'lan' || app.state !== 'start') return;
    connectLanRoom($('lan-host') ? $('lan-host').value : '');
  });
  $('btn-lan-self').addEventListener('click', () => {
    if (app.mode !== 'lan' || app.state !== 'start') return;
    if ($('lan-host')) $('lan-host').value = '';
    connectLanRoom('');
  });
  $('lan-host').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); $('btn-lan-join').click(); }
  });
  $('btn-lan-copy').addEventListener('click', copyRoomLink);
  if (APP) {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && app.mode === 'lan') updateLanHostUi();
    });
    updateLanHostUi();
    setInterval(() => { if (app.mode === 'lan' && app.state === 'start') updateLanHostUi(); }, 4000);
  }
  {
    // 昵称记忆（局域网模式输入后写入 localStorage）
    let savedName = '';
    try { savedName = localStorage.getItem('nkv1:playerName') || ''; } catch (_) { /* ignore */ }
    if (savedName) $('lan-name').value = savedName.replace(/[<>]/g, '').slice(0, 10);
  }

  // 窗口与方向变化
  const onResize = () => {
    garage.invalidate();
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const portrait = h > w * 1.05 && Math.min(w, h) < 700;
    app.portraitBlocked = portrait;
    $('portrait').classList.toggle('hidden', !portrait);
  };
  window.addEventListener('resize', onResize);
  onResize();
  installDisplay(app,onResize);
  const playMenuMusic=installMusic();
  function enterGarage(){
    if(app.state!=='welcome' || app.portraitBlocked)return;
    input.clear();
    app.state='start';
    $('welcome').classList.add('hidden');
    $('start').classList.remove('hidden');
    garage.invalidate();
    playMenuMusic?.();
  }
  $('welcome').addEventListener('click',enterGarage);
  input.on('welcome',enterGarage);
  window.addEventListener('keydown',e=>{
    if(app.state!=='welcome'||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
    if(['Enter','NumpadEnter','Space','KeyW','ArrowUp'].includes(e.code)){
      e.preventDefault();e.stopImmediatePropagation();enterGarage();
    }
  },true);

  // ---------- 测试与诊断钩子 ----------
  window.__game = {
    get state() { return app.state; },
    get view() { return app.view; },
    get ready() { return app.state === 'welcome' || app.state === 'start' || app.state === 'drive' || app.state === 'paused'; },
    diag,
    input,
    kart,
    world,
    course,
    lap: () => lap,
    store: () => store,
    app,
    start: startDriving,
    reset: doReset,
    toggleCamera,
    togglePause,
    returnToGrid,
    worldStats: world.stats,
    get kartModelLoaded() { return !!kartModel; },
    get vehicleId() { return app.vehicleId; },
    get mode() { return app.mode; },
    setMode,
    connectLanRoom,
    get lanHost() { return lan.hostOverride; },
    get lanIsHost() { return lanIsHost(); },
    sendLanSettings,
    setControlMode(mode) { input.setControlMode(mode); updateControlUi(); },
    lanClient,
    get lan() { return lan; },
    vehicles: VEHICLES,
    kartModel: () => kartModel,
    changeVehicle,
    audioReady: () => audio.ready,
    setView(v) { if (v === 'cockpit' || v === 'chase') { app.view = v; applyView(); camSnap = true; } },
    /** 调试：把车放到 fast_lane 指定里程处（朝向切线方向） */
    debugPlace(s, speedKmh = 0) {
      let idx = 0;
      for (let i = 0; i < course.lane.length; i++) if (course.lane[i].s <= s) idx = i;
      const p = course.lane[idx], t = course.tangents[idx];
      kart.placeAt(p.x, p.z, Math.atan2(t.x, t.z), p.y + 3);
      routeIdx = idx;
      lap.resync(kart.pos);
      camSnap = true;
      if (speedKmh > 0) {
        kart.vx = t.x * (speedKmh / 3.6);
        kart.vz = t.z * (speedKmh / 3.6);
      }
      return { idx, s: p.s, pos: [kart.pos.x, kart.pos.y, kart.pos.z] };
    },
    forceLap(ms, valid = true, splits = null) {
      const a = Math.round(ms / 3);
      const e = { type: 'lap', lapNo: (app.lastLap?.lapNo||0)+1, lapTimeMs: ms, valid, reasons: valid ? [] : ['out'], sectorsMs: splits??[a, a, ms - 2 * a], time: app.simTime };
      handleLapEvents([e]);
      return e;
    },
  };

  // 进入开始界面
  renderVehiclePicker();
  $('vehicle-name').textContent = vehicle.name;
  app.state = 'start';
  $('loading').classList.add('hidden');
  $('start').classList.remove('hidden');
  // 分享链接直接进房。浏览器手输私网 IP 和端口时也可省略查询参数。
  const lanAddress = /^(?:192\.168\.\d+|10\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+)\.\d+$/.test(location.hostname);
  const autoJoin = !IS_ONLINE && !APP && (params.get('lan') === '1' || (lanAddress && !location.search));
  if (autoJoin) setMode('lan');
  else {
    app.state='welcome';
    $('start').classList.add('hidden');
    $('welcome').classList.remove('hidden');
  }
  lastTs = performance.now();
  requestAnimationFrame(frame);
}

init().catch((err) => {
  console.error(err);
  app.state = 'error';
  document.body.innerHTML = `<div style="padding:40px;color:#ff9c9c;font-family:monospace;white-space:pre-wrap">初始化失败：${String(err && err.stack || err)}</div>`;
});
