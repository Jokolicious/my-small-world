// CLASS section: guided lessons in three steps (Look, Listen, Try).
import { register, go, back, onLeave } from './nav.js';
import { S, save } from './store.js';
import { READING, READING_UNITS, HIJAIYAH, MENGAJI_UNITS, SHAPES, SHAPE_SVG, COMPARE, NUMWORDS, COUNTERS, CLASS_LIST } from './content.js';
import { topBar, starPill, ICON, promptBubble, showReward, stars } from './ui.js';
import { say, sfx, stopVoice } from './sound.js';
import { runQuiz, stopQuiz, tapPick, quizFrame } from './quiz.js';
import { finish } from './progress.js';
import { $, esc, rnd, ri, shuf, pickN, range, sleep } from './util.js';

const chip = (g, cls = '') => `<span class="chip-g ${cls}">${g}</span>`;
const arChip = (g) => `<span class="chip-g ar" lang="ar">${g}</span>`;
const bubbles = (opts, right, cls = 'bub', fmt = (v) => esc(v)) => `<div class="bubs">${opts.map((v, i) => `<button class="${cls} c${i % 4}" ${v === right ? 'data-ok' : ''}>${fmt(v)}</button>`).join('')}</div>`;

/* ---------- lesson builders ---------- */
function readingLesson(r) {
  const G = r.g.toUpperCase(), others = READING.filter((x) => x.id !== r.id && !x.end);
  const startsQ = (word) => () => { const o = shuf([word, ...pickN(others, 2).map((x) => x.words[0])]); return { text: r.end ? `Which one ends with ${chip(r.g)}?` : `What starts with ${chip(r.g)}?`, say: () => say(r.end ? `Which one ends with ${r.g}?` : `What starts with ${r.g}?`), html: `<div class="pics">${o.map((x) => `<button class="picb" ${x === word ? 'data-ok' : ''} aria-label="${esc(x[0])}">${x[1]}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb', () => say(word[0])) }; };
  return {
    id: 'reading:' + r.id, title: `${G}${r.g}`, short: r.g,
    slides: [
      { step: 'look', text: `This is the letter ${chip(r.g)}`, say: [[`This is the letter ${G}.`, null], [`${G}, as in ${r.words[0][0]}.`, 'R:' + r.id]], html: `<div class="stage-big"><span class="big-glyph">${G}${r.g}</span></div>` },
      { step: 'listen', text: r.end ? `${chip(r.g)} is at the end of these words` : `These start with ${chip(r.g)}`, say: [[r.end ? `Listen. ${r.words.map((w) => w[0]).join(', ')}. They end with ${r.g}.` : `Listen. ${r.words.map((w) => w[0]).join(', ')}. They all start with ${r.g}.`, null]],
        html: `<div class="word-cards">${r.words.map(([w, e]) => `<button class="word-card" data-say="${esc(w)}"><span class="wc-pic">${e}</span><span class="wc-word">${r.end ? esc(w.slice(0, -1)) + `<em>${r.g}</em>` : `<em>${esc(w[0])}</em>` + esc(w.slice(1))}</span></button>`).join('')}</div>` },
    ],
    tries: [startsQ(r.words[0]), () => { const o = shuf([r.g, ...pickN(READING.map((x) => x.g), 2, [r.g])]); return { text: `Find the letter ${chip(r.g)}`, say: () => say([['Can you find it?', 'find'], [r.g, null]]), html: bubbles(o, r.g), tap: (e) => tapPick(e, '.bub') }; }, startsQ(r.words[1])],
  };
}

const countPic = (n, e, cls = '') => `<div class="count-row ${cls}">${Array.from({ length: n }, (_, i) => `<span data-c="${i}">${e}</span>`).join('')}</div>`;
function numberLesson(n) {
  const e = COUNTERS[n - 1];
  return {
    id: 'maths:n' + n, title: String(n), short: String(n),
    slides: [
      { step: 'look', text: `This is ${chip(n)}`, say: [[`This is ${n}. ${NUMWORDS[n]}.`, 'N:' + n]], html: `<div class="stage-big"><span class="big-glyph num">${n}</span><span class="big-word">${NUMWORDS[n]}</span></div>` },
      { step: 'listen', text: `Count with me to ${chip(n)}`, html: countPic(n, e, 'big'),
        async show(stage, alive) { for (let i = 0; i < n; i++) { if (!alive()) return; const s = stage.querySelector(`[data-c="${i}"]`); if (s) s.classList.add('lit'); sfx.blip(i % 5); await say(String(i + 1)); await sleep(120); } if (alive()) say(`${n}! ${NUMWORDS[n]}!`); } },
    ],
    tries: [
      () => { const k = n, o = shuf([k, ...pickN(range(1, 10).filter((x) => Math.abs(x - k) <= 3), 2, [k])]); const em = rnd(COUNTERS); return { text: `How many ${em}?`, say: () => say('How many?'), html: countPic(k, em) + bubbles(o, k, 'choice'), tap: (ev) => tapPick(ev, '.choice') }; },
      () => { const o = shuf([n, ...pickN(range(1, 10), 2, [n])]); return { text: `Find ${chip(n)}`, say: () => say([['Can you find it?', 'find'], [String(n), null]]), html: bubbles(o, n), tap: (ev) => tapPick(ev, '.bub') }; },
      () => { const other = rnd(range(1, 10).filter((x) => x !== n && Math.abs(x - n) <= 3)), em = rnd(COUNTERS), right = Math.random() < 0.5; const g = (k, okk) => `<button class="grp" ${okk ? 'data-ok' : ''}>${em.repeat(k)}</button>`; return { text: `Which has ${chip(n)}?`, say: () => say(`Which one has ${NUMWORDS[n]}?`), html: `<div class="groups">${right ? g(n, true) + g(other, false) : g(other, false) + g(n, true)}</div>`, tap: (ev) => tapPick(ev, '.grp') }; },
    ],
  };
}
const shapeSvg = (s, size = 120, col) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-label="${s.name}">${SHAPE_SVG[s.id](col || s.color)}</svg>`;
function shapeLesson(s) {
  const others = SHAPES.filter((x) => x.id !== s.id);
  const findQ = (k) => () => { const o = shuf([s, ...pickN(others, k)]); return { text: `Find the ${chip(s.name)}`, say: () => say(`Find the ${s.name}!`), html: `<div class="pics">${o.map((x, i) => `<button class="picb" ${x === s ? 'data-ok' : ''}>${shapeSvg(x, 80, ['#FF6B5B', '#4263EB', '#20C997', '#FF922B'][i])}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb') }; };
  return {
    id: 'maths:' + s.id, title: s.name, short: '◆',
    slides: [
      { step: 'look', text: `This is a ${chip(s.name)}`, say: [[`This is a ${s.name}.`, null]], html: `<div class="stage-big">${shapeSvg(s, 200)}</div>` },
      { step: 'listen', text: `Things shaped like a ${s.name}`, say: [[`Look! These things are ${s.name} shapes.`, null]], html: `<div class="word-cards">${s.things.map((t) => `<span class="word-card"><span class="wc-pic">${t}</span></span>`).join('')}</div>` },
    ],
    tries: [findQ(2), () => { const o = shuf([s.things[0], ...others.slice(0, 5).map((x) => x.things[0]).filter((t) => t !== s.things[0]).slice(0, 2)]); return { text: `Which one is a ${chip(s.name)}?`, say: () => say(`Which one is a ${s.name}?`), html: `<div class="pics">${o.map((t) => `<button class="picb" ${t === s.things[0] ? 'data-ok' : ''}>${t}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb') }; }, findQ(3)],
  };
}
function compareLesson(c) {
  const em = { big: ['🐘', '🐭', '🍎', '🐳', '🦒'], more: COUNTERS, long: ['🐍'] };
  const q = () => {
    const want = Math.random() < 0.5 ? c.a : c.b;
    if (c.id === 'big') { const e = rnd(em.big), A = `<button class="cmp" ${want === 'big' ? 'data-ok' : ''}><span style="font-size:110px">${e}</span></button>`, B = `<button class="cmp" ${want === 'small' ? 'data-ok' : ''}><span style="font-size:44px">${e}</span></button>`; return { text: `Tap the ${chip(want)} one`, say: () => say(`Tap the ${want} one!`), html: `<div class="groups">${shuf([A, B]).join('')}</div>`, tap: (ev) => tapPick(ev, '.cmp') }; }
    if (c.id === 'more') { let x = ri(1, 6), y = ri(1, 6); while (Math.abs(x - y) < 2) { x = ri(1, 6); y = ri(1, 6); } const e = rnd(COUNTERS), big = x > y; const okA = want === 'more' ? big : !big; return { text: `Which has ${chip(want)}?`, say: () => say(`Which one has ${want}?`), html: `<div class="groups"><button class="grp" ${okA ? 'data-ok' : ''}>${e.repeat(x)}</button><button class="grp" ${!okA ? 'data-ok' : ''}>${e.repeat(y)}</button></div>`, tap: (ev) => tapPick(ev, '.grp') }; }
    const cols = ['#FF6B5B', '#4263EB']; const L = `<button class="cmp bar-cmp" ${want === 'long' ? 'data-ok' : ''}><span class="len-bar" style="width:240px;background:${cols[0]}"></span></button>`, Sh = `<button class="cmp bar-cmp" ${want === 'short' ? 'data-ok' : ''}><span class="len-bar" style="width:100px;background:${cols[1]}"></span></button>`;
    return { text: `Tap the ${chip(want)} one`, say: () => say(`Tap the ${want} one!`), html: `<div class="stack-cmp">${shuf([L, Sh]).join('')}</div>`, tap: (ev) => tapPick(ev, '.cmp') };
  };
  const look = c.id === 'big' ? `<div class="groups static"><span style="font-size:120px">🐘</span><span style="font-size:48px">🐘</span></div>` : c.id === 'more' ? `<div class="groups static"><span class="grp">🍎🍎🍎🍎🍎</span><span class="grp">🍎🍎</span></div>` : `<div class="stack-cmp static"><span class="len-bar" style="width:240px;background:#FF6B5B"></span><span class="len-bar" style="width:100px;background:#4263EB"></span></div>`;
  return {
    id: 'maths:' + c.id, title: c.name, short: c.id === 'big' ? '↕' : c.id === 'more' ? '⚖' : '↔',
    slides: [
      { step: 'look', text: `${chip(c.a)} and ${chip(c.b)}`, say: [[c.id === 'big' ? 'This elephant is big. This one is small.' : c.id === 'more' ? 'This side has more apples. This side has fewer.' : 'This one is long. This one is short.', null]], html: `<div class="stage-big">${look}</div>` },
      { step: 'listen', text: `Say it with me: ${c.a}, ${c.b}`, say: [[`${c.a}! ${c.b}! Now you try.`, null]], html: `<div class="stage-big">${look}</div>` },
    ],
    tries: [q, q, q],
  };
}
const DOTS_WORD = ['no dots', 'one dot', 'two dots', 'three dots'];
function mengajiLesson(h) {
  const fam = h.fam ? h.fam.split('').filter((g) => g !== h.g) : [];
  const dotLine = h.dots[0] === 0 ? `${h.name} has no dots.` : `${h.name} has ${DOTS_WORD[h.dots[0]]} ${h.dots[1]}.`;
  const findQ = (withFamily, k) => () => { const distract = withFamily && fam.length ? [fam[0], ...pickN(HIJAIYAH.map((x) => x.g), k - 1, [h.g, fam[0]])] : pickN(HIJAIYAH.map((x) => x.g), k, [h.g, ...fam]); const o = shuf([h.g, ...distract]); return { text: `Find ${arChip(h.g)} ${esc(h.name)}`, say: () => say([['Can you find it?', 'find'], [h.name, 'H:' + h.id]]), html: bubbles(o, h.g, 'bub ar', (v) => `<span lang="ar">${v}</span>`), tap: (e) => tapPick(e, '.bub') }; };
  return {
    id: 'mengaji:' + h.id, title: h.name, short: h.g, ar: true,
    slides: [
      { step: 'look', text: `This is ${esc(h.name)}`, say: [[`This is ${h.name}.`, 'H:' + h.id]], html: `<div class="stage-big"><span class="big-ar" lang="ar">${h.g}</span><span class="big-word">${esc(h.name)}</span></div>` },
      { step: 'listen', text: esc(dotLine), say: [[h.name, 'H:' + h.id], [dotLine, null], ['Say it with me.', null], [h.name, 'H:' + h.id]],
        html: `<div class="stage-big"><span class="big-ar" lang="ar">${h.g}</span>${fam.length ? `<div class="fam"><span class="fam-lbl">Same shape, different dots</span><div class="fam-row" dir="rtl">${h.fam.split('').map((g) => `<span lang="ar" class="${g === h.g ? 'me' : ''}">${g}</span>`).join('')}</div></div>` : ''}</div>` },
    ],
    tries: [findQ(false, 2), findQ(true, 2), findQ(true, 3)],
  };
}

/* ---------- class definitions ---------- */
export const CLASSES = {
  reading: { units: READING_UNITS.map(([t, a, b]) => ({ title: t, lessons: READING.slice(a, b).map(readingLesson) })) },
  maths: { units: [
    { title: 'Numbers 1 to 5', lessons: range(1, 5).map(numberLesson) },
    { title: 'Numbers 6 to 10', lessons: range(6, 10).map(numberLesson) },
    { title: 'Shapes', lessons: SHAPES.map(shapeLesson) },
    { title: 'Compare', lessons: COMPARE.map(compareLesson) },
  ] },
  mengaji: { units: MENGAJI_UNITS.map(([t, a, b]) => ({ title: t, lessons: HIJAIYAH.slice(a, b).map(mengajiLesson) })), rtl: true },
};
const flat = (cid) => CLASSES[cid].units.flatMap((u) => u.lessons);
const isDone = (l) => !!S.lessons[l.id];
export const classProgress = (cid) => { const ls = flat(cid); return [ls.filter(isDone).length, ls.length]; };
const unlocked = (cid, idx) => S.set.unlockAll || idx === 0 || isDone(flat(cid)[idx - 1]);
export const nextLesson = (cid) => { const ls = flat(cid); const i = ls.findIndex((l) => !isDone(l)); return i < 0 ? null : { l: ls[i], i }; };
const meta = (cid) => CLASS_LIST.find((c) => c.id === cid);

/* ---------- screens ---------- */
register('classes', (root) => {
  const lastC = S.lastClass && CLASSES[S.lastClass] ? S.lastClass : 'reading';
  const nx = nextLesson(lastC) || nextLesson('reading') || nextLesson('maths') || nextLesson('mengaji');
  const nxC = nx ? nx.l.id.split(':')[0] : null;
  root.innerHTML = `<div class="screen class-bg">
    <div class="band" style="--band:#4263EB">${topBar({ title: 'Class', dark: true, right: `<span class="band-chip">Level 1 · age 3–4</span>` })}
    ${nx ? `<div class="next-up"><span class="nu-ic" style="background:${meta(nxC).soft};color:${meta(nxC).color}">${nx.l.ar ? `<b lang="ar" class="ci-ar">${nx.l.short}</b>` : `<b>${esc(nx.l.short)}</b>`}</span><div class="nu-txt"><small>Next up</small><b>${meta(nxC).name} · ${esc(nx.l.title)}</b></div><button class="btn-pill" data-next="${nxC}">${ICON.play}Start</button></div>` : '<div class="next-up"><div class="nu-txt"><b>Every lesson done. Amazing!</b></div></div>'}</div>
    <div class="class-grid">${CLASS_LIST.map((c) => { if (!c.ready) return `<div class="class-card soon" aria-disabled="true"><span class="ci" style="background:${c.soft};color:${c.color}">${c.icon}</span><b>${esc(c.name)}</b><small>Coming soon</small></div>`; const [d, t] = classProgress(c.id); return `<button class="class-card" data-c="${c.id}"><span class="ci" style="background:${c.soft};color:${c.color}">${c.icon}</span><b>${esc(c.name)}</b><small>${esc(c.sub)}</small><span class="mini-bar"><i style="width:${Math.round((d / t) * 100)}%;background:${c.bar}"></i></span><small>${d} of ${t}</small></button>`; }).join('')}</div></div>`;
  root.querySelector('.screen').onclick = (e) => {
    const n = e.target.closest('[data-next]'); if (n && nx) { go('lesson', { c: n.dataset.next, i: nx.i }); return; }
    const b = e.target.closest('[data-c]'); if (b) { sfx.tap(); say(meta(b.dataset.c).name); go('classPath', { c: b.dataset.c }); return; }
    const s = e.target.closest('.soon'); if (s) { sfx.boop(); say('Coming soon!'); }
  };
});

register('classPath', (root, { c }) => {
  const M = meta(c), C = CLASSES[c]; let idx = 0; const nx = nextLesson(c);
  root.innerHTML = `<div class="screen class-bg">
    <div class="band" style="--band:${M.color}">${topBar({ title: M.name, dark: true, right: starPill() })}<p class="band-sub">${esc(M.sub)} · Level 1</p></div>
    <div class="units">${C.units.map((u, ui) => { const ls = u.lessons.map((l) => { const i = idx++, d = isDone(l), un = unlocked(c, i), cur = nx && nx.i === i; return `<button class="node${d ? ' done' : ''}${cur ? ' cur' : ''}${un ? '' : ' locked'}" data-i="${i}" ${un ? '' : 'aria-disabled="true"'} style="--c:${M.bar}" aria-label="${esc(l.title)}">${l.ar ? `<span lang="ar">${l.short}</span>` : esc(l.short)}</button>`; }).join(''); const dn = u.lessons.filter(isDone).length; return `<section class="unit"><div class="unit-head"><b>Unit ${ui + 1} · ${esc(u.title)}</b><small>${dn} of ${u.lessons.length}</small></div><div class="nodes"${C.rtl ? ' dir="rtl"' : ''}>${ls}</div></section>`; }).join('')}
    ${c === 'mengaji' ? '<p class="note">Read right to left, like the Qur\'an. Grown-ups: please record the letter names in your voice (or a teacher\'s) in Grown-ups › Voice.</p>' : ''}</div>
    ${nx ? `<button class="sticky-go" style="--c:${M.color}" data-i="${nx.i}">${ICON.play}Continue: ${nx.l.ar ? `<span lang="ar">${nx.l.short}</span> ` : ''}${esc(nx.l.title)}</button>` : ''}</div>`;
  root.querySelector('.screen').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; if (b.classList.contains('locked')) { sfx.boop(); say('Finish the lesson before this one first!'); return; } sfx.tap(); go('lesson', { c, i: +b.dataset.i }); };
});

register('lesson', (root, { c, i }) => {
  const M = meta(c), L = flat(c)[i]; S.lastClass = c; save();
  let step = 0, gen = 0; // step: 0 look, 1 listen, 2 try
  const runShow = (sl) => { const my = ++gen; stopVoice(); sl.show(body.querySelector('.stage'), () => my === gen); };
  root.innerHTML = `<div class="screen lesson" style="--c:${M.color};--cs:${M.soft}">
    <header class="bar"><button class="round" data-act="back" aria-label="Close lesson">${ICON.close}</button><div class="steps"><span>Look</span><span>Listen</span><span>Try</span></div></header>
    <div class="lesson-body"></div></div>`;
  const body = root.querySelector('.lesson-body');
  onLeave(() => { gen++; stopQuiz(); });
  const tabs = () => root.querySelectorAll('.steps span').forEach((s, k) => s.className = k < step ? 'past' : k === step ? 'now' : '');
  function showSlide() {
    tabs(); stopVoice();
    const sl = L.slides[step];
    body.innerHTML = `${promptBubble(sl.text)}<div class="stage">${sl.html}</div><div class="lesson-nav"><button class="round big" data-nav="prev" aria-label="Back" ${step === 0 ? 'disabled' : ''}>${ICON.back}</button><button class="btn-go" data-nav="next">${step === L.slides.length - 1 ? 'Now you try' : 'Next'}${ICON.next}</button></div>`;
    gen++;
    if (sl.show) runShow(sl); else say(sl.say);
  }
  function startTry() {
    step = 2; gen++; tabs(); stopVoice();
    body.innerHTML = `<div class="q-dots"></div>${quizFrame()}`;
    runQuiz({ root: body, makers: L.tries, onDone: (st) => {
      const first = !S.lessons[L.id];
      S.lessons[L.id] = { stars: Math.max(st, (S.lessons[L.id] || {}).stars || 0), t: Date.now() }; save();
      const res = finish({ type: 'lesson', label: `${M.name} · ${L.title}`, icon: L.ar ? L.short : '🎓', s: st }, st + (first ? 2 : 0));
      const all = flat(c), has = i + 1 < all.length;
      showReward({ art: L.ar ? `<span class="reward-ar" lang="ar">${L.short}</span>` : `<span class="reward-emoji">🎓</span>`, title: 'Lesson done!', stars: st, ...res, buttons: [
        { icon: 'home', label: 'Back to class', fn: () => back() },
        { icon: 'again', label: 'Again', fn: () => go('lesson', { c, i }, { replace: true }) },
        ...(has ? [{ icon: 'next', label: 'Next lesson', primary: true, fn: () => go('lesson', { c, i: i + 1 }, { replace: true }) }] : []),
      ] });
    } });
  }
  body.addEventListener('click', (e) => {
    if (step === 2) return;
    const nv = e.target.closest('[data-nav]');
    if (nv) { sfx.tap(); if (nv.dataset.nav === 'prev' && step > 0) { step--; showSlide(); } else if (nv.dataset.nav === 'next') { if (step < L.slides.length - 1) { step++; showSlide(); } else startTry(); } return; }
    if (e.target.closest('[data-act="hear"]')) { const sl = L.slides[step]; if (sl.show) { body.querySelectorAll('.lit').forEach((x) => x.classList.remove('lit')); runShow(sl); } else say(sl.say); return; }
    const wc = e.target.closest('[data-say]'); if (wc) { sfx.tap(); say(wc.dataset.say); }
  });
  showSlide();
});
void stars;
