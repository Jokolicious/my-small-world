// TREASURE: spend stars on rewards set by a grown-up, or hatch a mystery egg.
import { register, refresh } from './nav.js';
import { S, save } from './store.js';
import { BUDDIES, BUDDY_ORDER, buddySVG, EGG_SVG, ITEMS } from './buddies.js';
import { topBar, ICON, REWARD_ICONS, confetti, closeOverlay } from './ui.js';
import { say, sfx } from './sound.js';
import { checkTrophies } from './progress.js';
import { esc, rnd } from './util.js';

const CHEST = '<svg viewBox="0 0 120 96" aria-hidden="true"><ellipse cx="60" cy="60" rx="56" ry="34" fill="#FFC93C" opacity=".3"/><path d="M14 34 Q14 6 60 6 Q106 6 106 34 L100 40 Q100 16 60 16 Q20 16 20 40Z" fill="#E0954A"/><rect x="14" y="44" width="92" height="46" rx="8" fill="#C77B32"/><rect x="14" y="44" width="92" height="10" fill="#FFC93C"/><rect x="52" y="50" width="16" height="18" rx="3" fill="#FFC93C"/><g fill="#FFE27A"><circle cx="38" cy="40" r="8"/><circle cx="56" cy="34" r="9"/><circle cx="76" cy="38" r="8"/></g></svg>';

register('treasure', (root) => {
  const pending = (rid) => S.requests.find((r) => r.rid === rid && r.status === 'pending');
  const locked = BUDDY_ORDER.filter((b) => !S.owned.buddies.includes(b));
  const egg = S.set.egg || 30;
  root.innerHTML = `<div class="screen treasure-bg">
    <div class="band" style="--band:#7048E8">${topBar({ title: 'My Treasure', dark: true })}
      <div class="wallet">${CHEST}<div><small>${S.prof.name ? esc(S.prof.name) + ' has' : 'You have'}</small><span class="wallet-n">${ICON.star}<b>${S.stars}</b></span><small>stars to spend</small></div></div></div>
    <div class="list">
      ${S.rewards.length ? '' : '<p class="empty">No rewards yet. A grown-up can add some in Grown-ups › Rewards.</p>'}
      ${S.rewards.map((r) => { const p = pending(r.id), can = S.stars >= r.cost; return `<div class="rw">
        <span class="rw-ic">${REWARD_ICONS[r.icon] || REWARD_ICONS.gift}</span>
        <div class="rw-txt"><b>${esc(r.name)}</b>${can || p ? `<small>${r.cost} stars</small>` : `<span class="mini-bar"><i style="width:${Math.min(100, Math.round((S.stars / r.cost) * 100))}%;background:#FFC93C"></i></span><small>${S.stars} / ${r.cost}${r.cost - S.stars <= 5 ? ` · just ${r.cost - S.stars} more!` : ''}</small>`}</div>
        ${p ? '<span class="rw-wait">Asking a<br>grown-up…</span>' : can ? `<button class="btn-go sm" data-want="${r.id}">I want it!</button>` : ''}</div>`; }).join('')}
      <div class="rw egg-card">
        <span class="rw-ic egg">${EGG_SVG()}</span>
        <div class="rw-txt"><b>Mystery egg</b><small>${locked.length ? `${egg} stars · a new buddy is inside!` : `${egg} stars · a surprise outfit!`}</small></div>
        ${S.stars >= egg ? '<button class="btn-sun sm" data-egg>Hatch!</button>' : `<small class="rw-need">${egg - S.stars} more</small>`}
      </div>
    </div></div>`;
  root.querySelector('.list').onclick = (e) => {
    const w = e.target.closest('[data-want]');
    if (w) { const r = S.rewards.find((x) => x.id === w.dataset.want); if (!r || S.stars < r.cost) return; S.stars -= r.cost; S.requests.unshift({ id: 'q' + Date.now(), rid: r.id, name: r.name, cost: r.cost, t: Date.now(), status: 'pending' }); save(); sfx.win(); confetti(30); say(`Yay! Ask a grown-up for your ${r.name}!`); refresh(); return; }
    if (e.target.closest('[data-egg]')) hatch();
  };
  function hatch() {
    if (S.stars < egg) return;
    S.stars -= egg; let prize, html;
    if (locked.length) { prize = locked[0]; S.owned.buddies.push(prize); html = `${buddySVG(prize, {}, { size: 200 })}<h2>Meet ${BUDDIES[prize].name}!</h2><p>${esc(BUDDIES[prize].likes)}</p><div class="rbtns"><button class="btn-ghost" data-close>Later</button><button class="btn-go" data-use="${prize}">Be my buddy!</button></div>`; }
    else { const all = ['hat', 'eyes', 'neck', 'bg'].flatMap((c) => ITEMS[c].filter((i) => i.cost && !S.owned.items.includes(c + ':' + i.id)).map((i) => [c, i])); const pick = all.length ? rnd(all) : null; if (pick) S.owned.items.push(pick[0] + ':' + pick[1].id); html = `<div class="reward-emoji">🎁</div><h2>${pick ? `You got the ${esc(pick[1].name)}!` : 'You have everything!'}</h2><p>Wear it in Me › Dress up.</p><div class="rbtns"><button class="btn-go" data-close>Yay!</button></div>`; }
    save();
    const ov = document.getElementById('overlay');
    ov.innerHTML = `<div class="sheet hatch"><div class="egg-anim">${EGG_SVG()}</div><div class="hatch-out" hidden>${html}</div></div>`; ov.hidden = false;
    sfx.tap(); say('Something is hatching!');
    setTimeout(() => { ov.querySelector('.egg-anim').classList.add('crack'); sfx.pop(); }, 1400);
    setTimeout(() => { ov.querySelector('.egg-anim').hidden = true; ov.querySelector('.hatch-out').hidden = false; confetti(70); sfx.win(); say(prize ? `Meet ${BUDDIES[prize].name}!` : 'A surprise!'); checkTrophies(); }, 1900);
    ov.onclick = (e) => { const u = e.target.closest('[data-use]'); if (u) { S.buddy = u.dataset.use; save(); } if (u || e.target.closest('[data-close]')) { closeOverlay(); refresh(); } };
  }
});
