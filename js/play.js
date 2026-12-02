// PLAY section: island map, Letters & Numbers worlds, their 8 activities each, and tracing.
import { register, go, back, onLeave } from './nav.js';
import { S, save, recordAct, actPlays } from './store.js';
import { LETTERS, NUMBERS, NUMWORDS, COUNTERS } from './content.js';
import { topBar, starPill, stars, showReward, ICON, promptBubble } from './ui.js';
import { buddySVG } from './buddies.js';
import { say, sayPh, sfx, tone, stopVoice, VO } from './sound.js';
import { runQuiz, stopQuiz, ok, bad, tapPick, setMistakes, quizFrame } from './quiz.js';
import { mountTracer } from './trace.js';
import { finish } from './progress.js';
import { $, esc, rnd, ri, shuf, pickN, range } from './util.js';
import { ACTS2 } from './play2.js';

export const WORLDS = [
  { id: 'abc', name: 'Letters', big: 'ABC', color: '#51CF66', dark: '#2F9E44', ready: true },
  { id: 'num', name: 'Numbers', big: '123', color: '#339AF0', dark: '#1971C2', ready: true },
  { id: 'shapes', name: 'Shapes & Colours', icon: '🔷', color: '#FF922B', dark: '#E8590C', ready: true },
  { id: 'patterns', name: 'Patterns', icon: '🔁', color: '#9775FA', dark: '#6741D9', ready: true },
  { id: 'feelings', name: 'Feelings', icon: '😊', color: '#FF6B5B', dark: '#E03131', ready: true },
  { id: 'myday', name: 'My Day', icon: '☀️', color: '#20C997', dark: '#0CA678', ready: true },
  { id: 'animals', name: 'Animals', icon: '🐾', color: '#C77B32', dark: '#9C5C22', ready: true },
  { id: 'music', name: 'Music & Art', icon: '🎵', color: '#E64980', dark: '#C2255C', ready: true },
  { id: 'robot', name: 'Robot Coding', icon: '🤖', color: '#868E96' },
];
const ITEMS = { abc: LETTERS, num: NUMBERS };
const lvl = (w, a) => actPlays(w, a) >= 2;
const maxN = (w, a) => (lvl(w, a) ? 10 : 5);
const chip = (g, cls = '') => `<span class="chip-g ${cls}">${esc(g)}</span>`;

/* ---------- island map ---------- */
register('playMap', (root) => {
  const rowH = 150, n = WORLDS.length, H = n * rowH + 40;
  const xs = WORLDS.map((_, i) => (i % 2 ? 70 : 30));
  let d = `M${xs[0]} 75`;
  for (let i = 1; i < n; i++) { const y0 = (i - 1) * rowH + 75, y1 = i * rowH + 75; d += ` C${xs[i - 1]} ${y0 + 75}, ${xs[i]} ${y1 - 75}, ${xs[i]} ${y1}`; }
  const prog = (w) => { const its = ITEMS[w.id] || [], acts = ACTS[w.id] ? Object.keys(ACTS[w.id]).filter((a) => a !== 'trace') : []; const tot = its.length + acts.length; if (!tot) return 0; return (its.filter((x) => S.trace[w.id + ':' + x.g]).length + acts.filter((a) => (S.acts[w.id + '.' + a] || {}).best).length) / tot; };
  root.innerHTML = `<div class="screen play-bg">${topBar({ title: 'Play', right: starPill(), dark: true })}
    <div class="map" style="height:${H}px">
      <svg class="map-path" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" vector-effect="non-scaling-stroke"/></svg>
      ${WORLDS.map((w, i) => { const p = prog(w); return `<button class="island${w.ready ? '' : ' locked'}" style="left:${xs[i]}%;top:${i * rowH + 18}px;--c:${w.color};--d:${w.dark || w.color};--p:${Math.round(p * 100)}%" data-w="${w.id}" ${w.ready ? '' : 'aria-disabled="true"'}>
        <span class="isle-ring"><span class="isle">${w.big ? `<b>${w.big}</b>` : `<span class="isle-ic">${w.icon}</span>`}</span>${w.ready ? '' : `<span class="isle-lock">${ICON.lock}</span>`}</span>
        <span class="isle-name">${esc(w.name)}${w.ready ? '' : '<small>Coming soon</small>'}</span></button>`; }).join('')}
    </div></div>`;
  root.querySelector('.map').onclick = (e) => { const b = e.target.closest('[data-w]'); if (!b) return; const w = WORLDS.find((x) => x.id === b.dataset.w); if (!w.ready) { sfx.boop(); say(`${w.name} is coming soon!`); return; } sfx.tap(); say(w.name); go('world', { w: w.id }); };
});

/* ---------- a world's activities ---------- */
register('world', (root, { w }) => {
  const W = WORLDS.find((x) => x.id === w);
  root.innerHTML = `<div class="screen world-${w}">${topBar({ title: W.name, right: starPill() })}
    <div class="tiles">${Object.entries(ACTS[w]).map(([a, m]) => { const r = S.acts[w + '.' + a] || {}; return `<button class="tile-act" data-a="${a}"><span class="ta-ic">${m.ic}</span><b>${esc(m.n)}</b>${stars(r.best || 0)}</button>`; }).join('')}</div></div>`;
  root.querySelector('.tiles').onclick = (e) => { const b = e.target.closest('[data-a]'); if (!b) return; sfx.tap(); if (b.dataset.a === 'trace') go('tracePick', { w }); else if (ACTS[w][b.dataset.a].free) go('free', { w, a: b.dataset.a, name: W.name }); else go('game', { w, a: b.dataset.a }); };
});

/* ---------- tracing ---------- */
register('tracePick', (root, { w }) => {
  root.innerHTML = `<div class="screen world-${w}">${topBar({ title: w === 'abc' ? 'Trace a letter' : 'Trace a number' })}
    <div class="pick-grid">${ITEMS[w].map((it, i) => `<button class="pick" data-i="${i}"><b>${it.g}</b><span>${it.e}</span>${stars(S.trace[w + ':' + it.g] || 0)}</button>`).join('')}</div></div>`;
  root.querySelector('.pick-grid').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) go('trace', { w, i: +b.dataset.i }); };
  sayPh('trace');
});

register('trace', (root, { w, i }) => {
  const it = ITEMS[w][i];
  const word = w === 'num' ? `${it.g} <em>${it.w}</em>` : esc(it.w).replace(new RegExp(it.g, 'i'), (m) => `<em>${m}</em>`);
  const pic = w === 'num' ? `<div class="count-pic">${Array(it.n).fill(`<span>${it.e}</span>`).join('')}</div>` : `<span class="big-emoji">${it.e}</span>`;
  root.innerHTML = `<div class="screen world-${w}">${topBar({ title: w === 'abc' ? `Letter ${it.g}` : `Number ${it.g}`, right: `<button class="round" data-act="hear" aria-label="Hear it">${ICON.speaker}</button>` })}
    <div class="trace-wrap"><button class="trace-card" data-act="hear">${pic}<span class="trace-word">${word}</span></button>
    <div class="board"><svg viewBox="-4 -4 108 108" aria-label="Tracing board"></svg></div></div></div>`;
  const tr = mountTracer(root.querySelector('.board svg'), it.g, {
    tolerance: S.set.tol === 'easy' ? 16 : 11,
    onDone: (st) => {
      const key = w + ':' + it.g, first = !S.trace[key];
      S.trace[key] = Math.max(S.trace[key] || 0, st); save(); recordAct(w, 'trace', st);
      const res = finish({ type: 'trace', label: `Traced ${it.g}`, icon: '✏️', s: st }, st + (first ? 2 : 0));
      setTimeout(() => showReward({ art: `<span class="reward-emoji">${it.e}</span>`, stars: st, ...res, buttons: [
        { icon: 'home', label: 'Pick another', fn: () => back() },
        { icon: 'again', label: 'Again', fn: () => go('trace', { w, i }, { replace: true }) },
        ...(i + 1 < ITEMS[w].length ? [{ icon: 'next', label: 'Next', primary: true, fn: () => go('trace', { w, i: i + 1 }, { replace: true }) }] : []),
      ] }), 400);
    },
  });
  onLeave(() => tr.destroy());
  root.querySelector('.screen').addEventListener('click', (e) => { if (e.target.closest('[data-act="hear"]')) say(it.say, it.k); });
  say([[it.say, it.k], ['Let\'s trace it!', 'trace']]);
});

/* ---------- game screen ---------- */
register('game', (root, { w, a }) => {
  const m = ACTS[w][a];
  root.innerHTML = `<div class="screen game world-${w}"><header class="bar"><button class="round" data-act="back" aria-label="Back">${ICON.close}</button><div class="q-dots"></div></header>${quizFrame()}</div>`;
  onLeave(stopQuiz);
  const n = m.rounds || 5;
  runQuiz({
    root: root.querySelector('.game'), makers: Array.from({ length: n }, () => () => m.make(w, a)),
    onDone: (st) => {
      recordAct(w, a, st);
      const res = finish({ type: 'game', label: `${WORLDS.find((x) => x.id === w).name} · ${m.n}`, icon: m.ic, s: st }, st);
      showReward({ art: `<span class="reward-emoji">${m.ic}</span>`, stars: st, ...res, buttons: [
        { icon: 'home', label: 'Back to games', fn: () => back() },
        { icon: 'again', label: 'Play again', primary: true, fn: () => go('game', { w, a }, { replace: true }) },
      ] });
    },
  });
});

/* ---------- activity makers ---------- */
const bubbles = (opts, right, cls = 'bub') => `<div class="bubs">${opts.map((v, i) => `<button class="${cls} c${i % 4}" ${String(v) === String(right) ? 'data-ok' : ''}>${esc(v)}</button>`).join('')}</div>`;
const nameOf = (it) => [[it.g, VO[it.k] ? it.k : null]];
// "Find it" alternates between two little scenes so it never feels the same twice.
let sceneFlip = Math.random() < 0.5;
function findScene(opts, right) {
  sceneFlip = !sceneFlip;
  if (sceneFlip) {
    const fish = ['🐠', '🐟', '🐡', '🐠'];
    return {
      html: `<div class="sea" aria-label="Sea">${opts.map((v, i) => { const t = 9 + i * 1.6 + Math.random(); return `<div class="lane" style="top:${8 + i * (84 / opts.length)}%;height:${84 / opts.length}%"><button class="swimmer${i % 2 ? ' rev' : ''}" ${String(v) === String(right) ? 'data-ok' : ''} style="--t:${t.toFixed(1)}s;--d:-${(Math.random() * t).toFixed(1)}s" aria-label="${esc(v)}"><span class="sw-fish">${fish[i % 4]}</span><span class="sw-tag" data-fx>${esc(v)}</span></button></div>`; }).join('')}<span class="bubble-deco b1"></span><span class="bubble-deco b2"></span><span class="bubble-deco b3"></span></div>`,
      tap: (e) => tapPick(e, '.swimmer', (b) => { b.classList.add('caught'); sfx.pop(); }),
    };
  }
  return {
    html: `<div class="nest">${opts.map((v) => `<button class="egg" ${String(v) === String(right) ? 'data-ok' : ''} aria-label="${esc(v)}"><span class="egg-shell" data-fx><span class="egg-txt">${esc(v)}</span></span><span class="egg-baby">🐣</span></button>`).join('')}</div>`,
    tap: (e) => tapPick(e, '.egg', (b) => { b.classList.add('hatched'); sfx.pop(); }),
  };
}
function memory(pairs, face) {
  const cards = shuf(pairs.flatMap((p, i) => [{ id: i, f: face(p, 0) }, { id: i, f: face(p, 1) }]));
  let open = [], got = 0, mism = 0, lock = false;
  return {
    text: 'Find the pairs!', say: () => sayPh('memory'),
    html: `<div class="mgrid">${cards.map((c, i) => `<button class="mem" data-i="${i}" aria-label="Card ${i + 1}">${c.f}</button>`).join('')}</div>`,
    tap(e) {
      const b = e.target.closest('.mem'); if (!b || lock || b.classList.contains('up') || b.classList.contains('ok')) return;
      b.classList.add('up'); tone(600, 0, 0.06); open.push(b);
      if (open.length === 2) {
        const [x, y] = open; open = [];
        if (cards[x.dataset.i].id === cards[y.dataset.i].id) { x.classList.add('ok'); y.classList.add('ok'); got++; sfx.blip(got); if (got === pairs.length) { setMistakes(Math.max(0, Math.ceil((mism - pairs.length) / 2))); ok(); } }
        else { mism++; lock = true; setTimeout(() => { x.classList.remove('up'); y.classList.remove('up'); lock = false; }, 900); }
      }
    },
  };
}
function dragFeed(area, want) {
  area.querySelectorAll('.cookie').forEach((c) => {
    c.addEventListener('pointerdown', (e) => {
      e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (_) { /* */ }
      const x0 = e.clientX, y0 = e.clientY; let moved = false; c.classList.add('drag');
      const mv = (ev) => { const dx = ev.clientX - x0, dy = ev.clientY - y0; if (Math.hypot(dx, dy) > 10) moved = true; c.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`; };
      const up = (ev) => {
        c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); c.classList.remove('drag');
        const eat = area.querySelector('.eater'), r = eat.getBoundingClientRect();
        const over = ev.clientX > r.left - 24 && ev.clientX < r.right + 24 && ev.clientY > r.top - 24 && ev.clientY < r.bottom + 24;
        if (ev.type !== 'pointercancel' && (over || !moved)) {
          if (c.dataset.v === want) { const cr = c.getBoundingClientRect(); c.style.transition = 'transform .35s, opacity .35s'; c.style.transform = `translate(${r.left + r.width / 2 - cr.left - cr.width / 2}px,${r.top + r.height * 0.4 - cr.top - cr.height / 2}px) scale(.3)`; c.style.opacity = '0'; eat.classList.add('chomp'); sfx.chomp(); ok(); }
          else { c.style.transform = ''; bad(c); }
        } else c.style.transform = '';
      };
      c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    });
  });
}

const ACTS = {
  abc: {
    trace: { n: 'Trace', ic: '✏️' },
    find: { n: 'Find it', ic: '🔍', make(w, a) { const t = rnd(LETTERS), o = shuf([t, ...pickN(LETTERS, lvl(w, a) ? 3 : 2, [t])]); const sc = findScene(o.map((x) => x.g), t.g); return { text: `Find ${chip(t.g)}`, say: () => say([[PH_FIND, 'find'], ...nameOf(t)]), html: sc.html, tap: sc.tap }; } },
    sounds: { n: 'First sound', ic: '👂', make() { const pool = LETTERS.filter((x) => x.g !== 'X'), t = rnd(pool), o = shuf([t, ...pickN(pool, 2, [t])]); return { text: `What starts with ${chip(t.g)}?`, say: () => say(`What starts with ${t.g}?`), html: `<div class="pics">${o.map((x) => `<button class="picb" ${x === t ? 'data-ok' : ''} aria-label="${esc(x.w)}">${x.e}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb', () => say(t.w)) }; } },
    match: { n: 'Big & little', ic: '🔤', make() { const t = rnd(LETTERS), o = shuf([t, ...pickN(LETTERS, 2, [t])]); return { text: `Find little ${chip(t.g.toLowerCase())}`, say: () => say([['Find the little letter!', 'little'], [t.g, null]]), html: `<div class="pair"><span class="pair-card">${t.g}</span><span class="pair-arrow">${ICON.next}</span><span class="pair-slot">?</span></div>` + bubbles(o.map((x) => x.g.toLowerCase()), t.g.toLowerCase()), tap: (e) => tapPick(e, '.bub', () => { const s = $('.pair-slot'); s.textContent = t.g.toLowerCase(); s.classList.add('filled'); }) }; } },
    pop: { n: 'Balloon pop', ic: '🎈', rounds: 3, make() { const t = rnd(LETTERS), others = pickN(LETTERS, 3, [t]), arr = shuf([...Array(3).fill(t.g), ...range(1, 5).map(() => rnd(others).g)]); let left = 3; return { text: `Pop every ${chip(t.g)}`, say: () => say([['Pop the balloons!', 'pop'], [t.g, null]]), html: `<div class="balloons">${arr.map((v, i) => `<button class="bal c${i % 4}" ${v === t.g ? 'data-ok' : ''} style="--d:${(-i * 0.37).toFixed(2)}s">${v}</button>`).join('')}</div>`, tap(e) { const b = e.target.closest('.bal'); if (!b) return; if (b.hasAttribute('data-ok')) { b.classList.add('popped'); sfx.pop(); if (--left === 0) ok(); } else bad(b); } }; } },
    missing: { n: "What's missing?", ic: '🧩', make() { const s = ri(0, 22), seq = LETTERS.slice(s, s + 4), m = ri(1, 3), t = seq[m], o = shuf([t, ...pickN(LETTERS, 2, [t])]); return { text: "What's missing?", say: () => sayPh('missing'), html: `<div class="seq">${seq.map((x, i) => `<span class="sq${i === m ? ' q' : ''}">${i === m ? '?' : x.g}</span>`).join('')}</div>` + bubbles(o.map((x) => x.g), t.g), tap: (e) => tapPick(e, '.bub', () => { const h = $('.sq.q'); h.textContent = t.g; h.classList.remove('q'); }) }; } },
    feed: { n: 'Feed me', ic: '🍪', make() { const t = rnd(LETTERS), o = shuf([t, ...pickN(LETTERS, 2, [t])]); return { text: `Feed me the ${chip(t.g)}`, say: () => say([['I\'m hungry! Feed me!', 'feed'], [t.g, null]]), html: `<div class="feed"><div class="cookies">${o.map((x) => `<button class="cookie" data-v="${x.g}" ${x === t ? 'data-ok' : ''}>${x.g}</button>`).join('')}</div><div class="eater">${buddySVG(S.buddy, S.outfit, { label: false })}<span class="want">${t.g}</span></div></div>`, init: (area) => dragFeed(area, t.g) }; } },
    memory: { n: 'Memory', ic: '🃏', rounds: 1, make(w, a) { return memory(pickN(LETTERS, lvl(w, a) ? 6 : 4), (p, s) => (s ? p.e : p.g)); } },
  },
  num: {
    trace: { n: 'Trace', ic: '✏️' },
    count: { n: 'Count', ic: '🖐️', make(w, a) {
      const n = ri(1, maxN(w, a)), e = rnd(COUNTERS); let c = 0;
      return { text: `Count the ${e}`, say: () => (c >= n ? sayPh('which') : sayPh('count')),
        html: `<div class="things">${Array(n).fill(`<button class="thing">${e}</button>`).join('')}</div><div class="choices" hidden></div>`,
        tap(ev) {
          const th = ev.target.closest('.thing');
          if (th && !th.classList.contains('done')) {
            c++; th.classList.add('done'); th.dataset.n = c; tone(500 + c * 40, 0, 0.1); say(String(c));
            if (c >= n) { const others = pickN(range(1, 10).filter((x) => Math.abs(x - n) <= 3), 2, [n]); const ch = $('.choices'); ch.innerHTML = shuf([n, ...others]).map((x) => `<button class="choice" ${x === n ? 'data-ok' : ''}>${x}</button>`).join(''); setTimeout(() => { ch.hidden = false; $('.prompt-text').innerHTML = 'How many?'; sayPh('which'); }, 800); }
            return;
          }
          if (ev.target.closest('.choice')) tapPick(ev, '.choice');
        } };
    } },
    find: { n: 'Find it', ic: '🔍', make(w, a) { const mx = maxN(w, a), t = ri(1, mx), o = shuf([t, ...pickN(range(1, mx), 2, [t])]); const sc = findScene(o, t); return { text: `Find ${chip(t)}`, say: () => say([[PH_FIND, 'find'], [String(t), null]]), html: sc.html, tap: sc.tap }; } },
    bowl: { n: 'Fish bowl', ic: '🐠', rounds: 4, make(w, a) {
      const t = ri(1, Math.min(maxN(w, a), 7)), tot = t + 3;
      return { text: `Put ${chip(t)} fish in the bowl`, say: () => say(`Put ${NUMWORDS[t]} fish in the bowl!`),
        html: `<div class="bowlwrap"><div class="pile">${'<button class="fish" aria-label="Fish">🐠</button>'.repeat(tot)}</div><div class="bowl"><span class="bcount">0</span></div><button class="btn-go done-btn">${ICON.check}Done</button></div>`,
        tap(e) {
          const f = e.target.closest('.fish'), bowl = $('.bowl');
          if (f) { (f.parentElement === bowl ? $('.pile') : bowl).appendChild(f); const n = bowl.querySelectorAll('.fish').length; $('.bcount').textContent = n; tone(400 + n * 50, 0, 0.08); say(String(n)); return; }
          if (e.target.closest('.done-btn')) { const n = bowl.querySelectorAll('.fish').length; if (n === t) ok(bowl); else bad($('.done-btn')); }
        } };
    } },
    more: { n: 'Which is more?', ic: '⚖️', make(w, a) { const mx = maxN(w, a); let x = ri(1, mx), y = ri(1, mx); while (Math.abs(x - y) < (lvl(w, a) ? 1 : 2)) { x = ri(1, mx); y = ri(1, mx); } const [e1, e2] = pickN(COUNTERS, 2); return { text: 'Which has more?', say: () => sayPh('more'), html: `<div class="groups"><button class="grp" ${x > y ? 'data-ok' : ''}>${e1.repeat(x)}</button><button class="grp" ${y > x ? 'data-ok' : ''}>${e2.repeat(y)}</button></div>`, tap: (e) => tapPick(e, '.grp') }; } },
    next: { n: 'What comes next?', ic: '➡️', make(w, a) { const mx = maxN(w, a), s = ri(1, mx - 3), seq = [s, s + 1, s + 2, s + 3], m = lvl(w, a) ? ri(1, 3) : 3, t = seq[m], o = shuf([t, ...pickN(range(1, 10), 2, [t])]); return { text: m === 3 ? 'What comes next?' : "What's missing?", say: () => sayPh(m === 3 ? 'next' : 'missing'), html: `<div class="seq">${seq.map((x, i) => `<span class="sq${i === m ? ' q' : ''}">${i === m ? '?' : x}</span>`).join('')}</div>` + bubbles(o, t), tap: (e) => tapPick(e, '.bub', () => { const h = $('.sq.q'); h.textContent = t; h.classList.remove('q'); }) }; } },
    order: { n: 'Bubble order', ic: '🫧', rounds: 3, make(w, a) {
      const k = lvl(w, a) ? 7 : 4, cells = shuf(range(0, 11)).slice(0, k); let nx = 1;
      return { text: `Pop ${chip(1)} to ${chip(k)}`, say: () => sayPh('order'),
        html: `<div class="ofield">${cells.map((c, i) => `<button class="obub c${i % 4}" ${i === 0 ? 'data-ok' : ''} data-v="${i + 1}" style="left:${(c % 4) * 23 + 15 + ri(-3, 3)}%;top:${Math.floor(c / 4) * 31 + 18 + ri(-3, 3)}%;animation-delay:${(-i * 0.4).toFixed(1)}s">${i + 1}</button>`).join('')}</div>`,
        tap(e) {
          const b = e.target.closest('.obub'); if (!b) return;
          if (+b.dataset.v === nx) { b.classList.add('popped'); b.removeAttribute('data-ok'); sfx.pop(); say(String(nx)); nx++; const nb = $(`.obub[data-v="${nx}"]`); if (nb) nb.setAttribute('data-ok', ''); if (nx > k) ok(); }
          else bad(b);
        } };
    } },
    memory: { n: 'Memory', ic: '🃏', rounds: 1, make(w, a) { return memory(pickN(range(1, 6), lvl(w, a) ? 6 : 4), (p, s) => (s ? `<span class="dd">${'🐟'.repeat(p)}</span>` : String(p))); } },
  },
};
const PH_FIND = 'Can you find it?';
Object.assign(ACTS, ACTS2);
export { ACTS };
