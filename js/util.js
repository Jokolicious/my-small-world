// Small shared helpers.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const rnd = (a) => a[(Math.random() * a.length) | 0];
export const ri = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
export const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pickN = (a, n, ex = []) => shuf(a.filter((x) => !ex.includes(x))).slice(0, n);
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
export const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
