// MY BOOK: a real-feeling book with chapters, tabs, swipe and a page-turn animation.
import { register } from './nav.js';
import { S } from './store.js';
import { LETTERS, NUMBERS, CLASS_LIST } from './content.js';
import { CLASSES, classProgress } from './classes.js';
import { ACTS, WORLDS } from './play.js';
import { TROPHIES } from './progress.js';
import { topBar, stars, bigBuddy, ICON } from './ui.js';
import { sfx, say } from './sound.js';
import { esc } from './util.js';

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function pages() {
  const name = S.prof.name ? `${esc(S.prof.name)}'s` : 'My';
  const P = [];
  P.push({ ch: 'cover', html: `<div class="cover"><span class="cover-small">My Small World</span><span class="cover-title">${name}<br>Book</span>${bigBuddy(170)}<span class="cover-chip">${plural(Object.keys(S.lessons).length, 'lesson')} · ${plural(Object.keys(S.trace).length, 'sticker')}</span></div>` });
  CLASS_LIST.map((c) => c.id).forEach((cid, k) => {
    const M = CLASS_LIST.find((c) => c.id === cid), [d, t] = classProgress(cid);
    const nodes = CLASSES[cid].units.flatMap((u) => u.lessons).map((l) => { const r = S.lessons[l.id]; return `<span class="stamp${r ? ' on' : ''}" style="--c:${M.bar}"${l.ar ? ' lang="ar"' : ''}>${l.ar ? l.short : esc(l.short)}</span>`; }).join('');
    P.push({ ch: 'class', html: `<div class="pg"><small class="pg-ch">Chapter ${k + 1} · Class</small><h2 style="color:${M.color}">${M.name}</h2><div class="pg-prog"><span class="mini-bar"><i style="width:${Math.round((d / t) * 100)}%;background:${M.bar}"></i></span><small>${d} of ${t}</small></div><div class="stamps${cid === 'mengaji' ? ' rtl' : ''}"${cid === 'mengaji' ? ' dir="rtl"' : ''}>${nodes}</div></div>` });
  });
  [['abc', LETTERS, '#FFC93C'], ['num', NUMBERS, '#7CC8FF']].forEach(([w, items, col]) => {
    const W = WORLDS.find((x) => x.id === w);
    const games = Object.entries(ACTS[w]).filter(([a]) => a !== 'trace').map(([a, m]) => { const r = S.acts[w + '.' + a] || {}; return `<span class="pg-game">${m.ic} ${esc(m.n)} ${r.best ? stars(r.best) : '<small>not yet</small>'}</span>`; }).join('');
    P.push({ ch: 'play', html: `<div class="pg"><small class="pg-ch">Chapter ${CLASS_LIST.length + (w === 'abc' ? 1 : 2)} · Play</small><h2 style="color:${W.dark}">${W.name}</h2><div class="stickers">${items.map((it) => S.trace[w + ':' + it.g] ? `<span class="stk on" style="--c:${col}">${it.e}<b>${it.g}</b></span>` : `<span class="stk"><b>${it.g}</b></span>`).join('')}</div><div class="pg-games">${games}</div></div>` });
  });
  const more = WORLDS.filter((W) => W.ready && !['abc', 'num'].includes(W.id));
  P.push({ ch: 'play', html: `<div class="pg"><small class="pg-ch">Chapter ${CLASS_LIST.length + 2} · Play</small><h2 style="color:#E8590C">More worlds</h2>${more.map((W) => `<div class="pg-world"><b>${W.icon} ${esc(W.name)}</b>${Object.entries(ACTS[W.id]).map(([a, m]) => { const r = S.acts[W.id + '.' + a] || {}; return `<span class="pg-game">${m.ic} ${esc(m.n)} ${r.best ? stars(r.best) : '<small>not yet</small>'}</span>`; }).join('')}</div>`).join('')}</div>` });
  P.push({ ch: 'trophy', html: `<div class="pg"><small class="pg-ch">Chapter ${CLASS_LIST.length + 3}</small><h2 style="color:#C92A2A">Trophies</h2><div class="trophies">${TROPHIES.map((t) => `<span class="trophy${S.trophies[t.id] ? ' on' : ''}"><span class="tr-ic">${t.icon}</span>${esc(t.name)}</span>`).join('')}</div></div>` });
  const days = {}; S.hist.slice(0, 60).forEach((h) => { const k = new Date(h.t).toDateString(); (days[k] = days[k] || []).push(h); });
  const keys = Object.keys(days); const today = new Date().toDateString(), yest = new Date(Date.now() - 864e5).toDateString();
  const dayName = (k) => (k === today ? 'Today' : k === yest ? 'Yesterday' : new Date(k).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' }));
  const chunks = []; let cur = [], lines = 0;
  keys.forEach((k) => { const rows = days[k]; if (lines + rows.length + 1 > 11 && cur.length) { chunks.push(cur); cur = []; lines = 0; } cur.push(k); lines += Math.min(rows.length, 10) + 1; });
  if (cur.length) chunks.push(cur);
  if (!chunks.length) chunks.push([]);
  chunks.slice(0, 4).forEach((ks, n) => P.push({ ch: 'diary', html: `<div class="pg"><small class="pg-ch">Chapter ${CLASS_LIST.length + 4}${n ? ' (continued)' : ''}</small><h2 style="color:#5F3DC4">Diary</h2>${ks.length ? ks.map((k) => `<div class="dday">${dayName(k)}</div>${days[k].slice(0, 10).map((h) => `<div class="drow"><span class="d-ic"${/[؀-ۿ]/.test(h.icon) ? ' lang="ar"' : ''}>${esc(h.icon || '⭐')}</span><span>${esc(h.label)}</span>${stars(h.s || 0)}</div>`).join('')}`).join('') : '<p class="empty">Nothing yet. Play a game or a lesson and it shows up here!</p>'}</div>` }));
  return P;
}
const TABS = [['cover', 'Cover', '#2E7D5B'], ['class', 'Class', '#4263EB'], ['play', 'Play', '#FF6B5B'], ['trophy', 'Cups', '#F59F00'], ['diary', 'Diary', '#7048E8']];

register('book', (root) => {
  const P = pages(); let at = 0, busy = false;
  root.innerHTML = `<div class="screen book-bg">${topBar({ title: 'My Book', dark: true })}
    <div class="book-wrap"><div class="book"><div class="page" id="pg"></div><button class="corner" data-turn="1" aria-label="Next page">${ICON.next}</button><button class="corner left" data-turn="-1" aria-label="Previous page">${ICON.back}</button></div>
    <div class="tabs-side">${TABS.map(([ch, l, c]) => `<button data-ch="${ch}" style="--c:${c}">${l}</button>`).join('')}</div></div>
    <p class="book-hint">Swipe or tap the corner to turn the page</p></div>`;
  const pg = root.querySelector('#pg'), book = root.querySelector('.book');
  const paint = () => { pg.innerHTML = P[at].html + (at ? `<span class="pg-num">page ${at} of ${P.length - 1}</span>` : ''); pg.classList.toggle('is-cover', at === 0); root.querySelectorAll('.tabs-side button').forEach((b) => b.classList.toggle('on', b.dataset.ch === P[at].ch)); root.querySelector('.corner.left').hidden = at === 0; };
  function turn(to) {
    if (busy || to === at || to < 0 || to >= P.length) return;
    busy = true; sfx.page();
    const fwd = to > at, sheet = document.createElement('div');
    sheet.className = 'page sheet ' + (fwd ? 'turn-fwd' : 'turn-back') + ((fwd ? at : to) === 0 ? ' is-cover' : '');
    if (fwd) { sheet.innerHTML = pg.innerHTML; at = to; paint(); } else { sheet.innerHTML = P[to].html; }
    book.appendChild(sheet);
    setTimeout(() => { if (!fwd) { at = to; paint(); } sheet.remove(); busy = false; }, 700);
  }
  root.querySelector('.book-wrap').onclick = (e) => { const t = e.target.closest('[data-turn]'); if (t) { turn(at + +t.dataset.turn); return; } const c = e.target.closest('[data-ch]'); if (c) turn(P.findIndex((p) => p.ch === c.dataset.ch)); };
  let sx = null;
  book.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  book.addEventListener('pointerup', (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) turn(at + (dx < 0 ? 1 : -1)); });
  paint();
  say(S.prof.name ? `${S.prof.name}'s book!` : 'My book!');
});
