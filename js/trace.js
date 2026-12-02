// Finger tracing: stroke paths for A–Z and 1–10 in a 100×100 box, in writing order.
import { sfx, stopVoice } from './sound.js';

const P = (...c) => { const r = []; for (let i = 0; i < c.length; i += 2) r.push([c[i], c[i + 1]]); return r; };
const A = (cx, cy, rx, ry, a0, a1) => { const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 5)), r = []; for (let i = 0; i <= n; i++) { const a = ((a0 + (a1 - a0) * i / n) * Math.PI) / 180; r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return r; };
const J = (...s) => s.flat();
const bowl = [P(30, 10, 30, 90), J(P(30, 10, 54, 10), A(54, 30, 18, 20, -90, 90), P(54, 50, 30, 50))];
export const GLYPHS = {
  A: [P(50, 10, 22, 90), P(50, 10, 78, 90), P(34, 62, 66, 62)],
  B: [P(30, 10, 30, 90), J(P(30, 10, 54, 10), A(54, 30, 18, 20, -90, 90), P(54, 50, 30, 50)), J(P(30, 50, 57, 50), A(57, 70, 20, 20, -90, 90), P(57, 90, 30, 90))],
  C: [A(54, 50, 30, 40, -40, -320)],
  D: [P(28, 10, 28, 90), J(P(28, 10, 42, 10), A(42, 50, 32, 40, -90, 90), P(42, 90, 28, 90))],
  E: [P(30, 10, 30, 90), P(30, 10, 72, 10), P(30, 50, 64, 50), P(30, 90, 72, 90)],
  F: [P(30, 10, 30, 90), P(30, 10, 72, 10), P(30, 50, 64, 50)],
  G: [A(54, 50, 30, 40, -40, -360), P(84, 50, 58, 50)],
  H: [P(28, 10, 28, 90), P(72, 10, 72, 90), P(28, 50, 72, 50)],
  I: [P(50, 10, 50, 90), P(34, 10, 66, 10), P(34, 90, 66, 90)],
  J: [J(P(64, 10, 64, 66), A(46, 66, 18, 24, 0, 180))],
  K: [P(30, 10, 30, 90), P(72, 10, 30, 56), P(44, 44, 74, 90)],
  L: [P(32, 10, 32, 90, 72, 90)],
  M: [P(22, 10, 22, 90), P(22, 10, 50, 64, 78, 10), P(78, 10, 78, 90)],
  N: [P(26, 10, 26, 90), P(26, 10, 74, 90), P(74, 90, 74, 10)],
  O: [A(50, 50, 30, 40, -90, -450)],
  P: bowl,
  Q: [A(50, 50, 30, 40, -90, -450), P(56, 68, 80, 94)],
  R: [...bowl, P(48, 50, 74, 90)],
  S: [J(A(50, 30, 22, 20, -20, -270), A(50, 70, 24, 20, -90, 160))],
  T: [P(20, 10, 80, 10), P(50, 10, 50, 90)],
  U: [J(P(28, 10, 28, 60), A(50, 60, 22, 30, 180, 0), P(72, 60, 72, 10))],
  V: [P(22, 10, 50, 90, 78, 10)],
  W: [P(14, 10, 32, 90, 50, 36, 68, 90, 86, 10)],
  X: [P(26, 10, 74, 90), P(74, 10, 26, 90)],
  Y: [P(26, 10, 50, 50), P(74, 10, 50, 50), P(50, 50, 50, 90)],
  Z: [P(26, 10, 74, 10, 26, 90, 74, 90)],
  1: [P(36, 26, 52, 10, 52, 90)],
  2: [J(A(50, 32, 22, 22, -160, 30), P(69, 43, 28, 90, 74, 90))],
  3: [J(A(48, 30, 22, 20, -150, 90), A(48, 70, 24, 20, -90, 150))],
  4: [P(58, 10, 24, 64, 78, 64), P(60, 36, 60, 90)],
  5: [J(P(34, 10, 33, 46), A(50, 66, 24, 22, -125, 150)), P(34, 10, 70, 10)],
  6: [J(A(66, 58, 38, 48, -110, -180), A(50, 68, 22, 22, 180, -180))],
  7: [P(26, 10, 74, 10, 42, 90)],
  8: [J(A(50, 30, 19, 20, -90, -270), A(50, 70, 22, 20, -90, 270), A(50, 30, 19, 20, 90, -90))],
  9: [J(A(50, 32, 22, 22, 0, -360), P(72, 32, 70, 90))],
  0: [A(50, 50, 26, 40, -90, -450)],
};
// Pre-writing strokes for the Writing class.
const wave = () => { const r = []; for (let i = 0; i <= 40; i++) { const x = 8 + i * 2.1; r.push([x, 50 - 16 * Math.sin((i / 40) * Math.PI * 4)]); } return r; };
Object.assign(GLYPHS, {
  'st-down': [P(50, 12, 50, 88)],
  'st-across': [P(12, 50, 88, 50)],
  'st-slant': [P(26, 12, 74, 88)],
  'st-slant2': [P(74, 12, 26, 88)],
  'st-cross': [P(50, 14, 50, 86), P(14, 50, 86, 50)],
  'st-zigzag': [P(10, 70, 30, 30, 50, 70, 70, 30, 90, 70)],
  'st-wave': [wave()],
  'st-circle': [A(50, 50, 34, 34, -90, -450)],
  'st-curve': [A(58, 50, 34, 38, -50, -310)],
});
const sx = (s, f) => s.map((st) => st.map(([x, y]) => [f(x), y]));
GLYPHS['10'] = [...sx(GLYPHS[1], (x) => (x - 50) * 0.6 + 30), ...sx(GLYPHS[0], (x) => (x - 50) * 0.7 + 68)];

const resample = (pl, st = 1.2) => { const o = [pl[0].slice()]; let [px, py] = pl[0]; for (let i = 1; i < pl.length; i++) { const [x, y] = pl[i]; let d = Math.hypot(x - px, y - py); while (d >= st) { const t = st / d; px += (x - px) * t; py += (y - py) * t; o.push([px, py]); d = Math.hypot(x - px, y - py); } } o.push(pl[pl.length - 1]); return o; };
const D = (p) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
const COLS = ['#FF6B5B', '#FF922B', '#20C997', '#4263EB', '#9775FA'];

// Mount a tracer into an <svg viewBox="-4 -4 108 108">. Returns {destroy}.
export function mountTracer(svg, key, { tolerance = 16, onDone } = {}) {
  const T = { strokes: GLYPHS[key].map((s) => resample(s)), si: 0, idx: 0, on: 0, off: 0, down: false };
  function draw() {
    let h = ''; const ss = T.strokes;
    ss.forEach((s) => (h += `<path d="${D(s)}" class="g-out"/>`));
    ss.forEach((s) => (h += `<path d="${D(s)}" class="g-in"/>`));
    ss.forEach((s, i) => { if (i < T.si) h += `<path d="${D(s)}" class="g-done" stroke="${COLS[i % 5]}"/>`; });
    if (T.si < ss.length) {
      const s = ss[T.si], p = s[T.idx];
      h += `<path class="g-done cur" stroke="${COLS[T.si % 5]}" d="${T.idx ? D(s.slice(0, T.idx + 1)) : ''}"/>`;
      if (T.idx === 0) h += `<circle r="4.2" class="ghost"><animateMotion dur="${Math.max(1.3, s.length / 45).toFixed(1)}s" repeatCount="indefinite" path="${D(s)}"/></circle>`;
      h += `<circle class="tgt" cx="${p[0]}" cy="${p[1]}" r="6.5"/>`;
    }
    const placed = [];
    ss.forEach((s, i) => {
      const [x, y] = s[0], q = s[Math.min(5, s.length - 1)]; let dx = x - q[0], dy = y - q[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      let bx = x + dx * 10, by = y + dy * 10;
      for (let k = 0; k < 4 && placed.some(([a, b]) => Math.hypot(a - bx, b - by) < 11); k++) { const sg = k % 2 ? -1 : 1, m = 11 * (1 + (k >> 1)); bx = x + dx * 10 - dy * m * sg; by = y + dy * 10 + dx * m * sg; }
      placed.push([bx, by]); if (i < T.si) return;
      h += `<g class="nb${i === T.si ? ' on' : ''}"><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5"/><text x="${bx.toFixed(1)}" y="${(by + 2.3).toFixed(1)}">${i + 1}</text></g>`;
    });
    svg.innerHTML = h;
  }
  const toSvg = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  function step(p) {
    const s = T.strokes[T.si]; let best = -1;
    for (let j = T.idx; j < Math.min(s.length, T.idx + 14); j++) if (Math.hypot(p.x - s[j][0], p.y - s[j][1]) < tolerance) best = j;
    if (best >= 0) {
      T.on++; T.idx = best;
      svg.querySelector('.cur').setAttribute('d', D(s.slice(0, T.idx + 1)));
      const t = svg.querySelector('.tgt'); t.setAttribute('cx', s[T.idx][0]); t.setAttribute('cy', s[T.idx][1]);
      if (T.idx >= s.length - 2) {
        T.si++; T.idx = 0; sfx.blip(T.si); draw();
        if (T.si >= T.strokes.length) { T.down = false; const r = T.off / Math.max(1, T.on + T.off); onDone && onDone(r < 0.15 ? 3 : r < 0.35 ? 2 : 1); }
      }
    } else if (T.idx > 0) { let m = 1e9; for (const q of s) m = Math.min(m, Math.hypot(p.x - q[0], p.y - q[1])); if (m > tolerance * 1.5) T.off++; }
  }
  const move = (e) => { const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const ev of evs.length ? evs : [e]) { if (!T.down || T.si >= T.strokes.length) return; step(toSvg(ev)); } };
  const down = (e) => { if (T.si >= T.strokes.length) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (_) { /* */ } T.down = true; const g = svg.querySelector('.ghost'); if (g) g.remove(); stopVoice(); move(e); };
  const mv = (e) => { if (T.down) move(e); };
  const up = () => { T.down = false; };
  svg.addEventListener('pointerdown', down); svg.addEventListener('pointermove', mv); svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  draw();
  return { destroy() { svg.removeEventListener('pointerdown', down); svg.removeEventListener('pointermove', mv); svg.removeEventListener('pointerup', up); svg.removeEventListener('pointercancel', up); } };
}

// A finished, coloured drawing of a glyph with a green start dot on each stroke (for "Look" slides).
export function glyphPreview(key, size = 220) {
  const ss = GLYPHS[key];
  return `<svg viewBox="-4 -4 108 108" width="${size}" height="${size}" aria-hidden="true">${ss.map((s, i) => `<path d="${D(s)}" fill="none" stroke="${COLS[i % 5]}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${ss.map((s, i) => `<circle cx="${s[0][0]}" cy="${s[0][1]}" r="6" fill="#2F9E44" stroke="#fff" stroke-width="2"/><text x="${s[0][0]}" y="${s[0][1] + 2.4}" text-anchor="middle" font-size="7" font-weight="700" fill="#fff" font-family="Fredoka, sans-serif">${i + 1}</text>`).join('')}</svg>`;
}
