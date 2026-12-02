// PLAY islands added in stage 3: Shapes & Colours, Patterns, Feelings, My Day, Animals, Music & Art.
// Games use the quiz engine; "free" activities are toys with a Done button.
import { register, go, back, onLeave } from './nav.js';
import { S, recordAct, actPlays } from './store.js';
import { SHAPES, SHAPE_SVG } from './content.js';
import { topBar, ICON, showReward, confetti } from './ui.js';
import { buddySVG } from './buddies.js';
import { say, sayPh, sfx, tone, drum, stopVoice } from './sound.js';
import { ok, bad, tapPick } from './quiz.js';
import { finish } from './progress.js';
import { $, esc, rnd, ri, shuf, pickN, range, sleep } from './util.js';

const chip = (g) => `<span class="chip-g">${g}</span>`;
const lvl = (w, a) => actPlays(w, a) >= 2;
// One picture-choice question. options: [{html, ok, label}]
const pick = (text, sayText, options, after) => ({ text, say: () => say(sayText), html: `<div class="pics">${shuf(options).map((o) => `<button class="picb" ${o.ok ? 'data-ok' : ''} aria-label="${esc(o.label || '')}">${o.html}</button>`).join('')}</div>`, tap: (e) => tapPick(e, '.picb', after) });
// Tap things in the right order (smallest first, morning routine…). items: [{html, label}] in the correct order.
function orderQ(text, sayText, items, sayEach) {
  let nx = 0; const order = shuf(items.map((it, i) => ({ ...it, i })));
  return { text, say: () => say(sayText),
    html: `<div class="seq-cards">${order.map((it) => `<button class="seq-card" data-n="${it.i}" ${it.i === 0 ? 'data-ok' : ''} aria-label="${esc(it.label || '')}">${it.html}<span class="seq-num"></span></button>`).join('')}</div>`,
    tap(e) {
      const b = e.target.closest('.seq-card'); if (!b || b.classList.contains('done')) return;
      if (+b.dataset.n === nx) { b.classList.add('done'); b.removeAttribute('data-ok'); b.querySelector('.seq-num').textContent = nx + 1; sfx.blip(nx); if (sayEach && items[nx].label) say(items[nx].label); nx++; const n2 = document.querySelector(`.seq-card[data-n="${nx}"]`); if (n2) n2.setAttribute('data-ok', ''); if (nx >= items.length) ok(); }
      else bad(b);
    } };
}
const shapeSvg = (id, col, size = 84, outline = false) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-label="${id}">${outline ? SHAPE_SVG[id]('none').replace(/fill="none"/, 'fill="#E9ECEF" stroke="#868E96" stroke-width="5" stroke-dasharray="7 6"') : SHAPE_SVG[id](col)}</svg>`;
const swatch = (c, size = 64) => `<span class="sw-dot" style="width:${size}px;height:${size}px;background:${c}"></span>`;

/* ---------- data ---------- */
const COLOURS = [
  { n: 'red', c: '#E03131', things: ['🍎', '🍓', '🚒', '🌹'] }, { n: 'yellow', c: '#FCC419', things: ['🍌', '🌻', '🐥', '🧀'] },
  { n: 'green', c: '#2F9E44', things: ['🐸', '🥦', '🍀', '🥒'] }, { n: 'blue', c: '#1C7ED6', things: ['🐳', '💧', '🫐', '🧢'] },
  { n: 'orange', c: '#FD7E14', things: ['🍊', '🥕', '🎃', '🦊'] }, { n: 'purple', c: '#7048E8', things: ['🍇', '🍆', '🔮'] },
];
const MIXES = [['red', 'yellow', 'orange'], ['blue', 'yellow', 'green'], ['red', 'blue', 'purple']];
const col = (n) => COLOURS.find((x) => x.n === n);
const PAIRS = [['🍎', '🍌'], ['🔴', '🔵'], ['⭐', '🌙'], ['🐶', '🐱'], ['🟢', '🟡'], ['🚗', '🚌'], ['🌸', '🍃']];
const BEADS = ['#FF6B5B', '#4263EB', '#FCC419', '#20C997', '#9775FA'];
const FACES = [['happy', '😀'], ['sad', '😢'], ['angry', '😠'], ['scared', '😨'], ['surprised', '😲'], ['sleepy', '😴']];
const SITUATIONS = [['You get a present', '🎁', 'happy'], ['Your ice cream falls on the floor', '🍦', 'sad'], ['Someone grabs your toy', '🧸', 'angry'], ['A loud thunderstorm', '⛈️', 'scared'], ['A surprise party!', '🎉', 'surprised'], ['It is late at night', '🌙', 'sleepy'], ['Playing with your best friend', '🤝', 'happy'], ['Your balloon flies away', '🎈', 'sad']];
const KIND = [['Sharing your toys', '🧸🤝', true], ['Helping a friend who fell', '🤕🤗', true], ['Saying thank you', '🙏', true], ['Pushing in the line', '😠👉', false], ['Grabbing a toy', '✊🧸', false], ['Hugging a sad friend', '😢🤗', true], ['Shouting at someone', '😡📢', false], ['Tidying up together', '🧹😊', true]];
const ROUTINES = [
  ['Morning', [['🛏️', 'wake up'], ['🪥', 'brush teeth'], ['🥣', 'breakfast'], ['🎒', 'go to school']]],
  ['Bedtime', [['🛁', 'bath'], ['🥛', 'warm milk'], ['📖', 'story time'], ['😴', 'sleep']]],
  ['Wash hands', [['💧', 'wet hands'], ['🧼', 'soap'], ['👐', 'rub rub rub'], ['🧻', 'dry']]],
  ['Plant a seed', [['🫘', 'seed'], ['💧', 'water'], ['🌱', 'sprout'], ['🌻', 'flower']]],
];
const DAYNIGHT = [['🏫', 'going to school', 'day'], ['😴', 'sleeping', 'night'], ['🥣', 'breakfast', 'day'], ['🦉', 'owls wake up', 'night'], ['⛱️', 'the beach', 'day'], ['⭐', 'stars in the sky', 'night'], ['🌻', 'sunflowers open', 'day'], ['🌙', 'the moon', 'night']];
const HEALTHY = ['🥦', '🍎', '🥕', '🍌', '🥛', '🐟', '🍇', '🥚'], TREATS = ['🍭', '🍩', '🍟', '🥤', '🍬', '🧁', '🍫'];
const SOUNDS = [['cow', '🐄', 'Moo!'], ['dog', '🐶', 'Woof woof!'], ['cat', '🐱', 'Meow!'], ['duck', '🦆', 'Quack quack!'], ['sheep', '🐑', 'Baa baa!'], ['pig', '🐷', 'Oink oink!'], ['lion', '🦁', 'Roar!'], ['rooster', '🐓', 'Cock-a-doodle-doo!'], ['horse', '🐴', 'Neigh!'], ['owl', '🦉', 'Hoo hoo!']];
const BABIES = [['hen', '🐔', 'chick', '🐥'], ['butterfly', '🦋', 'caterpillar', '🐛'], ['dog', '🐕', 'puppy', '🐶'], ['cat', '🐈', 'kitten', '🐱'], ['frog', '🐸', 'egg', '🥚']];
const FOODS = [['rabbit', '🐰', '🥕'], ['monkey', '🐵', '🍌'], ['cat', '🐱', '🐟'], ['bee', '🐝', '🌸'], ['panda', '🐼', '🎋'], ['mouse', '🐭', '🧀'], ['dog', '🐶', '🦴'], ['cow', '🐄', '🌾']];
const MOVES = [['fly', ['🐦', '🦋', '🐝', '🦅']], ['swim', ['🐟', '🐳', '🐙', '🐬']], ['hop', ['🐸', '🐰', '🦘']]];

/* ---------- island activities ---------- */
export const ACTS2 = {
  shapes: {
    shapefind: { n: 'Find the shape', ic: '🔷', make() { const s = rnd(SHAPES), o = [s, ...pickN(SHAPES, 2, [s])], cs = shuf(COLOURS.slice(0, 5)); return pick(`Find the ${chip(s.name)}`, `Find the ${s.name}!`, o.map((x, i) => ({ html: shapeSvg(x.id, cs[i].c), ok: x === s, label: x.name }))); } },
    colour: { n: 'Colour hunt', ic: '🎨', make() { const c = rnd(COLOURS), o = pickN(COLOURS, 2, [c]); return pick(`Find something ${chip(c.n)} ${swatch(c.c, 26)}`, `Find something ${c.n}!`, [{ html: rnd(c.things), ok: true }, ...o.map((x) => ({ html: rnd(x.things) }))], () => say(c.n)); } },
    holes: { n: 'Shape sorter', ic: '🧩', make() { const s = rnd(SHAPES), o = [s, ...pickN(SHAPES, 2, [s])]; const q = pick('Which hole does it fit?', 'Which hole does this shape fit?', o.map((x) => ({ html: shapeSvg(x.id, '', 80, true), ok: x === s, label: x.name })), () => say(s.name)); q.html = `<div class="stage-mini">${shapeSvg(s.id, s.color, 110)}</div>` + q.html; return q; } },
    mix: { n: 'Mix colours', ic: '🖌️', rounds: 3, make() { const [a, b, r] = rnd(MIXES), opts = [col(r), ...pickN(COLOURS.filter((x) => x.n !== r), 2)]; const q = pick(`${chip(a)} + ${chip(b)} makes…?`, `${a} and ${b} make…?`, opts.map((x) => ({ html: swatch(x.c, 70), ok: x.n === r, label: x.n })), () => { say(`${r}!`); const m = $('.mix-q'); if (m) { m.classList.add('done'); m.style.setProperty('--r', col(r).c); } }); q.html = `<div class="mix-q" style="--a:${col(a).c};--b:${col(b).c}"><span class="blob a"></span><span class="plus">+</span><span class="blob b"></span><span class="plus">=</span><span class="blob r">?</span></div>` + q.html; return q; } },
    paint: { n: 'Paint a picture', ic: '🖍️', free: paintToy },
  },
  patterns: {
    next: { n: 'What comes next?', ic: '🔁', make(w, a) { const [x, y] = rnd(PAIRS), z = rnd(PAIRS.flat().filter((e) => e !== x && e !== y)); const types = lvl(w, a) ? [[x, y], [x, x, y], [x, y, y], [x, y, z]] : [[x, y], [x, y]]; const unit = rnd(types), seq = range(0, 5).map((i) => unit[i % unit.length]), ans = unit[6 % unit.length]; const opts = [...new Set([ans, x, y, z])].slice(0, 3); const q = pick('What comes next?', 'What comes next?', opts.map((e) => ({ html: e, ok: e === ans })), () => { const h = $('.pat .q'); if (h) { h.textContent = ans; h.classList.remove('q'); } }); q.html = `<div class="pat">${seq.map((e) => `<span>${e}</span>`).join('')}<span class="q">?</span></div>` + q.html; return q; } },
    beads: { n: 'Bead necklace', ic: '📿', make() { const [c1, c2, c3] = pickN(BEADS, 3), unit = rnd([[c1, c2], [c1, c1, c2], [c1, c2, c3]]), seq = range(0, 7).map((i) => unit[i % unit.length]), hole = ri(2, 5), ans = seq[hole]; const opts = [...new Set([ans, c1, c2, c3])].slice(0, 3); const q = pick('Which bead is missing?', 'Which bead is missing?', opts.map((c) => ({ html: `<span class="bead big" style="background:${c}"></span>`, ok: c === ans })), () => { const h = $('.necklace .hole'); if (h) { h.style.background = ans; h.classList.remove('hole'); } }); q.html = `<div class="necklace">${seq.map((c, i) => `<span class="bead${i === hole ? ' hole' : ''}" style="${i === hole ? '' : `background:${c}`}"></span>`).join('')}</div>` + q.html; return q; } },
    odd: { n: 'Odd one out', ic: '🔍', make(w, a) { let same, diff; if (lvl(w, a)) { const groups = [['🍎', '🍌', '🍇', '🍓'], ['🐶', '🐱', '🐰', '🐻'], ['🚗', '🚌', '🚲', '🚂'], ['⚽', '🏀', '🎾', '🏐']]; const [g1, g2] = pickN(groups, 2); same = pickN(g1, 3); diff = rnd(g2); } else { const [e1, e2] = pickN(PAIRS.flat(), 2); same = [e1, e1, e1]; diff = e2; } return pick('Which one is different?', 'Which one is different?', [...same.map((e) => ({ html: e })), { html: diff, ok: true }]); } },
    size: { n: 'Small to big', ic: '📏', rounds: 3, make(w, a) { const e = rnd(['🐘', '🍎', '⭐', '🐟', '🌳', '🎈']), k = lvl(w, a) ? 4 : 3, sizes = [34, 54, 76, 98].slice(0, k); return orderQ('Tap from <b>smallest</b> to <b>biggest</b>', 'Tap from the smallest to the biggest!', sizes.map((s) => ({ html: `<span style="font-size:${s}px;line-height:1">${e}</span>` }))); } },
  },
  feelings: {
    faces: { n: 'How do I feel?', ic: '😊', make() { const [n, e] = rnd(FACES), o = pickN(FACES, 2, [FACES.find((f) => f[0] === n)]); return pick(`Find ${chip(n)}`, `Which face is ${n}?`, [{ html: e, ok: true, label: n }, ...o.map(([m, f]) => ({ html: f, label: m }))], () => say(n)); } },
    situ: { n: 'How would you feel?', ic: '💭', make() { const [t, e, f] = rnd(SITUATIONS), right = FACES.find((x) => x[0] === f), o = pickN(FACES, 2, [right]); const dot = /[.!?]$/.test(t) ? '' : '.'; const q = pick(`${esc(t)}${dot} How do you feel?`, `${t}${dot} How would you feel?`, [{ html: right[1], ok: true, label: f }, ...o.map(([m, x]) => ({ html: x, label: m }))], () => say(`${f}! It's okay to feel ${f}.`)); q.html = `<div class="stage-mini"><span class="wc-pic">${e}</span></div>` + q.html; return q; } },
    kind: { n: 'Kind or not kind?', ic: '💛', make() { const [t, e, k] = rnd(KIND); const q = pick(`${esc(t)}. Is that kind?`, `${t}. Is that kind?`, [{ html: '👍<small>kind</small>', ok: k, label: 'kind' }, { html: '👎<small>not kind</small>', ok: !k, label: 'not kind' }], () => say(k ? 'Yes! That is kind.' : 'Right, that is not kind.')); q.html = `<div class="stage-mini"><span class="wc-pic">${e}</span></div>` + q.html; return q; } },
    breathe: { n: 'Calm breathing', ic: '🎈', free: breatheToy },
  },
  myday: {
    morning: { n: 'What comes first?', ic: '🌅', rounds: 3, make() { const [name, steps] = rnd(ROUTINES); return orderQ(`${esc(name)}: tap in order`, `${name}. What comes first? Tap them in order.`, steps.map(([e, l]) => ({ html: `<span class="sq-pic">${e}</span><small>${esc(l)}</small>`, label: l })), true); } },
    daynight: { n: 'Day or night?', ic: '🌗', make() { const [e, t, dn] = rnd(DAYNIGHT); const q = pick(`${esc(t)}: day or night?`, `${t}. Day or night?`, [{ html: '☀️<small>day</small>', ok: dn === 'day', label: 'day' }, { html: '🌙<small>night</small>', ok: dn === 'night', label: 'night' }], () => say(dn)); q.html = `<div class="stage-mini"><span class="wc-pic">${e}</span></div>` + q.html; return q; } },
    healthy: { n: 'Healthy food', ic: '🥦', make() { return pick('Which food helps you <b>grow strong</b>?', 'Which food helps you grow strong?', [{ html: rnd(HEALTHY), ok: true }, ...pickN(TREATS, 2).map((t) => ({ html: t }))]); } },
    brush: { n: 'Brush your teeth', ic: '🪥', free: brushToy },
  },
  animals: {
    sounds: { n: 'Who says that?', ic: '🔊', make() { const [n, e, s] = rnd(SOUNDS), o = pickN(SOUNDS, 2, [SOUNDS.find((x) => x[0] === n)]); return pick(`Who says ${chip(esc(s))}?`, `Who says ${s}`, [{ html: e, ok: true, label: n }, ...o.map((x) => ({ html: x[1], label: x[0] }))], () => say(`The ${n} says ${s}`)); } },
    babies: { n: 'Mummy and baby', ic: '🐣', make() { const b = rnd(BABIES), o = pickN(BABIES, 2, [b]); const q = pick(`Who is the ${esc(b[0])}'s baby?`, `Who is the ${b[0]}'s baby?`, [{ html: b[3], ok: true, label: b[2] }, ...o.map((x) => ({ html: x[3], label: x[2] }))], () => say(`A baby ${b[0]} is a ${b[2]}!`)); q.html = `<div class="stage-mini"><span class="wc-pic">${b[1]}</span></div>` + q.html; return q; } },
    food: { n: 'Feed the animals', ic: '🥕', make() { const f = rnd(FOODS), o = pickN(FOODS, 2, [f]); const q = pick(`What does the ${esc(f[0])} eat?`, `What does the ${f[0]} eat?`, [{ html: f[2], ok: true }, ...o.map((x) => ({ html: x[2] }))], () => sfx.chomp()); q.html = `<div class="stage-mini"><span class="wc-pic">${f[1]}</span></div>` + q.html; return q; } },
    move: { n: 'Fly, swim or hop', ic: '🦋', make() { const [m, as] = rnd(MOVES), o = MOVES.filter((x) => x[0] !== m).map((x) => rnd(x[1])); return pick(`Which one can ${chip(m)}?`, `Which one can ${m}?`, [{ html: rnd(as), ok: true }, ...o.map((e) => ({ html: e }))]); } },
  },
  music: {
    xylo: { n: 'Xylophone', ic: '🎹', free: xyloToy },
    drums: { n: 'Drums', ic: '🥁', free: drumToy },
    simon: { n: 'Copy the music', ic: '🎶', rounds: 4, make: simonQ },
    draw: { n: 'Draw', ic: '✏️', free: drawToy },
  },
};

/* ---------- copy the music (memory game) ---------- */
const PADS = [['#FF6B5B', 262], ['#FCC419', 330], ['#20C997', 392], ['#4263EB', 523]];
function simonQ(w, a) {
  const len = (lvl(w, a) ? 3 : 2) + ri(0, 1), seq = range(1, len).map(() => ri(0, 3)); let at = 0, busy = true;
  const play = async () => { busy = true; await sleep(500); for (const i of seq) { const p = document.querySelector(`.pad[data-p="${i}"]`); if (!p) return; p.classList.add('lit'); tone(PADS[i][1], 0, 0.35, 'sine', 0.2); await sleep(450); p.classList.remove('lit'); await sleep(150); } busy = false; at = 0; };
  return { text: 'Listen, then copy the music!', say: () => { say('Listen, then copy!').then(play); },
    html: `<div class="pads">${PADS.map(([c], i) => `<button class="pad" data-p="${i}" style="--c:${c}" aria-label="Pad ${i + 1}"></button>`).join('')}</div>`,
    tap(e) {
      const p = e.target.closest('.pad'); if (!p || busy) return; const i = +p.dataset.p;
      p.classList.add('lit'); setTimeout(() => p.classList.remove('lit'), 250); tone(PADS[i][1], 0, 0.3, 'sine', 0.2);
      if (i === seq[at]) { at++; if (at >= seq.length) { busy = true; setTimeout(() => ok(), 300); } }
      else { bad(); at = 0; setTimeout(play, 900); }
    } };
}

/* ---------- free-play toys: each returns a cleanup function ---------- */
const PICTURES = [
  { name: 'fish', svg: '<path class="r" d="M20 50 Q45 18 75 40 Q86 48 75 60 Q45 82 20 50Z"/><path class="r" d="M74 50 L95 32 L92 50 L95 68Z"/><path class="r" d="M40 30 Q50 14 60 30Z"/><circle class="r" cx="32" cy="46" r="6"/><path class="r" d="M5 92 Q20 84 35 92 T65 92 T95 92 V100 H5Z"/>' },
  { name: 'house', svg: '<rect class="r" x="22" y="46" width="56" height="44"/><path class="r" d="M14 48 L50 18 L86 48Z"/><rect class="r" x="42" y="64" width="16" height="26"/><rect class="r" x="28" y="54" width="12" height="12"/><rect class="r" x="62" y="54" width="12" height="12"/><circle class="r" cx="88" cy="14" r="9"/><path class="r" d="M0 90 H100 V100 H0Z"/>' },
  { name: 'car', svg: '<path class="r" d="M10 66 V52 L24 50 L34 34 H66 L78 50 L92 54 V66Z"/><path class="r" d="M38 38 H50 V50 H30Z"/><path class="r" d="M54 38 H64 L72 50 H54Z"/><circle class="r" cx="28" cy="68" r="10"/><circle class="r" cx="74" cy="68" r="10"/><circle class="r" cx="14" cy="16" r="8"/><path class="r" d="M0 80 H100 V100 H0Z"/>' },
];
const PAINTS = ['#FF6B5B', '#FD7E14', '#FCC419', '#51CF66', '#339AF0', '#7048E8', '#F783AC', '#8D5A2B', '#FFFFFF', '#212529'];
function paintToy(box) {
  let cur = PAINTS[0]; const pic = rnd(PICTURES);
  box.innerHTML = `<div class="paint-wrap"><svg class="paint" viewBox="0 0 100 100" aria-label="Picture to colour">${pic.svg}</svg><div class="palette">${PAINTS.map((c, i) => `<button class="pal${i ? '' : ' on'}" data-c="${c}" style="background:${c}" aria-label="Colour ${i + 1}"></button>`).join('')}</div></div>`;
  box.onclick = (e) => { const p = e.target.closest('.pal'); if (p) { cur = p.dataset.c; box.querySelectorAll('.pal').forEach((x) => x.classList.toggle('on', x === p)); sfx.tap(); return; } const r = e.target.closest('.r'); if (r) { r.style.fill = cur; tone(500 + Math.random() * 300, 0, 0.08, 'sine', 0.08); } };
  say(`Colour the ${pic.name}! Pick a colour, then tap the picture.`);
  return () => { box.onclick = null; };
}
function breatheToy(box) {
  let alive = true;
  box.innerHTML = `<div class="breathe"><div class="balloon-b">${buddySVG(S.buddy, S.outfit, { label: false })}</div><p class="breathe-txt">Get ready…</p><p class="breathe-n"></p></div>`;
  const b = box.querySelector('.balloon-b'), t = box.querySelector('.breathe-txt'), n = box.querySelector('.breathe-n');
  (async () => {
    await say('Let\'s breathe slowly together. Breathe in through your nose, and out like blowing a candle.');
    for (let i = 1; i <= 4 && alive; i++) {
      n.textContent = `${i} of 4`; t.textContent = 'Breathe in…'; b.className = 'balloon-b grow'; say('Breathe in'); await sleep(4000); if (!alive) return;
      t.textContent = 'Breathe out…'; b.className = 'balloon-b shrink'; say('and out'); await sleep(4000);
    }
    if (alive) { t.textContent = 'Well done! Do you feel calm?'; say('Well done! Do you feel calm? Tap done.'); }
  })();
  return () => { alive = false; };
}
function brushToy(box) {
  const parts = [['top left', '↖️'], ['top right', '↗️'], ['bottom left', '↙️'], ['bottom right', '↘️']]; let alive = true, secs = 0;
  box.innerHTML = `<div class="brush"><div class="brush-ring" style="--p:0%"><span class="brush-face">😁🪥</span></div><p class="brush-part">Ready?</p><p class="brush-time"></p></div>`;
  const ring = box.querySelector('.brush-ring'), part = box.querySelector('.brush-part'), tm = box.querySelector('.brush-time');
  say('Get your toothbrush! Let\'s brush for one minute.');
  const iv = setInterval(() => {
    if (!alive) return; secs++; const z = Math.min(3, Math.floor((secs - 1) / 15));
    ring.style.setProperty('--p', Math.min(100, (secs / 60) * 100) + '%'); tm.textContent = `${Math.max(0, 60 - secs)} seconds`;
    if ((secs - 1) % 15 === 0 && secs <= 60) { part.textContent = `Brush the ${parts[z][0]} ${parts[z][1]}`; say(`Brush the ${parts[z][0]}!`); }
    if (secs % 3 === 0 && secs < 60) tone(660 + (secs % 6) * 40, 0, 0.08, 'sine', 0.05);
    if (secs === 60) { clearInterval(iv); part.textContent = 'Sparkly clean! ✨'; confetti(40); sfx.win(); say('Sparkly clean! Great brushing! Tap done.'); }
  }, 1000);
  return () => { alive = false; clearInterval(iv); };
}
const NOTES = [['C', 262, '#FF6B5B'], ['D', 294, '#FD7E14'], ['E', 330, '#FCC419'], ['F', 349, '#51CF66'], ['G', 392, '#20C997'], ['A', 440, '#339AF0'], ['B', 494, '#7048E8'], ['C', 523, '#E64980']];
const TWINKLE = [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0];
function xyloToy(box) {
  let alive = true;
  box.innerHTML = `<div class="xylo">${NOTES.map(([n, , c], i) => `<button class="xbar" data-i="${i}" style="--c:${c};--h:${100 - i * 6}%" aria-label="Note ${n}">${n}</button>`).join('')}</div><button class="chip-btn song-btn" data-song>${ICON.play}Play "Twinkle Twinkle"</button>`;
  const hit = (i) => { const b = box.querySelector(`.xbar[data-i="${i}"]`); if (!b) return; b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 220); tone(NOTES[i][1], 0, 0.6, 'sine', 0.22); tone(NOTES[i][1] * 2, 0, 0.3, 'sine', 0.05); };
  box.onpointerdown = (e) => { const b = e.target.closest('.xbar'); if (b) hit(+b.dataset.i); };
  box.onclick = async (e) => { if (!e.target.closest('[data-song]')) return; for (const i of TWINKLE) { if (!alive) return; if (i >= 0) hit(i); await sleep(i < 0 ? 300 : 420); } };
  say('Tap the bars to make music!');
  return () => { alive = false; box.onpointerdown = null; box.onclick = null; };
}
function drumToy(box) {
  const K = [['kick', '🥁', 'Boom', '#FF6B5B'], ['clap', '👏', 'Clap', '#FCC419'], ['hat', '🔔', 'Ting', '#20C997'], ['tom', '🪘', 'Dum', '#4263EB']];
  box.innerHTML = `<div class="drums">${K.map(([k, e, l, c]) => `<button class="drum" data-k="${k}" style="--c:${c}"><span>${e}</span><small>${l}</small></button>`).join('')}</div>`;
  box.onpointerdown = (e) => { const d = e.target.closest('.drum'); if (!d) return; drum(d.dataset.k); d.classList.add('lit'); setTimeout(() => d.classList.remove('lit'), 150); };
  say('Bang the drums!');
  return () => { box.onpointerdown = null; };
}
function drawToy(box) {
  const INKS = ['#212529', '#FF6B5B', '#FCC419', '#51CF66', '#339AF0', '#7048E8', '#F783AC'];
  box.innerHTML = `<div class="draw-wrap"><canvas class="draw" aria-label="Drawing paper"></canvas><div class="palette">${INKS.map((c, i) => `<button class="pal${i ? '' : ' on'}" data-c="${c}" style="background:${c}" aria-label="Pen colour ${i + 1}"></button>`).join('')}<button class="pal size" data-w="1" aria-label="Thin pen">•</button><button class="pal size" data-w="2" aria-label="Thick pen">●</button><button class="pal clear" data-clear aria-label="Clear the paper">${ICON.trash}</button></div></div>`;
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'); let ink = INKS[0], w = 8, last = null;
  const fit = () => { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; const img = cv.width ? ctx.getImageData(0, 0, cv.width, cv.height) : null; cv.width = r.width * d; cv.height = r.height * d; ctx.scale(d, d); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, r.width, r.height); if (img) ctx.putImageData(img, 0, 0); };
  const ro = new ResizeObserver(fit); ro.observe(cv);
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', (e) => { e.preventDefault(); cv.setPointerCapture(e.pointerId); last = pos(e); ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(last[0], last[1], w / 2, 0, 7); ctx.fill(); });
  cv.addEventListener('pointermove', (e) => { if (!last) return; const p = pos(e); ctx.strokeStyle = ink; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); last = p; });
  const up = () => { last = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  box.onclick = (e) => { const p = e.target.closest('.pal[data-c]'); if (p) { ink = p.dataset.c; box.querySelectorAll('.pal[data-c]').forEach((x) => x.classList.toggle('on', x === p)); sfx.tap(); } const s = e.target.closest('[data-w]'); if (s) { w = s.dataset.w === '1' ? 5 : 14; sfx.tap(); } if (e.target.closest('[data-clear]')) { const r = cv.getBoundingClientRect(); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, r.width, r.height); sfx.pop(); } };
  say('Draw anything you like!');
  return () => { ro.disconnect(); box.onclick = null; };
}

/* ---------- the free-play screen ---------- */
register('free', (root, { w, a, name }) => {
  const m = ACTS2[w][a];
  root.innerHTML = `<div class="screen free world-x">${topBar({ title: m.n, right: `<button class="btn-go sm" data-done>${ICON.check}Done</button>` })}<div class="free-box"></div></div>`;
  const stop = m.free(root.querySelector('.free-box'));
  onLeave(() => { stop && stop(); });
  root.querySelector('[data-done]').onclick = () => {
    stop && stop(); stopVoice(); recordAct(w, a, 3);
    const res = finish({ type: 'game', label: `${name} · ${m.n}`, icon: m.ic, s: 3 }, 2);
    showReward({ art: `<span class="reward-emoji">${m.ic}</span>`, stars: 3, ...res, buttons: [
      { icon: 'home', label: 'Back to games', fn: () => back() },
      { icon: 'again', label: 'Play again', primary: true, fn: () => go('free', { w, a, name }, { replace: true }) },
    ] });
  };
});
void sayPh;
