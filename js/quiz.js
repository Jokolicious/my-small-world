// Runs a short set of questions (used by Play games and by the "Try" step of lessons).
// Each maker() returns { text, say(), html, tap(e)?, init(area)? }.
// Mark the right answer in html with data-ok so the Help button can show it.
import { promptBubble, ICON } from './ui.js';
import { sfx, cheer, sayPh, stopVoice } from './sound.js';
import { $ } from './util.js';

let Q = null;

export function runQuiz({ root, makers, onDone }) {
  Q = { root, makers, i: 0, mist: 0, busy: false, q: null, onDone };
  const area = $('.q-area', root);
  area.onclick = (e) => { if (Q && Q.q && Q.q.tap && !Q.busy) Q.q.tap(e); };
  root.addEventListener('click', onRootClick);
  next();
}
function onRootClick(e) {
  if (!Q) return;
  if (e.target.closest('[data-act="hear"]')) { stopVoice(); Q.q && Q.q.say(); }
  if (e.target.closest('[data-act="help"]')) hint();
}
export function stopQuiz() { if (Q) { Q.root.removeEventListener('click', onRootClick); Q = null; } }

function dots() {
  const d = $('.q-dots', Q.root); if (!d) return;
  d.innerHTML = Q.makers.map((_, i) => `<i class="${i < Q.i ? 'on' : ''}"></i>`).join('') + `<span class="dots-star">${ICON.star}</span>`;
}
function next() {
  if (!Q) return;
  if (Q.i >= Q.makers.length) { const st = Q.mist === 0 ? 3 : Q.mist <= 2 ? 2 : 1, done = Q.onDone; stopQuiz(); done(st); return; }
  dots();
  const q = Q.makers[Q.i](); Q.q = q; Q.busy = false;
  $('.q-prompt', Q.root).innerHTML = promptBubble(q.text);
  const area = $('.q-area', Q.root); area.innerHTML = q.html; if (q.init) q.init(area);
  q.say();
}
export function ok(el) {
  if (!Q || Q.busy) return;
  Q.busy = true; if (el) el.classList.add('good');
  sfx.blip(Q.i); stopVoice(); cheer(); Q.i++; dots();
  setTimeout(next, 1300);
}
export function bad(el) {
  if (!Q) return;
  Q.mist++; sfx.boop(); stopVoice();
  const fx = el && (el.querySelector('[data-fx]') || el);
  if (fx) { fx.classList.remove('wig'); void fx.offsetWidth; fx.classList.add('wig'); }
  sayPh('again');
}
export function setMistakes(n) { if (Q) Q.mist = n; }
function hint() {
  if (!Q) return;
  const el = $('.q-area [data-ok]:not(.done):not(.popped)', Q.root);
  const fx = el && (el.querySelector('[data-fx]') || el);
  if (fx) { fx.classList.remove('hinted'); void fx.offsetWidth; fx.classList.add('hinted'); }
  Q.q && Q.q.say();
}
// Tap helper for "pick the right one" questions.
export function tapPick(e, sel, after) {
  const b = e.target.closest(sel); if (!b) return;
  if (b.hasAttribute('data-ok')) { after && after(b); ok(b); } else bad(b);
}
// Markup for the quiz frame inside a screen.
export const quizFrame = () => `<div class="q-prompt"></div><div class="q-area"></div><div class="q-foot"><button class="chip-btn" data-act="help">${ICON.bulb}Help me</button></div>`;
