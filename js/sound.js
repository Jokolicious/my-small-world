// Sound effects, the phone's free built-in voice, and parent voice recordings (kept on this device in IndexedDB).
import { S } from './store.js';
import { rnd } from './util.js';

/* ---------- little sound effects ---------- */
let AC = null;
export function unlockAudio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch (e) { /* no audio */ } }
document.addEventListener('pointerdown', unlockAudio, { capture: true });
export function tone(f, t = 0, d = 0.15, type = 'triangle', v = 0.14) {
  if (!AC) return;
  try {
    const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime + t;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(0.001, n + d);
    o.connect(g).connect(AC.destination); o.start(n); o.stop(n + d + 0.03);
  } catch (e) { /* ignore */ }
}
// Simple synthesised drums for the music island.
export function drum(kind) {
  if (!AC) return;
  try {
    const n = AC.currentTime, g = AC.createGain(); g.connect(AC.destination);
    if (kind === 'kick') { const o = AC.createOscillator(); o.frequency.setValueAtTime(150, n); o.frequency.exponentialRampToValueAtTime(40, n + 0.25); g.gain.setValueAtTime(0.6, n); g.gain.exponentialRampToValueAtTime(0.001, n + 0.3); o.connect(g); o.start(n); o.stop(n + 0.32); return; }
    if (kind === 'tom') { const o = AC.createOscillator(); o.frequency.setValueAtTime(220, n); o.frequency.exponentialRampToValueAtTime(110, n + 0.2); g.gain.setValueAtTime(0.4, n); g.gain.exponentialRampToValueAtTime(0.001, n + 0.25); o.connect(g); o.start(n); o.stop(n + 0.27); return; }
    const len = kind === 'hat' ? 0.06 : 0.18, buf = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = AC.createBufferSource(), f = AC.createBiquadFilter(); src.buffer = buf; f.type = kind === 'hat' ? 'highpass' : 'bandpass'; f.frequency.value = kind === 'hat' ? 7000 : kind === 'clap' ? 1500 : 2500;
    g.gain.setValueAtTime(kind === 'hat' ? 0.25 : 0.5, n); src.connect(f).connect(g); src.start(n);
  } catch (e) { /* ignore */ }
}
export const sfx = {
  blip: (i = 0) => { tone(520 + i * 70, 0, 0.12); tone(780 + i * 70, 0.08, 0.18); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3)),
  boop: () => tone(200, 0, 0.22, 'sine', 0.13),
  pop: () => { tone(900, 0, 0.06, 'square', 0.07); tone(300, 0.03, 0.1, 'sine', 0.1); },
  tap: () => tone(660, 0, 0.05, 'sine', 0.08),
  chomp: () => { tone(180, 0, 0.12, 'square', 0.08); tone(140, 0.15, 0.12, 'square', 0.08); },
  page: () => { tone(300, 0, 0.12, 'sine', 0.05); tone(500, 0.06, 0.1, 'sine', 0.04); },
};

/* ---------- recordings ---------- */
export const VO = {};
let IDB = null;
const openDB = () => new Promise((res) => { try { const r = indexedDB.open('msw-voice', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
const write = (fn) => new Promise((res) => { if (!IDB) return res(false); try { const t = IDB.transaction('clips', 'readwrite'); fn(t.objectStore('clips')); t.oncomplete = () => res(true); t.onerror = () => res(false); } catch (e) { res(false); } });
export const storageOK = () => !!IDB;
export async function loadClips() {
  IDB = await openDB(); if (!IDB) return;
  await new Promise((res) => { try { const c = IDB.transaction('clips').objectStore('clips').openCursor(); c.onsuccess = () => { const k = c.result; if (k) { VO[k.key] = URL.createObjectURL(k.value); k.continue(); } else res(); }; c.onerror = () => res(); } catch (e) { res(); } });
}
export async function putClip(k, blob) { if (VO[k]) URL.revokeObjectURL(VO[k]); VO[k] = URL.createObjectURL(blob); await write((s) => s.put(blob, k)); }
export async function delClip(k) { if (VO[k]) URL.revokeObjectURL(VO[k]); delete VO[k]; await write((s) => s.delete(k)); }
export const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream), chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start();
  return {
    stop: () => new Promise((res) => { rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); }; rec.stop(); }),
    cancel: () => { try { rec.stop(); } catch (e) { /* */ } stream.getTracks().forEach((t) => t.stop()); },
  };
}

/* ---------- speaking ---------- */
export let VOICES = [];
const voiceListeners = [];
export const onVoices = (fn) => voiceListeners.push(fn);
let ALLV = [];
const loadVoices = () => { try { ALLV = speechSynthesis.getVoices(); VOICES = ALLV.filter((v) => /^en/i.test(v.lang)); } catch (e) { VOICES = []; } voiceListeners.forEach((f) => f()); };
try { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; } catch (e) { /* no speech */ }
export const curVoice = () => VOICES.find((v) => v.name === S.set.voice) || VOICES.find((v) => /en[-_](GB|MY|US)/i.test(v.lang)) || VOICES[0] || null;
// A voice for another language if the phone has one: 'ms' Malay (Indonesian is close enough), 'ar' Arabic.
export const voiceFor = (lang) => { if (!lang) return null; const want = lang === 'ms' ? /^(ms|id)/i : new RegExp('^' + lang, 'i'); return ALLV.find((v) => want.test(v.lang) && /ms|MY/.test(v.lang)) || ALLV.find((v) => want.test(v.lang)) || null; };
export const hasVoice = (lang) => !!voiceFor(lang);

let playing = null;
export let token = 0;            // bumps whenever speech should be abandoned
export function stopVoice() { token++; try { speechSynthesis.cancel(); } catch (e) { /* */ } if (playing) { try { playing.pause(); } catch (e) { /* */ } playing = null; } }
function tts(text, lang) {
  return new Promise((res) => {
    let done = false; const f = () => { if (!done) { done = true; res(); } };
    setTimeout(f, 2500 + text.length * 130);
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = S.set.rate || 0.85; u.pitch = 1.12;
      const lv = lang && voiceFor(lang), v = lv || curVoice(); if (v) { u.voice = v; u.lang = v.lang; }
      if (lv) u.pitch = 1;
      u.onend = f; u.onerror = f; speechSynthesis.speak(u);
    } catch (e) { f(); }
  });
}
// One spoken part: a parent's recording if there is one, else the phone voice.
// lang: speak `text` with a voice for that language if the phone has one, otherwise speak `alt` (an English-voice spelling).
function speakOne(text, key, lang, alt) {
  const fallback = () => (lang && !hasVoice(lang) ? tts(alt || text) : tts(text, lang));
  if (key && VO[key]) return new Promise((res) => { let d = false; const f = () => { if (!d) { d = true; res(); } }; setTimeout(f, 12000); const a = new Audio(VO[key]); playing = a; a.onended = f; a.onerror = () => fallback().then(f); a.play().catch(() => fallback().then(f)); });
  if (!text && !alt) return Promise.resolve();
  return fallback();
}
// say('text', 'clipKey') or say([['text','key','lang','alt'], ...]) — plays in order, stops if interrupted.
const busy = () => { try { return speechSynthesis.speaking || speechSynthesis.pending || !!playing; } catch (e) { return !!playing; } };
export async function say(text, key) {
  const wasBusy = busy();
  stopVoice(); const t = token;
  // Safari (iPhone/iPad) can repeat words if new speech starts the instant old speech is cancelled.
  if (wasBusy) await new Promise((r) => setTimeout(r, 150));
  const parts = Array.isArray(text) ? text : [[text, key]];
  for (const [tx, k, lang, alt] of parts) { if (t !== token) return; await speakOne(tx, k, lang, alt); }
}

/* ---------- recordable phrases ---------- */
export const PHRASES = [
  ['hello', 'Hi! Let\'s play!'], ['great', 'Great job!'], ['yes', 'Yes!'], ['again', 'Oops! Try again.'],
  ['trace', 'Let\'s trace it!'], ['find', 'Can you find it?'], ['sounds', 'What starts with…'], ['little', 'Find the little letter!'],
  ['pop', 'Pop the balloons!'], ['missing', 'What\'s missing?'], ['feed', 'I\'m hungry! Feed me!'], ['memory', 'Find the pairs!'],
  ['count', 'Let\'s count!'], ['which', 'How many?'], ['more', 'Which has more?'], ['next', 'What comes next?'], ['order', 'Pop them in order!'],
  ['lesson', 'Now you try!'], ['break', 'Time for a break!'],
];
export const PH = Object.fromEntries(PHRASES);
export const sayPh = (k) => say(PH[k], k);
const CHEERS = ['Yes!', 'Great!', 'Super!', 'You got it!', 'Awesome!', 'Well done!'];
export const cheer = () => (VO.yes ? sayPh('yes') : say(rnd(CHEERS)));
export const bigCheer = () => (VO.great ? sayPh('great') : say(S.prof.name ? `Great job, ${S.prof.name}!` : 'Great job!'));
