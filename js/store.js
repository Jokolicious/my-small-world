// Everything the app remembers lives here, saved on this device only (localStorage).
import { todayKey } from './util.js';

const KEY = 'my-small-world.v1';

export const DEFAULT_REWARDS = [
  { id: 'r1', name: 'Extra bedtime story', cost: 10, icon: 'book' },
  { id: 'r2', name: 'Ice cream', cost: 20, icon: 'icecream' },
  { id: 'r3', name: 'Trip to the park', cost: 50, icon: 'tree' },
  { id: 'r4', name: 'New toy', cost: 120, icon: 'gift' },
];

export const DEF = () => ({
  v: 1,
  prof: { name: '', age: 4, set: false },
  buddy: 'dino',
  outfit: { hat: '', eyes: '', neck: '', bg: 'sky' },
  owned: { buddies: ['dino', 'pup', 'octo', 'robot', 'kitty', 'bunny'], items: [] },
  stars: 0,          // stars he can spend
  earned: 0,         // all stars ever earned
  trace: {},         // 'abc:A' -> best stars
  acts: {},          // 'abc.find' -> {best, plays, last}
  lessons: {},       // 'reading:s' -> {stars, t}
  hist: [],          // diary entries
  trophies: {},      // id -> time won
  rewards: DEFAULT_REWARDS.map((r) => ({ ...r })),
  requests: [],      // {id, rid, name, cost, t, status: pending|given|declined}
  day: { d: '', n: 0, bonus: false },
  set: { tol: 'easy', limit: 0, voice: '', rate: 0.85, unlockAll: false, egg: 30 },
});

export let S = DEF();

function merge(base, v) {
  const out = { ...base };
  for (const k in v) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && v[k] && typeof v[k] === 'object' && !Array.isArray(v[k])) out[k] = merge(base[k], v[k]);
    else if (v[k] !== undefined) out[k] = v[k];
  }
  return out;
}

export function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') S = merge(DEF(), v); } catch (e) { /* storage blocked: run with defaults */ }
}
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
export function replaceState(n) { S = n; save(); }

export function addStars(n) { S.stars += n; S.earned += n; save(); }

// One finished lesson or game. Returns {bonus} when today's goal is reached.
export function logActivity(entry) {
  S.hist.unshift({ t: Date.now(), ...entry });
  S.hist = S.hist.slice(0, 400);
  const d = todayKey();
  if (S.day.d !== d) S.day = { d, n: 0, bonus: false };
  S.day.n++;
  let bonus = 0;
  if (S.day.n >= 3 && !S.day.bonus) { S.day.bonus = true; bonus = 5; S.stars += 5; S.earned += 5; }
  save();
  return { bonus };
}
export function todayCount() { return S.day.d === todayKey() ? S.day.n : 0; }

export function recordAct(world, act, stars) {
  const k = world + '.' + act, r = S.acts[k] || { best: 0, plays: 0 };
  r.best = Math.max(r.best, stars); r.plays++; r.last = Date.now(); S.acts[k] = r; save();
}
export const actPlays = (world, act) => (S.acts[world + '.' + act] || {}).plays || 0;

load();
