// ME: pick a buddy and dress them up. Some items cost stars.
import { register, refresh } from './nav.js';
import { S, save } from './store.js';
import { BUDDIES, BUDDY_ORDER, ITEMS, buddySVG, buddyFace, EGG_SVG, itemById } from './buddies.js';
import { topBar, starPill, ICON, confetti } from './ui.js';
import { say, sfx } from './sound.js';
import { checkTrophies } from './progress.js';
import { esc } from './util.js';

const CATS = [['buddy', 'Buddy'], ['hat', 'Hats'], ['eyes', 'Glasses'], ['neck', 'Neck'], ['bg', 'Colours']];
let cat = 'buddy', offer = null;
const owns = (c, it) => !it.cost || S.owned.items.includes(c + ':' + it.id);
const preview = (c, it) => {
  if (c === 'bg') return `<span class="swatch" style="background:${it.fill}"></span>`;
  const vb = c === 'hat' ? '-28 -40 56 48' : c === 'eyes' ? '-24 -14 48 28' : '-38 -8 76 56';
  return `<svg viewBox="${vb}" aria-hidden="true">${it.svg(c === 'eyes' ? 24 : 0)}</svg>`;
};

register('me', (root) => {
  const b = BUDDIES[S.buddy];
  let grid = '';
  if (cat === 'buddy') grid = BUDDY_ORDER.map((k) => S.owned.buddies.includes(k) ? `<button class="it${S.buddy === k ? ' on' : ''}" data-buddy="${k}"><span class="it-art">${buddyFace(k, {}, 64)}</span><small>${BUDDIES[k].name}</small></button>` : `<button class="it locked" data-egg="${k}"><span class="it-art">${EGG_SVG()}</span><small>In an egg</small></button>`).join('');
  else grid = (cat === 'bg' ? '' : `<button class="it${!S.outfit[cat] ? ' on' : ''}" data-none><span class="it-art none">${ICON.close}</span><small>None</small></button>`) + ITEMS[cat].map((it) => { const have = owns(cat, it); return `<button class="it${S.outfit[cat] === it.id ? ' on' : ''}${have ? '' : ' locked'}" data-item="${it.id}"><span class="it-art">${preview(cat, it)}</span><small>${have ? esc(it.name) : `${ICON.star}${it.cost}`}</small></button>`; }).join('');
  root.innerHTML = `<div class="screen me-bg">${topBar({ title: 'This is me!', right: starPill() })}
    <div class="me-stage"><div class="me-buddy">${buddySVG(S.buddy, S.outfit, { bg: true, size: 230 })}</div><div class="me-name"><b>${esc(b.name)}</b><small>${esc(b.likes)}</small></div></div>
    <div class="cats" role="tablist">${CATS.map(([k, l]) => `<button role="tab" aria-selected="${cat === k}" class="${cat === k ? 'on' : ''}" data-cat="${k}">${l}</button>`).join('')}</div>
    ${offer ? `<div class="offer"><span>Get the <b>${esc(offer.it.name)}</b> for ${ICON.star}${offer.it.cost}?</span><button class="btn-ghost sm" data-offer="no">No</button><button class="btn-go sm" data-offer="yes">Yes!</button></div>` : ''}
    <div class="items">${grid}</div></div>`;
  root.querySelector('.screen').onclick = (e) => {
    const t = e.target;
    const c = t.closest('[data-cat]'); if (c) { cat = c.dataset.cat; offer = null; sfx.tap(); refresh(); return; }
    const o = t.closest('[data-offer]');
    if (o) { if (o.dataset.offer === 'yes' && S.stars >= offer.it.cost) { S.stars -= offer.it.cost; S.owned.items.push(offer.c + ':' + offer.it.id); S.outfit[offer.c] = offer.it.id; save(); confetti(30); sfx.win(); say(`You got the ${offer.it.name}!`); checkTrophies(); } offer = null; refresh(); return; }
    const bd = t.closest('[data-buddy]'); if (bd) { S.buddy = bd.dataset.buddy; save(); sfx.blip(1); say(`Hi! I'm ${BUDDIES[S.buddy].name}!`); refresh(); return; }
    if (t.closest('[data-egg]')) { sfx.boop(); say('Hatch a mystery egg in the treasure chest!'); return; }
    if (t.closest('[data-none]')) { S.outfit[cat] = ''; save(); sfx.tap(); refresh(); return; }
    const it = t.closest('[data-item]');
    if (it) {
      const item = itemById(cat, it.dataset.item);
      if (owns(cat, item)) { S.outfit[cat] = S.outfit[cat] === item.id && cat !== 'bg' ? '' : item.id; save(); sfx.blip(2); say(item.name); checkTrophies(); offer = null; refresh(); }
      else if (S.stars >= item.cost) { offer = { c: cat, it: item }; sfx.tap(); say(`Get the ${item.name}?`); refresh(); }
      else { sfx.boop(); say(`You need ${item.cost - S.stars} more stars!`); }
    }
  };
});
export function resetMeTab() { cat = 'buddy'; offer = null; }
