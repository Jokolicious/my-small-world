// Every Class lesson. A lesson = { id, title, short, slides: [Look, Listen], tries (quiz makers) or trace (glyph), home (try-at-home idea) }.
import { READING, READING_UNITS, HIJAIYAH, SHAPES, SHAPE_SVG, COMPARE, NUMWORDS, COUNTERS, RHYMES, SYLLABLES, BLENDS, MALAY_UNITS, SENSES, HOMES, WEATHER, FAMILY, HELPERS, TRANSPORT } from './content.js';
import { say, sfx, VO } from './sound.js';
import { tapPick } from './quiz.js';
import { glyphPreview } from './trace.js';
import { esc, rnd, ri, shuf, pickN, range, sleep } from './util.js';

/* ---------- small helpers ---------- */
const chip = (g, cls = '') => `<span class="chip-g ${cls}">${g}</span>`;
const arChip = (g) => `<span class="chip-g ar" lang="ar">${g}</span>`;
const bubbles = (opts, right, cls = 'bub', fmt = (v) => esc(v)) => `<div class="bubs">${opts.map((v, i) => `<button class="${cls} c${i % 4}" ${v === right ? 'data-ok' : ''}>${fmt(v)}</button>`).join('')}</div>`;
// A picture-choice question. options: [{html, ok, label}]
const choose = (text, sayParts, options, after) => () => ({ text, say: () => say(sayParts), html: `<div class="pics">${shuf(options).map((o) => `<button class="picb" ${o.ok ? 'data-ok' : ''} aria-label="${esc(o.label || '')}">${o.html}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb', after) });
// Cards on a slide; tapping one speaks it. c: {pic, word, say: parts}
const cards = (list, cls = '') => `<div class="word-cards ${cls}">${list.map((c, i) => `<button class="word-card" data-i="${i}"><span class="wc-pic">${c.pic}</span>${c.word ? `<span class="wc-word">${c.word}</span>` : ''}</button>`).join('')}</div>`;
// A Listen slide that lights up each card in turn and says it.
const sayCards = (list, intro) => async (stage, alive) => {
  if (intro) { await say(intro); }
  for (let i = 0; i < list.length; i++) { if (!alive()) return; stage.querySelectorAll('.word-card').forEach((c, k) => c.classList.toggle('lit', k === i)); sfx.blip(i); await say(list[i].say); await sleep(200); }
  if (alive()) stage.querySelectorAll('.word-card').forEach((c) => c.classList.remove('lit'));
};
const colourDot = (c) => `<span class="swatch-big" style="background:${c}"></span>`;
const dotsPic = (n) => `<span class="dice">${Array.from({ length: n }, () => '<i></i>').join('')}</span>`;
const dicePic = (n) => `<span class="dice d${n}">${Array.from({ length: n }, () => '<i></i>').join('')}</span>`;
void dotsPic;

/* =================================================================== READING */
const sound = (r) => [`${r.g.toUpperCase()}, as in ${r.words[0][0]}.`, 'R:' + r.id];
function readingLesson(r) {
  const G = r.g.toUpperCase(), others = READING.filter((x) => x.id !== r.id && !x.end);
  const startsQ = (word) => choose(r.end ? `Which one ends with ${chip(r.g)}?` : `What starts with ${chip(r.g)}?`, [[r.end ? `Which one ends with ${r.g}?` : `What starts with ${r.g}?`]], [{ html: word[1], ok: true, label: word[0] }, ...pickN(others, 2).map((x) => ({ html: x.words[0][1], label: x.words[0][0] }))], () => say(word[0]));
  const list = r.words.map(([w, e]) => ({ pic: e, word: r.end ? esc(w.slice(0, -1)) + `<em>${r.g}</em>` : `<em>${esc(w[0])}</em>` + esc(w.slice(1)), say: [[w]] }));
  return {
    id: 'reading:' + r.id, title: `${G}${r.g}`, short: r.g,
    slides: [
      { text: `This is the letter ${chip(r.g)}`, say: [[`This is the letter ${G}.`], sound(r)], html: `<div class="stage-big"><span class="big-glyph">${G}${r.g}</span></div>` },
      { text: r.end ? `${chip(r.g)} is at the end of these words` : `These start with ${chip(r.g)}`, html: cards(list), cards: list, show: sayCards(list, [sound(r)]) },
    ],
    tries: [startsQ(r.words[0]), () => { const o = shuf([r.g, ...pickN(READING.map((x) => x.g), 2, [r.g])]); return { text: `Find the letter ${chip(r.g)}`, say: () => say([['Can you find it?', 'find'], sound(r)]), html: bubbles(o, r.g), tap: (e) => tapPick(e, '.bub') }; }, startsQ(r.words[1])],
    home: `Go on a hunt: find 3 things at home that start with the "${r.g}" sound (like ${r.words[0][0]}).`,
  };
}
// Listening games that come before letters.
function rhymeLesson() {
  const list = RHYMES.slice(0, 3).flatMap(([a, ea, b, eb]) => [{ pic: ea, word: esc(a), say: [[a]] }, { pic: eb, word: esc(b), say: [[b]] }]);
  const q = () => { const [a, ea, b, eb] = rnd(RHYMES); const others = pickN(RHYMES.filter((x) => x[0] !== a), 2).map((x) => [x[0], x[1]]); return choose(`What rhymes with ${chip(esc(a))}?`, [[`What rhymes with ${a}?`]], [{ html: eb, ok: true, label: b }, ...others.map(([w, e]) => ({ html: e, label: w }))], () => say(`${a}, ${b}!`))(); };
  return { id: 'reading:rhyme', title: 'Rhymes', short: '🎵', slides: [
    { text: 'Words that sound the same at the end <b>rhyme</b>', say: [['Cat, hat. They rhyme! They sound the same at the end.']], html: `<div class="stage-big">${cards([{ pic: '🐱', word: 'cat' }, { pic: '🎩', word: 'hat' }])}</div>` },
    { text: 'Listen to the rhymes', html: cards(list, 'pairs'), cards: list, show: sayCards(list) },
  ], tries: [q, q, q], home: 'Play a rhyme game in the car: "cat, hat, bat… what else?"' };
}
function syllableLesson() {
  const list = SYLLABLES.filter((s) => [1, 2, 3].includes(s[2].length)).slice(3, 8).map(([w, e, parts]) => ({ pic: e, word: parts.join('·'), say: [[parts.join(' - ') + '.'], [w]] }));
  const q = () => { const [w, e, parts] = rnd(SYLLABLES); const n = parts.length; return { text: `Clap it: ${chip(esc(parts.join('·')))}. How many claps?`, say: () => say([[`Clap it! ${parts.join(' - ')}. How many claps?`]]), html: `<div class="stage-mini"><span class="wc-pic">${e}</span></div>` + bubbles([1, 2, 3], n, 'choice', (v) => '👏'.repeat(v) + `<small>${v}</small>`), tap: (ev) => tapPick(ev, '.choice') }; };
  return { id: 'reading:clap', title: 'Clap the parts', short: '👏', slides: [
    { text: `Clap the parts of a word: ${chip('ba·na·na')}`, say: [['Clap with me. Ba - na - na. Three claps!']], html: `<div class="stage-big"><span class="big-emoji-xl">🍌</span><span class="claps">👏 👏 👏</span></div>` },
    { text: 'Clap along with me', html: cards(list), cards: list, show: sayCards(list) },
  ], tries: [q, q, q], home: 'Clap the parts of family names together: "A-yah", "I-bu".' };
}
function ispyLesson() {
  const pool = READING.filter((r) => !r.end).slice(0, 12);
  const q = () => { const r = rnd(pool), w = r.words[0], others = pickN(pool.filter((x) => x.id !== r.id), 2).map((x) => x.words[0]); return choose(`I spy something that starts with ${chip(r.g)}`, [[`I spy with my little eye, something that starts with`], sound(r)], [{ html: w[1], ok: true, label: w[0] }, ...others.map((x) => ({ html: x[1], label: x[0] }))], () => say(w[0]))(); };
  return { id: 'reading:ispy', title: 'I spy', short: '👁', slides: [
    { text: 'Listen for the <b>first sound</b> in a word', say: [['Listen. Sun. Sss, sun. Sun starts with sss.']], html: `<div class="stage-big"><span class="big-emoji-xl">☀️</span><span class="big-word">sun</span></div>` },
    { text: 'Your turn to spy!', say: [['I spy with my little eye. Ready?']], html: `<div class="stage-big"><span class="big-emoji-xl">🔍</span></div>` },
  ], tries: [q, q, q], home: 'Play "I spy" at home or in the car using sounds: "I spy something that starts with mmm…"' };
}
// Blending: read real words from the sounds learned so far.
function blendLesson(unit, part) {
  const words = BLENDS[unit].slice(part * 4, part * 4 + 4), id = `reading:blend${unit + 1}${part ? 'b' : ''}`;
  const tiles = (w) => `<span class="blend">${w.split('').map((ch) => `<span class="bl">${ch}</span>`).join('')}</span>`;
  const sounds = (w) => w.split('').map((ch) => [VO['R:' + ch] ? '' : '', 'R:' + ch]).filter((p) => VO[p[1]]);
  const blendShow = (w) => async (stage, alive) => {
    const ls = stage.querySelectorAll('.bl');
    for (let i = 0; i < ls.length; i++) { if (!alive()) return; ls.forEach((l, k) => l.classList.toggle('lit', k === i)); sfx.tap(); const k = 'R:' + w[0][i]; if (VO[k]) await say('', k); else await sleep(600); }
    if (!alive()) return; ls.forEach((l) => l.classList.add('lit')); const pic = stage.querySelector('.reveal'); if (pic) pic.classList.add('on'); await say([[w[0]]]);
  };
  const list = words.map(([w, e]) => ({ pic: e, word: esc(w), say: [...sounds(w), [w]] }));
  const tryPic = ([w, e]) => choose(`Read it: ${chip(esc(w))}`, [['Read the word. Which picture is it?']], [{ html: e, ok: true, label: w }, ...pickN(words.filter((x) => x[0] !== w), 2).map((x) => ({ html: x[1], label: x[0] }))], () => say(w));
  const tryWord = ([w, e]) => () => { const o = shuf([w, ...pickN(words.map((x) => x[0]), 2, [w])]); return { text: `Which word is this? <span class="inline-pic">${e}</span>`, say: () => say([[`Which word says ${w}?`]]), html: bubbles(o, w, 'bub word'), tap: (ev) => tapPick(ev, '.bub') }; };
  return { id, title: `Read: ${words.map((x) => x[0]).join(', ')}`, short: '📖', slides: [
    { text: `Say the sounds, then say them fast: ${chip(esc(words[0][0]))}`, html: `<div class="stage-big">${tiles(words[0][0])}<span class="reveal">${words[0][1]}</span></div>`, show: blendShow(words[0]) },
    { text: 'Tap a word to read it', html: cards(list), cards: list, show: sayCards(list) },
  ], tries: [tryPic(words[1 % words.length]), tryWord(words[2 % words.length]), tryPic(words[3 % words.length])], home: `Write "${words[0][0]}" on paper. Point to each letter and say the sounds together, then blend them.` };
}

/* =================================================================== MATHS */
const countPic = (n, e, cls = '') => `<div class="count-row ${cls}">${Array.from({ length: n }, (_, i) => `<span data-c="${i}">${e}</span>`).join('')}</div>`;
function numberLesson(n) {
  const e = COUNTERS[n - 1];
  return { id: 'maths:n' + n, title: String(n), short: String(n), slides: [
    { text: `This is ${chip(n)}`, say: [[`This is ${n}. ${NUMWORDS[n]}.`, 'N:' + n]], html: `<div class="stage-big"><span class="big-glyph num">${n}</span><span class="big-word">${NUMWORDS[n]}</span></div>` },
    { text: `Count with me to ${chip(n)}`, html: countPic(n, e, 'big'), async show(stage, alive) { for (let i = 0; i < n; i++) { if (!alive()) return; const s = stage.querySelector(`[data-c="${i}"]`); if (s) s.classList.add('lit'); sfx.blip(i % 5); await say(String(i + 1)); await sleep(120); } if (alive()) say(`${n}! ${NUMWORDS[n]}!`); } },
  ], tries: [
    () => { const o = shuf([n, ...pickN(range(1, 10).filter((x) => Math.abs(x - n) <= 3), 2, [n])]); const em = rnd(COUNTERS); return { text: `How many ${em}?`, say: () => say('How many?'), html: countPic(n, em) + bubbles(o, n, 'choice'), tap: (ev) => tapPick(ev, '.choice') }; },
    () => { const o = shuf([n, ...pickN(range(1, 10), 2, [n])]); return { text: `Find ${chip(n)}`, say: () => say([['Can you find it?', 'find'], [String(n)]]), html: bubbles(o, n), tap: (ev) => tapPick(ev, '.bub') }; },
    () => { const other = rnd(range(1, 10).filter((x) => x !== n && Math.abs(x - n) <= 3)), em = rnd(COUNTERS); return choose(`Which has ${chip(n)}?`, [[`Which one has ${NUMWORDS[n]}?`]], [{ html: `<span class="grp-in">${em.repeat(n)}</span>`, ok: true }, { html: `<span class="grp-in">${em.repeat(other)}</span>` }])(); },
  ], home: `Count ${NUMWORDS[n]} spoons, toys or steps together today.` };
}
function zeroLesson() {
  return { id: 'maths:zero', title: 'Zero', short: '0', slides: [
    { text: `This is ${chip(0)}: nothing at all!`, say: [['This is zero. Zero means nothing at all!']], html: `<div class="stage-big"><span class="big-glyph num">0</span><span class="big-word">zero</span></div>` },
    { text: 'The plate is empty: zero cookies', say: [['Three cookies. I eat them all! Now there are zero cookies.']], html: `<div class="stage-big"><span class="big-emoji-xl">🍽️</span></div>` },
  ], tries: [
    choose(`Which plate has ${chip(0)} cookies?`, [['Which plate has zero cookies?']], [{ html: '🍽️', ok: true }, { html: '🍪' }, { html: '🍪🍪' }]),
    () => { const o = shuf([0, 1, 2]); return { text: 'How many fish in the empty bowl?', say: () => say('How many fish in the bowl?'), html: `<div class="stage-mini"><span class="wc-pic">🫙</span></div>` + bubbles(o, 0, 'choice'), tap: (ev) => tapPick(ev, '.choice') }; },
    () => { const o = shuf([0, 3, 5]); return { text: `Find ${chip(0)}`, say: () => say('Find zero!'), html: bubbles(o, 0), tap: (ev) => tapPick(ev, '.bub') }; },
  ], home: 'Eat the last bite and say "zero left!" Count down 3, 2, 1, 0 before bath time.' };
}
// Seeing small amounts without counting (subitising).
function quickLookLesson(max, id, title) {
  const flash = () => { const n = ri(1, max), o = shuf([n, ...pickN(range(1, max), 2, [n])]); return { text: 'Quick look! How many dots?', say: () => say('Quick look! How many dots?'), html: `<div class="flash">${dicePic(n)}</div>` + bubbles(o, n, 'choice'), init: (area) => setTimeout(() => { const f = area.querySelector('.flash'); if (f) f.classList.add('hide'); }, 2000), tap: (ev) => tapPick(ev, '.choice', () => { const f = document.querySelector('.flash'); if (f) f.classList.remove('hide'); }) }; };
  return { id, title, short: '⚂', slides: [
    { text: `You can <b>see</b> how many without counting!`, say: [['Look. Three dots! You can see three without counting.']], html: `<div class="stage-big">${dicePic(3)}</div>` },
    { text: 'Dice patterns', say: [[`One, two, three${max > 3 ? ', four, five' : ''}. Look at the patterns.`]], html: `<div class="dice-row">${range(1, max).map((n) => `<span class="dice-card">${dicePic(n)}<b>${n}</b></span>`).join('')}</div>` },
  ], tries: [flash, flash, flash], home: 'Play a board game with a dice, and say the number without counting the dots.' };
}
const shapeSvg = (s, size = 120, col) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-label="${s.name}">${SHAPE_SVG[s.id](col || s.color)}</svg>`;
function shapeLesson(s) {
  const others = SHAPES.filter((x) => x.id !== s.id);
  const findQ = (k) => () => { const o = shuf([s, ...pickN(others, k)]); return { text: `Find the ${chip(s.name)}`, say: () => say(`Find the ${s.name}!`), html: `<div class="pics">${o.map((x, i) => `<button class="picb" ${x === s ? 'data-ok' : ''}>${shapeSvg(x, 80, ['#FF6B5B', '#4263EB', '#20C997', '#FF922B'][i])}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb') }; };
  return { id: 'maths:' + s.id, title: s.name, short: '◆', slides: [
    { text: `This is a ${chip(s.name)}`, say: [[`This is a ${s.name}.`]], html: `<div class="stage-big">${shapeSvg(s, 200)}</div>` },
    { text: `Things shaped like a ${s.name}`, say: [[`Look! These things are ${s.name} shapes.`]], html: `<div class="word-cards">${s.things.map((t) => `<span class="word-card"><span class="wc-pic">${t}</span></span>`).join('')}</div>` },
  ], tries: [findQ(2), choose(`Which one is a ${chip(s.name)}?`, [[`Which one is a ${s.name}?`]], [{ html: s.things[0], ok: true }, ...others.slice(0, 5).map((x) => x.things[0]).filter((t) => t !== s.things[0]).slice(0, 2).map((t) => ({ html: t }))]), findQ(3)],
    home: `Go on a shape hunt: find a ${s.name} in the kitchen.` };
}
function compareLesson(c) {
  const q = () => {
    const want = Math.random() < 0.5 ? c.a : c.b;
    if (c.id === 'big') { const e = rnd(['🐘', '🐭', '🍎', '🐳', '🦒']); return choose(`Tap the ${chip(want)} one`, [[`Tap the ${want} one!`]], [{ html: `<span style="font-size:96px">${e}</span>`, ok: want === 'big' }, { html: `<span style="font-size:40px">${e}</span>`, ok: want === 'small' }])(); }
    if (c.id === 'more') { let x = ri(1, 6), y = ri(1, 6); while (Math.abs(x - y) < 2) { x = ri(1, 6); y = ri(1, 6); } const e = rnd(COUNTERS), big = x > y, okA = want === 'more' ? big : !big; return choose(`Which has ${chip(want)}?`, [[`Which one has ${want}?`]], [{ html: `<span class="grp-in">${e.repeat(x)}</span>`, ok: okA }, { html: `<span class="grp-in">${e.repeat(y)}</span>`, ok: !okA }])(); }
    return choose(`Tap the ${chip(want)} one`, [[`Tap the ${want} one!`]], [{ html: '<span class="len-bar" style="width:min(56vw,220px);background:#FF6B5B"></span>', ok: want === 'long' }, { html: '<span class="len-bar" style="width:70px;background:#4263EB"></span>', ok: want === 'short' }])();
  };
  const look = c.id === 'big' ? '<div class="groups static"><span style="font-size:110px">🐘</span><span style="font-size:44px">🐘</span></div>' : c.id === 'more' ? '<div class="groups static"><span class="grp">🍎🍎🍎🍎🍎</span><span class="grp">🍎🍎</span></div>' : '<div class="stack-cmp static"><span class="len-bar" style="width:220px;background:#FF6B5B"></span><span class="len-bar" style="width:90px;background:#4263EB"></span></div>';
  return { id: 'maths:' + c.id, title: c.name, short: c.id === 'big' ? '↕' : c.id === 'more' ? '⚖' : '↔', slides: [
    { text: `${chip(c.a)} and ${chip(c.b)}`, say: [[c.id === 'big' ? 'This elephant is big. This one is small.' : c.id === 'more' ? 'This side has more apples. This side has fewer.' : 'This one is long. This one is short.']], html: `<div class="stage-big">${look}</div>` },
    { text: `Say it with me: ${c.a}, ${c.b}`, say: [[`${c.a}! ${c.b}! Now you try.`]], html: `<div class="stage-big">${look}</div>` },
  ], tries: [q, q, q], home: c.id === 'big' ? 'Line up shoes from big to small.' : c.id === 'more' ? 'Share grapes into two bowls: which has more?' : 'Find something long and something short in the garden.' };
}
// Position words with a table and a box drawn in SVG.
const TABLE = '<rect x="10" y="44" width="80" height="8" rx="3" fill="#C77B32"/><rect x="16" y="52" width="6" height="34" fill="#9C5C22"/><rect x="78" y="52" width="6" height="34" fill="#9C5C22"/>';
const BOX = '<path d="M26 50 H74 V86 H26Z" fill="#E0954A"/><path d="M26 50 L18 40 H66 L74 50Z" fill="#F0B27A"/><path d="M74 50 L84 40 V76 L74 86Z" fill="#C77B32"/>';
const POS = { on: [TABLE, 50, 32], under: [TABLE, 50, 74], next: [TABLE, 96, 74], in: [BOX, 50, 62], besideBox: [BOX, 98, 76] };
const posPic = (k, w = 150) => { const [scene, x, y] = POS[k]; return `<svg viewBox="0 0 110 92" width="${w}" height="${w * 0.84}" aria-hidden="true">${k === 'in' ? scene.replace('<path d="M26 50 H74 V86 H26Z"', '<text x="' + x + '" y="' + y + '" font-size="20" text-anchor="middle">⚽</text><path d="M26 58 H74 V86 H26Z"') : scene + `<text x="${x}" y="${y}" font-size="20" text-anchor="middle">⚽</text>`}</svg>`; };
function positionLesson(id, pair) {
  const names = { on: 'on', under: 'under', next: 'next to', in: 'in', besideBox: 'next to' };
  const q = () => { const want = rnd(pair), all = pair.concat(id === 'pos1' ? ['next'] : ['on']).filter((v, i, a) => a.indexOf(v) === i); return choose(`Where is the ball ${chip(names[want])} the ${pair.includes('in') ? 'box' : 'table'}?`, [[`Tap the picture where the ball is ${names[want]} the ${pair.includes('in') ? 'box' : 'table'}.`]], all.slice(0, 3).map((k) => ({ html: posPic(k, 110), ok: k === want })))(); };
  return { id: 'maths:' + id, title: pair.map((p) => names[p]).join(' and '), short: '⬆', slides: [
    { text: pair.map((p) => chip(names[p])).join(' and '), say: [[`The ball is ${names[pair[0]]} the ${pair.includes('in') ? 'box' : 'table'}.`]], html: `<div class="stage-big">${posPic(pair[0], 200)}</div>` },
    { text: `Now the ball is ${chip(names[pair[1]])}`, say: [[`Now the ball is ${names[pair[1]]} the ${pair.includes('in') ? 'box' : 'table'}.`]], html: `<div class="stage-big">${posPic(pair[1], 200)}</div>` },
  ], tries: [q, q, q], home: 'Play "Simon says": put teddy on the chair, under the table, in the box.' };
}
function orderLesson() {
  const race = (order) => `<div class="race">${order.map((a, i) => `<span class="lane2" style="--x:${[78, 50, 22][i]}%">${a}</span>`).join('')}<span class="flag">🏁</span></div>`;
  const q = () => { const an = shuf(['🐢', '🐇', '🐌']), w = rnd([0, 1, 2]), word = ['first', 'second', 'third'][w]; return { text: `Who is ${chip(word)}?`, say: () => say(`Who is ${word}?`), html: `<div class="race">${an.map((a, i) => `<button class="lane2 picb" style="--x:${[78, 50, 22][i]}%" ${i === w ? 'data-ok' : ''}>${a}</button>`).join('')}<span class="flag">🏁</span></div>`, tap: (ev) => tapPick(ev, '.lane2') }; };
  return { id: 'maths:order', title: 'First, second, third', short: '🏁', slides: [
    { text: `The rabbit is ${chip('first')}!`, say: [['The rabbit is first. The turtle is second. The snail is third.']], html: `<div class="stage-big">${race(['🐇', '🐢', '🐌'])}</div>` },
    { text: `${chip('first')} ${chip('second')} ${chip('third')}`, say: [['First, second, third! Now you try.']], html: `<div class="stage-big">${race(['🐌', '🐇', '🐢'])}</div>` },
  ], tries: [q, q, q], home: 'Line up for dinner: who is first, second and third?' };
}

/* =================================================================== MENGAJI (Iqra' 1) */
const iqra = (h) => [h.fg, 'I:' + h.id, 'ar', h.alt];
function iqraLesson(h) {
  const prev = HIJAIYAH.slice(Math.max(0, h.i - 2), h.i + 1);
  const fam = h.fam ? h.fam.split('').filter((g) => g !== h.g) : [];
  const famH = fam.map((g) => HIJAIYAH.find((x) => x.g === g)).filter(Boolean);
  const findQ = (withFam, k) => () => { const pool = HIJAIYAH.filter((x) => x.id !== h.id && !fam.includes(x.g)); const d = withFam && famH.length ? [famH[0], ...pickN(pool, k - 1)] : pickN(pool, k); const o = shuf([h, ...d]); return { text: `Find ${arChip(h.fg)} <small class="rom">${esc(h.snd)}</small>`, say: () => say([['Find', null], iqra(h)]), html: `<div class="bubs">${o.map((x, i) => `<button class="bub ar c${i % 4}" ${x === h ? 'data-ok' : ''}><span lang="ar">${x.fg}</span></button>`).join('')}</div>`, tap: (e) => tapPick(e, '.bub', () => say([iqra(h)])) }; };
  const dot = h.dots[0] === 0 ? 'no dots' : `${['', 'one dot', 'two dots', 'three dots'][h.dots[0]]} ${h.dots[1]}`;
  return { id: 'mengaji:' + h.id, title: h.snd, short: h.g, ar: true, slides: [
    { text: `This is ${arChip(h.fg)} <small class="rom">read "${esc(h.snd)}"</small>`, say: [iqra(h), ['', null], iqra(h)], html: `<div class="stage-big"><span class="big-ar" lang="ar">${h.fg}</span><span class="big-word">${esc(h.snd)}</span><small class="ar-name">Huruf ${esc(h.name)} · ${dot}</small></div>` },
    { text: prev.length > 1 ? 'Read with me, right to left' : 'Read with me', html: `<div class="iqra-row" dir="rtl">${prev.map((x) => `<span class="iq" lang="ar">${x.fg}<small>${esc(x.snd)}</small></span>`).join('')}</div>${famH.length ? `<div class="fam"><span class="fam-lbl">Same shape, different dots</span><div class="fam-row" dir="rtl">${h.fam.split('').map((g) => `<span lang="ar" class="${g === h.g ? 'me' : ''}">${g}</span>`).join('')}</div></div>` : ''}`,
      async show(stage, alive) { const ls = stage.querySelectorAll('.iq'); for (let r = 0; r < 2; r++) for (let i = 0; i < ls.length; i++) { if (!alive()) return; ls.forEach((l, k) => l.classList.toggle('lit', k === i)); await say([iqra(prev[i])]); await sleep(250); } if (alive()) ls.forEach((l) => l.classList.remove('lit')); } },
  ], tries: [findQ(false, 2), findQ(true, 2), findQ(true, 3)], home: `Ask ${'your'} child to read "${h.snd}" to you, and trace ${h.g} with a finger on the palm of the hand.` };
}
function iqraReview(unit, ls) {
  const q = () => { const h = rnd(ls), o = shuf([h, ...pickN(ls.filter((x) => x !== h), 2)]); return { text: `Find ${arChip(h.fg)} <small class="rom">${esc(h.snd)}</small>`, say: () => say([['Find', null], iqra(h)]), html: `<div class="bubs">${o.map((x, i) => `<button class="bub ar c${i % 4}" ${x === h ? 'data-ok' : ''}><span lang="ar">${x.fg}</span></button>`).join('')}</div>`, tap: (e) => tapPick(e, '.bub', () => say([iqra(h)])) }; };
  return { id: `mengaji:review${unit}`, title: 'Review: read the row', short: '★', review: true, slides: [
    { text: 'Read the whole row, right to left', html: `<div class="iqra-row big" dir="rtl">${ls.map((x) => `<span class="iq" lang="ar">${x.fg}<small>${esc(x.snd)}</small></span>`).join('')}</div>`, async show(stage, alive) { const el = stage.querySelectorAll('.iq'); for (let i = 0; i < el.length; i++) { if (!alive()) return; el.forEach((l, k) => l.classList.toggle('lit', k === i)); await say([iqra(ls[i])]); await sleep(300); } } },
    { text: 'Now read it faster!', html: `<div class="iqra-row big" dir="rtl">${shuf(ls).map((x) => `<span class="iq" lang="ar">${x.fg}</span>`).join('')}</div>`, say: [['Can you read these by yourself? Then tap next.']] },
  ], tries: [q, q, q, q], home: 'Read this row together with your Iqra\' book.' };
}

/* =================================================================== WRITING */
const STROKES = [['st-down', 'Straight down', 'Start at the dot and go straight down, like rain.'], ['st-across', 'Straight across', 'Go across, like a road.'], ['st-slant', 'Slide down', 'Slide down like a slide.'], ['st-slant2', 'Slide the other way', 'Now slide down the other way.'], ['st-cross', 'Cross', 'Down, then across. A cross!'], ['st-circle', 'Circle', 'Go round and round, like a ball.'], ['st-curve', 'Curve', 'A curve, like a moon.'], ['st-zigzag', 'Zigzag', 'Up and down like mountains.'], ['st-wave', 'Wave', 'Smooth waves, like the sea.']];
function traceLesson(id, key, title, tip, glyphLabel) {
  return { id: 'writing:' + id, title, short: glyphLabel || '✏', trace: key, slides: [
    { text: esc(title), say: [[title + '.']], html: `<div class="stage-big">${glyphPreview(key, 220)}</div>` },
    { text: esc(tip), say: [[tip + ' Start at the green dot.']], html: `<div class="stage-big">${glyphPreview(key, 220)}<small class="tip">Hold the pencil like a pinch. Start at the green dot.</small></div>` },
  ], home: glyphLabel ? `Write ${glyphLabel} with a crayon on big paper, or with a finger in sand or flour.` : `Draw ${title.toLowerCase()} lines with chalk outside, or with a finger in the air.` };
}
const LETTER_GROUPS = [['Straight-line letters', 'LITEFH'], ['Slanty letters', 'VWXYZKANM'], ['Curvy letters', 'COSGQ'], ['Line and curve letters', 'DPBRJU']];

/* =================================================================== VOCAB (Bahasa Malaysia, My World, Science) */
const pic = (p) => (typeof p === 'string' ? p : p.c ? colourDot(p.c) : dicePic(p.n));
function malayLesson(id, title, items) {
  const list = items.map(([w, p, en]) => ({ pic: pic(p), word: `${esc(w)}<small>${esc(en)}</small>`, say: [[w, 'BM:' + w, 'ms']] }));
  const q = (it) => () => { const [w, p] = it; const o = shuf([it, ...pickN(items.filter((x) => x !== it), Math.min(2, items.length - 1))]); return { text: `Mana ${chip(esc(w))}? <small class="rom">Where is ${esc(it[2])}?</small>`, say: () => say([['Mana', null, 'ms', 'Mana'], [w, 'BM:' + w, 'ms']]), html: `<div class="pics">${o.map((x) => `<button class="picb" ${x === it ? 'data-ok' : ''} aria-label="${esc(x[2])}">${pic(x[1])}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb', () => say([[w, 'BM:' + w, 'ms']])) }; void p; };
  const p0 = items[0][1];
  return { id: 'malay:' + id, title, short: 'BM', shortHtml: typeof p0 === 'string' ? p0 : p0.c ? `<span class="mini-sw" style="background:${p0.c}"></span>` : String(p0.n), slides: [
    { text: 'Kata baru! <small class="rom">New words</small>', html: cards(list), cards: list, show: sayCards(list) },
    { text: 'Sebut bersama: say it with me', html: cards(list), cards: list, show: sayCards(list) },
  ], tries: shuf(items).slice(0, 3).map(q), home: `Use these words at home today: ${items.map(([w, , en]) => `${w} (${en})`).join(', ')}.` };
}
function cardQuiz(id, cls, title, short, look, listen, tries, home) { return { id: cls + ':' + id, title, short, slides: [look, listen], tries, home }; }

/* =================================================================== SCIENCE */
function senseLesson(s) {
  const others = SENSES.filter((x) => x !== s);
  const list = s.things.map((t) => ({ pic: t, word: '', say: [[`I ${s.verb} it!`]] }));
  return cardQuiz(s.id, 'science', `I ${s.verb}`, s.pic,
    { text: `I ${chip(s.verb)} with my ${s.part}`, say: [[`I ${s.verb} with my ${s.part}.`]], html: `<div class="stage-big"><span class="big-emoji-xl">${s.pic}</span><span class="big-word">${s.part}</span></div>` },
    { text: `Things I can ${s.verb}`, html: cards(list), cards: list, show: sayCards(list, [[`Things I can ${s.verb}.`]]) },
    [...s.q.map(([what, e]) => choose(`What do you use to ${s.verb} ${what}? <span class="inline-pic">${e}</span>`, [[`What do you use to ${s.verb} ${what}?`]], [{ html: s.pic, ok: true, label: s.part }, ...pickN(others, 2).map((o) => ({ html: o.pic, label: o.part }))])),
      choose(`Which one do you ${chip(s.verb)} with?`, [[`Which one do you ${s.verb} with?`]], [{ html: s.pic, ok: true }, ...pickN(others, 2).map((o) => ({ html: o.pic }))])],
    `Close your eyes and ${s.verb === 'see' ? 'then open them: what can you see?' : s.verb + ' 3 things around the house. Can you guess what they are?'}`);
}
function homeLesson(h) {
  const others = HOMES.filter((x) => x !== h), list = h.animals.slice(0, 3).map((a) => ({ pic: a, word: '', say: [[`It lives ${h.name}.`]] }));
  const q = () => { const a = rnd(h.animals); return choose(`Where does ${a} live?`, [['Where does it live?']], [{ html: h.pic, ok: true, label: h.name }, ...others.map((o) => ({ html: o.pic, label: o.name }))])(); };
  return cardQuiz(h.id, 'science', `Animals ${h.name}`, h.pic,
    { text: `These animals live ${chip(h.name)}`, say: [[`These animals live ${h.name}.`]], html: `<div class="stage-big"><span class="big-emoji-xl">${h.pic}</span>${cards(list)}</div>` },
    { text: 'Who lives here?', html: cards(h.animals.map((a) => ({ pic: a }))), cards: [], say: [[`Fish, birds, cows… every animal has a home.`]] },
    [q, q, q], 'Look at a picture book of animals together: where does each one live?');
}
function weatherLesson(w) {
  const others = WEATHER.filter((x) => x !== w);
  return cardQuiz(w.id, 'science', `It is ${w.name}`, w.pic,
    { text: `It is ${chip(w.name)}`, say: [[`Today it is ${w.name}.`]], html: `<div class="stage-big"><span class="big-emoji-xl">${w.pic}</span><span class="big-word">${w.name}</span></div>` },
    { text: `On a ${w.name} day we need ${esc(w.wearName)}`, say: [[`On a ${w.name} day, we need ${w.wearName}.`]], html: `<div class="stage-big"><span class="big-emoji-xl">${w.pic} ${w.wear}</span></div>` },
    [choose(`Which one is ${chip(w.name)}?`, [[`Which one is ${w.name}?`]], [{ html: w.pic, ok: true }, ...pickN(others, 2).map((o) => ({ html: o.pic }))]),
      choose(`It is ${w.name}. What do we need?`, [[`It is ${w.name}. What do we need?`]], [{ html: w.wear, ok: true }, ...pickN(others, 2).map((o) => ({ html: o.wear }))]),
      choose(`Find ${chip(w.name)} again!`, [[`Find ${w.name}!`]], [{ html: w.pic, ok: true }, ...pickN(others, 2).map((o) => ({ html: o.pic }))])],
    'Look out of the window each morning: is it sunny, rainy, windy or cloudy?');
}
function simpleLesson(cls, id, title, short, look, listen, tries, home) { return cardQuiz(id, cls, title, short, look, listen, tries, home); }

/* =================================================================== REVIEW (any class) */
function reviewOf(cls, unitIdx, lessons) {
  const pool = lessons.filter((l) => l.tries && l.tries.length);
  return { id: `${cls}:review${unitIdx}`, title: 'Review', short: '★', review: true, slides: [
    { text: 'Let\'s remember what we learned!', say: [['Let\'s remember what we learned. Ready?']], html: `<div class="stage-big"><span class="big-emoji-xl">🧠</span></div>` },
    { text: 'You can do it!', say: [['You can do it!']], html: `<div class="stage-big"><span class="big-emoji-xl">💪</span></div>` },
  ], tries: range(1, 4).map(() => () => rnd(rnd(pool).tries)()), home: 'Ask your child to teach you one thing from this unit.' };
}
const unit = (cls, title, lessons, review = true) => ({ title, lessons: review ? [...lessons, reviewOf(cls, title, lessons)] : lessons });

/* =================================================================== CLASS LIST */
export const CLASSES = {
  malay: { units: MALAY_UNITS.map(([t, ls], ui) => unit('malay', t, ls.map(([lt, items], li) => malayLesson(`${ui}-${li}`, lt, items)), ls.length > 1)) },
  reading: { units: [
    unit('reading', 'Listening ears', [rhymeLesson(), syllableLesson(), ispyLesson()], false),
    ...READING_UNITS.map(([t, a, b], ui) => unit('reading', t, [...READING.slice(a, b).map(readingLesson), blendLesson(ui, 0), blendLesson(ui, 1)])),
  ] },
  maths: { units: [
    unit('maths', 'Numbers 1 to 5', [...range(1, 5).map(numberLesson), quickLookLesson(3, 'maths:quick3', 'Quick look 1–3')]),
    unit('maths', 'Numbers 6 to 10', [...range(6, 10).map(numberLesson), zeroLesson(), quickLookLesson(5, 'maths:quick5', 'Quick look 1–5')]),
    unit('maths', 'Shapes', SHAPES.map(shapeLesson)),
    unit('maths', 'Compare and position', [...COMPARE.map(compareLesson), positionLesson('pos1', ['on', 'under']), positionLesson('pos2', ['in', 'besideBox']), orderLesson()]),
  ] },
  mengaji: { rtl: true, units: [[0, 5], [5, 10], [10, 15], [15, 20], [20, 25], [25, 29]].map(([a, b], ui) => { const ls = HIJAIYAH.slice(a, b); return { title: `${ls[0].snd} to ${ls[ls.length - 1].snd}`, lessons: [...ls.map(iqraLesson), iqraReview(ui, ls)] }; }) },
  writing: { units: [
    { title: 'Lines and curves', lessons: STROKES.map(([k, t, tip]) => traceLesson(k, k, t, tip)) },
    ...LETTER_GROUPS.map(([t, letters]) => ({ title: t, lessons: letters.split('').map((g) => traceLesson(g, g, `Letter ${g}`, `Write ${g}. Follow the numbers.`, g)) })),
  ] },
  science: { units: [
    unit('science', 'My five senses', SENSES.map(senseLesson)),
    unit('science', 'Animal homes', HOMES.map(homeLesson)),
    unit('science', 'Weather', WEATHER.map(weatherLesson)),
    unit('science', 'Our world', [
      simpleLesson('science', 'daynight', 'Day and night', '🌙', { text: `${chip('Day')}: the sun is up`, say: [['In the day, the sun is up. We play and learn.']], html: '<div class="stage-big"><span class="big-emoji-xl">☀️🏫</span></div>' }, { text: `${chip('Night')}: the moon and stars`, say: [['At night, we see the moon and stars. We sleep.']], html: '<div class="stage-big"><span class="big-emoji-xl">🌙⭐🛏️</span></div>' },
        [choose('Which one is <b>night</b>?', [['Which one is night?']], [{ html: '🌙', ok: true }, { html: '☀️' }]), choose('When do we sleep?', [['When do we sleep?']], [{ html: '🌙', ok: true }, { html: '☀️' }]), choose('Which one is <b>day</b>?', [['Which one is day?']], [{ html: '☀️', ok: true }, { html: '🌙' }])], 'Look at the sky at bedtime: can you see the moon?'),
      simpleLesson('science', 'float', 'Float or sink', '🛟', { text: `Some things ${chip('float')}`, say: [['A boat floats on top of the water. A duck floats too!']], html: '<div class="stage-big"><span class="big-emoji-xl">⛵🦆</span></div>' }, { text: `Some things ${chip('sink')}`, say: [['A heavy stone sinks to the bottom.']], html: '<div class="stage-big"><span class="big-emoji-xl">🪨⬇️</span></div>' },
        [choose('Which one <b>floats</b>?', [['Which one floats?']], [{ html: '🦆', ok: true }, { html: '🪨' }]), choose('Which one <b>sinks</b>?', [['Which one sinks?']], [{ html: '🪨', ok: true }, { html: '⛵' }]), choose('Which one <b>floats</b>?', [['Which one floats?']], [{ html: '⛵', ok: true }, { html: '🔑' }])], 'At bath time, test toys: does it float or sink?'),
      simpleLesson('science', 'plants', 'How plants grow', '🌱', { text: 'A seed grows into a plant', say: [['A seed needs water and sun. It grows into a plant, then a flower!']], html: '<div class="stage-big"><span class="grow-row"><span>🫘</span><span>🌱</span><span>🪴</span><span>🌻</span></span></div>' }, { text: 'Plants need water and sun', say: [['Plants need water and sunshine to grow.']], html: '<div class="stage-big"><span class="big-emoji-xl">💧☀️</span></div>' },
        [choose('What comes <b>first</b>?', [['What comes first?']], [{ html: '🫘', ok: true }, { html: '🌻' }, { html: '🪴' }]), choose('What do plants need?', [['What do plants need?']], [{ html: '💧', ok: true }, { html: '🍦' }, { html: '🧸' }]), choose('What comes <b>last</b>?', [['What comes last?']], [{ html: '🌻', ok: true }, { html: '🫘' }, { html: '🌱' }])], 'Plant a bean in a cup with wet cotton and watch it grow.'),
    ]),
  ] },
  world: { units: [
    unit('world', 'My family', [
      malayLike('family1', 'My family 1', FAMILY.slice(0, 4)), malayLike('family2', 'My family 2', FAMILY.slice(4)),
    ]),
    unit('world', 'People who help us', [0, 3].map((s, k) => { const hs = HELPERS.slice(s, s + 3); const list = hs.map((h) => ({ pic: h.pic, word: esc(h.name), say: [[`A ${h.name} ${h.does}.`]] })); return simpleLesson('world', 'help' + k, k ? 'Helpers 2' : 'Helpers 1', hs[0].pic, { text: 'People who help us', html: cards(list), cards: list, show: sayCards(list) }, { text: 'What do they use?', html: cards(hs.map((h) => ({ pic: h.tool, word: esc(h.name), say: [[h.name]] }))), cards: [], say: [['Each helper has special things.']] }, hs.map((h) => choose(`Who ${esc(h.does)}?`, [[`Who ${h.does}?`]], [{ html: h.pic, ok: true, label: h.name }, ...HELPERS.filter((x) => x !== h).slice(0, 2).map((x) => ({ html: x.pic, label: x.name }))])), 'Talk about a helper you met this week: the doctor, a teacher, the bus driver.'); })),
    unit('world', 'Getting around', TRANSPORT.map((t) => { const list = t.things.map(([n, e]) => ({ pic: e, word: esc(n), say: [[n]] })); const others = TRANSPORT.filter((x) => x !== t); return simpleLesson('world', t.id, `Going ${t.name}`, t.things[0][1], { text: `These go ${chip(t.name)}`, html: cards(list), cards: list, show: sayCards(list, [[`These go ${t.name}.`]]) }, { text: 'Where does it go?', say: [[`Cars go on the road, boats on the water, planes in the sky.`]], html: `<div class="stage-big"><span class="big-emoji-xl">🛣️ 🌊 ☁️</span></div>` }, t.things.map(([n, e]) => choose(`Where does the ${esc(n)} go? <span class="inline-pic">${e}</span>`, [[`Where does the ${n} go?`]], [{ html: t.pic, ok: true }, ...others.map((o) => ({ html: o.pic }))])), 'Count the cars, buses and bikes you see on your next trip.'); })),
    unit('world', 'Staying safe', [
      simpleLesson('world', 'crossing', 'Crossing the road', '🚦', { text: `${chip('Red')} means stop, ${chip('green')} means go`, say: [['At the traffic light: red means stop. Green means go. Always hold a grown-up\'s hand.']], html: '<div class="stage-big"><span class="big-emoji-xl">🚦🤝</span></div>' }, { text: 'Stop, look, listen', say: [['Stop. Look left and right. Listen. Then cross with a grown-up.']], html: '<div class="stage-big"><span class="big-emoji-xl">✋👀👂</span></div>' },
        [choose('Which light means <b>stop</b>?', [['Which light means stop?']], [{ html: colourDot('#E03131'), ok: true }, { html: colourDot('#2F9E44') }]), choose('Which light means <b>go</b>?', [['Which light means go?']], [{ html: colourDot('#2F9E44'), ok: true }, { html: colourDot('#E03131') }]), choose('Who do we hold hands with?', [['Who do we hold hands with when we cross?']], [{ html: '🧑', ok: true, label: 'a grown-up' }, { html: '🐶' }, { html: '🧸' }])], 'Practise "stop, look, listen" on your next walk.'),
      simpleLesson('world', 'hot', 'Hot! Don\'t touch', '🔥', { text: `${chip('Hot')} things can hurt`, say: [['Hot things can hurt. Don\'t touch the stove, the iron or fire.']], html: '<div class="stage-big"><span class="big-emoji-xl">🔥🍳</span></div>' }, { text: 'Ask a grown-up for help', say: [['If something is hot, ask a grown-up for help.']], html: '<div class="stage-big"><span class="big-emoji-xl">🙋</span></div>' },
        [choose('Which one is <b>hot</b>?', [['Which one is hot?']], [{ html: '🔥', ok: true }, { html: '🧊' }, { html: '🧸' }]), choose('Is it safe to touch?', [['Is it safe to touch?']], [{ html: '🧸', ok: true }, { html: '🔥' }, { html: '🍳' }]), choose('Which one is <b>hot</b>?', [['Which one is hot?']], [{ html: '☕', ok: true }, { html: '🍦' }])], 'Point to hot things in the kitchen together and say "hot, don\'t touch".'),
    ]),
  ] },
};
// Family words in Malay with English, using the same lesson shape as Bahasa Malaysia.
function malayLike(id, title, items) { const l = malayLesson(id, title, items.map(([w, p, en]) => [w, p, en])); l.id = 'world:' + id; return l; }

export const lessonList = (cid) => CLASSES[cid].units.flatMap((u) => u.lessons);
export const MALAY_WORDS = MALAY_UNITS.flatMap(([, ls]) => ls.flatMap(([, items]) => items.map(([w, , en]) => [w, en]))).concat(FAMILY.map(([w, , en]) => [w, en]));
