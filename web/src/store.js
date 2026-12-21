import {mergeSplits} from './splits.js';
// 本地存档：localStorage 版本化，失败静默降级。Key 带赛道与物理版本，换版自动隔离。
import { CONFIG } from './config.js';

const VERSION = 1;
import { inLapRange } from './lap.js';


export function defaultStore() {
  return {
    v: VERSION,
    trackId: CONFIG.trackId,
    sectorBest: [],
    best: null,          // { ms, sectorsMs, at }
    top5: [],            // 最好 5 个有效圈
    view: 'cockpit',
    stats: { laps: 0, valid: 0, invalid: 0, resets: 0 },
  };
}

function sanitize(obj) {
  if (!obj || obj.v !== VERSION || obj.trackId !== CONFIG.trackId) return null;
  const s = defaultStore();
  if (obj.best && typeof obj.best.ms === 'number' && inLapRange(obj.best.ms)) {
    s.best = { ms: Math.round(obj.best.ms), sectorsMs: Array.isArray(obj.best.sectorsMs) ? obj.best.sectorsMs.slice(0, 3) : [], at: obj.best.at || Date.now() };
    if (s.best.sectorsMs.length === 3) {
      const sum = s.best.sectorsMs.reduce((a, b) => a + b, 0);
      if (Math.abs(sum - s.best.ms) > 50) s.best = null;
    }
  }
  if (Array.isArray(obj.top5)) {
    s.top5 = obj.top5.filter((l) => l && typeof l.ms === 'number' && inLapRange(l.ms)).slice(0, 5);
  }
  if(Array.isArray(obj.sectorBest)&&obj.sectorBest.length===3&&obj.sectorBest.every(v=>Number.isInteger(v)&&v>0&&v<180000))
    s.sectorBest=obj.sectorBest.slice()
  for(const entry of [s.best,...s.top5])s.sectorBest=mergeSplits(s.sectorBest,entry)
  if (obj.view === 'cockpit' || obj.view === 'chase') s.view = obj.view;
  if (obj.stats && typeof obj.stats === 'object') {
    s.stats = {
      laps: obj.stats.laps | 0, valid: obj.stats.valid | 0, invalid: obj.stats.invalid | 0, resets: obj.stats.resets | 0,
    };
  }
  return s;
}

export function storageKeyFor(vehicleId) {
  return vehicleId === 'otk_kz' ? CONFIG.storageKey : `${CONFIG.storageKey}:${vehicleId}`;
}

export function loadStore(key = CONFIG.storageKey) {
  let ok = true;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { store: defaultStore(), ok: true };
    const parsed = sanitize(JSON.parse(raw));
    return { store: parsed || defaultStore(), ok: true };
  } catch (e) {
    ok = false;
    return { store: defaultStore(), ok };
  }
}

export function saveStore(store, key = CONFIG.storageKey) {
  try {
    localStorage.setItem(key, JSON.stringify(store));
    return true;
  } catch (e) {
    return false;
  }
}

/** 记录一圈：仅有效圈参与最佳与 top5 */
export function recordLap(store, lap) {
  store.stats.laps += 1;
  const entry = { ms: lap.lapTimeMs, sectorsMs: lap.sectorsMs, at: Date.now() };
  if (lap.valid) {
    store.sectorBest=mergeSplits(store.sectorBest,entry);
    store.stats.valid += 1;
    const prevBest = store.best ? store.best.ms : Infinity;
    const isBest = entry.ms < prevBest;
    if (isBest) store.best = { ms: entry.ms, sectorsMs: entry.sectorsMs, at: entry.at };
    store.top5 = [...store.top5, entry].sort((a, b) => a.ms - b.ms).slice(0, 5);
    return { isBest, prevBest: Number.isFinite(prevBest) ? prevBest : null };
  }
  store.stats.invalid += 1;
  return { isBest: false, prevBest: null };
}

export function clearRecords(store) {
  store.sectorBest=[];
  store.best = null;
  store.top5 = [];
  store.stats.laps = 0; store.stats.valid = 0; store.stats.invalid = 0;
}
