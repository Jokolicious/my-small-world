// A tiny screen router that also works with Android's back button.
import { stopVoice } from './sound.js';

const screens = {};
let stack = [];
let leave = null;
const app = () => document.getElementById('app');

export const register = (name, fn) => { screens[name] = fn; };
export const onLeave = (fn) => { leave = fn; };
export const current = () => stack[stack.length - 1] || {};

function render(keep) {
  if (leave && !keep) { try { leave(); } catch (e) { /* */ } }
  leave = null;
  if (!keep) stopVoice();
  const { name, params } = current();
  const root = app();
  const old = keep && root.querySelector('.screen'), y = old ? old.scrollTop : 0;
  root.innerHTML = '';
  root.className = 'scr-' + name;
  screens[name](root, params || {});
  const now = root.querySelector('.screen'); if (now && y) now.scrollTop = y;
}

export function go(name, params = {}, opts = {}) {
  if (opts.replace && stack.length) stack[stack.length - 1] = { name, params };
  else { stack.push({ name, params }); history.pushState({ n: stack.length }, ''); }
  render();
}
// Go back one screen (also what the phone's back button does).
export function back() { if (stack.length > 1) history.back(); }
export function home() { const i = stack.findIndex((s) => s.name === 'home'); if (i >= 0) { const steps = stack.length - 1 - i; if (steps > 0) history.go(-steps); else render(); } else go('home', {}, { replace: true }); }
// Re-draw the current screen in place (keeps recordings and timers running).
export function refresh() { render(true); }

export function start(name) {
  stack = [{ name, params: {} }];
  history.replaceState({ n: 1 }, '');
  window.addEventListener('popstate', () => {
    const want = (history.state && history.state.n) || 1;
    if (want < stack.length) { stack = stack.slice(0, want); render(); }
  });
  render();
}
