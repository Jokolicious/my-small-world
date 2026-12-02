// CLASS section screens: class list, lesson path, and the lesson player (Look, Listen, Try).
import { register, go, back, onLeave } from './nav.js';
import { S, save } from './store.js';
import { CLASS_LIST } from './content.js';
import { CLASSES, lessonList } from './lessons.js';
import { topBar, starPill, ICON, promptBubble, showReward } from './ui.js';
import { say, sfx, stopVoice } from './sound.js';
import { runQuiz, stopQuiz, quizFrame } from './quiz.js';
import { mountTracer } from './trace.js';
import { finish } from './progress.js';
import { esc } from './util.js';

export { CLASSES };
const isDone = (l) => !!S.lessons[l.id];
export const classProgress = (cid) => { const ls = lessonList(cid); return [ls.filter(isDone).length, ls.length]; };
const unlocked = (cid, idx) => S.set.unlockAll || idx === 0 || isDone(lessonList(cid)[idx - 1]);
export const nextLesson = (cid) => { const ls = lessonList(cid); const i = ls.findIndex((l) => !isDone(l)); return i < 0 ? null : { l: ls[i], i }; };
const meta = (cid) => CLASS_LIST.find((c) => c.id === cid);
const shortHTML = (l) => (l.shortHtml ? `<span class="node-pic">${l.shortHtml}</span>` : l.ar ? `<span lang="ar">${l.short}</span>` : esc(l.short));

register('classes', (root) => {
  const order = CLASS_LIST.map((c) => c.id);
  const lastC = S.lastClass && CLASSES[S.lastClass] ? S.lastClass : order[0];
  let nx = nextLesson(lastC); let nxC = lastC;
  if (!nx) for (const c of order) { nx = nextLesson(c); if (nx) { nxC = c; break; } }
  root.innerHTML = `<div class="screen class-bg">
    <div class="band" style="--band:#4263EB">${topBar({ title: 'Class', dark: true, right: '<span class="band-chip">Level 1 · age 3–5</span>' })}
    ${nx ? `<div class="next-up"><span class="nu-ic" style="background:${meta(nxC).soft};color:${meta(nxC).color}">${nx.l.ar ? `<b lang="ar" class="ci-ar">${nx.l.short}</b>` : `<b>${esc(nx.l.short)}</b>`}</span><div class="nu-txt"><small>Next up</small><b>${meta(nxC).name} · ${esc(nx.l.title)}</b></div><button class="btn-pill" data-next="${nxC}">${ICON.play}Start</button></div>` : '<div class="next-up"><div class="nu-txt"><b>Every lesson done. Amazing!</b></div></div>'}</div>
    <div class="class-grid">${CLASS_LIST.map((c) => { const [d, t] = classProgress(c.id); return `<button class="class-card" data-c="${c.id}"><span class="ci" style="background:${c.soft};color:${c.color}">${c.icon}</span><b>${esc(c.name)}</b><small>${esc(c.sub)}</small><span class="mini-bar"><i style="width:${Math.round((d / t) * 100)}%;background:${c.bar}"></i></span><small>${d} of ${t}</small></button>`; }).join('')}</div></div>`;
  root.querySelector('.screen').onclick = (e) => {
    const n = e.target.closest('[data-next]'); if (n && nx) { go('lesson', { c: n.dataset.next, i: nx.i }); return; }
    const b = e.target.closest('[data-c]'); if (b) { sfx.tap(); say(meta(b.dataset.c).name); go('classPath', { c: b.dataset.c }); }
  };
});

register('classPath', (root, { c }) => {
  const M = meta(c), C = CLASSES[c]; let idx = 0; const nx = nextLesson(c);
  root.innerHTML = `<div class="screen class-bg">
    <div class="band" style="--band:${M.color}">${topBar({ title: M.name, dark: true, right: starPill() })}<p class="band-sub">${esc(M.sub)} · Level 1</p></div>
    <div class="units">${C.units.map((u, ui) => {
      const ls = u.lessons.map((l) => { const i = idx++, d = isDone(l), un = unlocked(c, i), cur = nx && nx.i === i; return `<button class="node${d ? ' done' : ''}${cur ? ' cur' : ''}${un ? '' : ' locked'}${l.review ? ' rev' : ''}" data-i="${i}" ${un ? '' : 'aria-disabled="true"'} style="--c:${M.bar}" aria-label="${esc(l.title)}">${shortHTML(l)}</button>`; }).join('');
      const dn = u.lessons.filter(isDone).length;
      return `<section class="unit"><div class="unit-head"><b>Unit ${ui + 1} · ${esc(u.title)}</b><small>${dn} of ${u.lessons.length}</small></div><div class="nodes"${C.rtl ? ' dir="rtl"' : ''}>${ls}</div></section>`; }).join('')}
    ${c === 'mengaji' ? '<p class="note">Follows Iqra\' 1: each letter is read with its sound (a, ba, ta…), right to left. Grown-ups: please record the sounds in your voice or a teacher\'s (Grown-ups › Voice › Mengaji). Phone voices read Arabic poorly.</p>' : ''}
    ${c === 'malay' ? '<p class="note">If the phone has a Malay voice it is used automatically. You can also record the words in Grown-ups › Voice.</p>' : ''}</div>
    ${nx ? `<button class="sticky-go" style="--c:${M.color}" data-i="${nx.i}">${ICON.play}Continue: ${nx.l.ar ? `<span lang="ar">${nx.l.short}</span> ` : ''}${esc(nx.l.title)}</button>` : ''}</div>`;
  root.querySelector('.screen').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; if (b.classList.contains('locked')) { sfx.boop(); say('Finish the lesson before this one first!'); return; } sfx.tap(); go('lesson', { c, i: +b.dataset.i }); };
});

register('lesson', (root, { c, i }) => {
  const M = meta(c), all = lessonList(c), L = all[i]; S.lastClass = c; save();
  let step = 0, gen = 0, tracer = null;
  root.innerHTML = `<div class="screen lesson" style="--c:${M.color};--cs:${M.soft}">
    <header class="bar"><button class="round" data-act="back" aria-label="Close lesson">${ICON.close}</button><div class="steps"><span>Look</span><span>Listen</span><span>${L.trace ? 'Trace' : 'Try'}</span></div></header>
    <div class="lesson-body"></div></div>`;
  const body = root.querySelector('.lesson-body');
  const runShow = (sl) => { const my = ++gen; stopVoice(); sl.show(body.querySelector('.stage'), () => my === gen); };
  onLeave(() => { gen++; stopQuiz(); if (tracer) tracer.destroy(); });
  const tabs = () => root.querySelectorAll('.steps span').forEach((s, k) => (s.className = k < step ? 'past' : k === step ? 'now' : ''));
  function showSlide() {
    tabs(); stopVoice();
    const sl = L.slides[step];
    body.innerHTML = `${promptBubble(sl.text)}<div class="stage">${sl.html}</div><div class="lesson-nav"><button class="round big" data-nav="prev" aria-label="Back" ${step === 0 ? 'disabled' : ''}>${ICON.back}</button><button class="btn-go" data-nav="next">${step === L.slides.length - 1 ? (L.trace ? 'Now you trace' : 'Now you try') : 'Next'}${ICON.next}</button></div>`;
    gen++;
    if (sl.show) runShow(sl); else say(sl.say);
  }
  function done(st) {
    const first = !S.lessons[L.id];
    S.lessons[L.id] = { stars: Math.max(st, (S.lessons[L.id] || {}).stars || 0), t: Date.now() }; save();
    const res = finish({ type: 'lesson', label: `${M.name} · ${L.title}`, icon: L.ar ? L.short : L.review ? '⭐' : '🎓', s: st }, st + (first ? 2 : 0));
    const has = i + 1 < all.length;
    showReward({ art: L.ar ? `<span class="reward-ar" lang="ar">${L.short}</span>` : `<span class="reward-emoji">${L.review ? '⭐' : '🎓'}</span>`, title: L.review ? 'Review done!' : 'Lesson done!', stars: st, home: L.home, ...res, buttons: [
      { icon: 'home', label: 'Back to class', fn: () => back() },
      { icon: 'again', label: 'Again', fn: () => go('lesson', { c, i }, { replace: true }) },
      ...(has ? [{ icon: 'next', label: 'Next lesson', primary: true, fn: () => go('lesson', { c, i: i + 1 }, { replace: true }) }] : []),
    ] });
  }
  function startTry() {
    step = 2; gen++; tabs(); stopVoice();
    if (L.trace) {
      body.innerHTML = `${promptBubble('Trace it! Start at the big dot.')}<div class="board lesson-board"><svg viewBox="-4 -4 108 108" aria-label="Tracing board"></svg></div>`;
      tracer = mountTracer(body.querySelector('.board svg'), L.trace, { tolerance: S.set.tol === 'easy' ? 16 : 11, onDone: (st) => setTimeout(() => done(st), 400) });
      say('Trace it! Start at the big dot.');
      return;
    }
    body.innerHTML = `<div class="q-dots"></div>${quizFrame()}`;
    runQuiz({ root: body, makers: L.tries, onDone: done });
  }
  body.addEventListener('click', (e) => {
    if (step === 2) { if (L.trace && e.target.closest('[data-act="hear"]')) say('Trace it! Start at the big dot.'); return; }
    const nv = e.target.closest('[data-nav]');
    if (nv) { sfx.tap(); if (nv.dataset.nav === 'prev' && step > 0) { step--; showSlide(); } else if (nv.dataset.nav === 'next') { if (step < L.slides.length - 1) { step++; showSlide(); } else startTry(); } return; }
    const sl = L.slides[step];
    if (e.target.closest('[data-act="hear"]')) { if (sl.show) { body.querySelectorAll('.lit').forEach((x) => x.classList.remove('lit')); body.querySelectorAll('.reveal').forEach((x) => x.classList.remove('on')); runShow(sl); } else say(sl.say); return; }
    const wc = e.target.closest('.word-card[data-i]'); if (wc && sl.cards && sl.cards[+wc.dataset.i]) { gen++; sfx.tap(); say(sl.cards[+wc.dataset.i].say); }
  });
  showSlide();
});
