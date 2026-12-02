// Shared building blocks: icons, header, buddy speech bubble, reward pop-up, confetti, hold-to-open buttons.
import { S } from './store.js';
import { buddySVG, buddyFace } from './buddies.js';
import { sfx, bigCheer, stopVoice } from './sound.js';
import { esc } from './util.js';

const P = (d, w = 2.6, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const ICON = {
  back: `<svg viewBox="0 0 24 24">${P('M15 4 7 12l8 8', 3.2)}</svg>`,
  close: `<svg viewBox="0 0 24 24">${P('M6 6l12 12M18 6 6 18', 3)}</svg>`,
  next: `<svg viewBox="0 0 24 24">${P('M9 4l8 8-8 8', 3.2)}</svg>`,
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  home: `<svg viewBox="0 0 24 24">${P('M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5', 2.4)}</svg>`,
  book: `<svg viewBox="0 0 24 24">${P('M12 6 Q8 3.5 3 4.5 V19 Q8 18 12 20 Q16 18 21 19 V4.5 Q16 3.5 12 6Z M12 6 V20', 2.2)}</svg>`,
  chest: `<svg viewBox="0 0 24 24">${P('M3 11 Q3 4 12 4 Q21 4 21 11 V20 H3Z M3 11 H21 M10.5 11 V15 H13.5 V11', 2.2)}</svg>`,
  me: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9.2" cy="10.5" r="1.3" fill="currentColor"/><circle cx="14.8" cy="10.5" r="1.3" fill="currentColor"/>${P('M8.8 14.2 Q12 17 15.2 14.2', 2)}</svg>`,
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FFC93C" stroke="#E0A51C" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  lock: '<svg viewBox="0 0 18 20"><rect x="2" y="9" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M5 9 V6 a4 4 0 0 1 8 0 V9" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
  check: `<svg viewBox="0 0 24 24">${P('M5 12.5l4.5 4.5L19 7.5', 3.2)}</svg>`,
  again: `<svg viewBox="0 0 24 24">${P('M19 12a7 7 0 1 1-2.1-5', 3)}${P('M18 2.5v5h-5', 3)}</svg>`,
  bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="#FFC93C" stroke="#1F2A44" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  mic: `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/>${P('M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21', 2.2)}</svg>`,
  stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg>',
  upload: `<svg viewBox="0 0 24 24">${P('M12 16V4M7 9l5-5 5 5M4 16v4h16v-4', 2.2)}</svg>`,
  trash: `<svg viewBox="0 0 24 24">${P('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', 2.2)}</svg>`,
  save: `<svg viewBox="0 0 24 24">${P('M7 18.5h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.6 4.5 4.5 0 0 0 7 18.5z', 2.2)}${P('M9.5 13.5l2 2 3.5-3.5', 2.2)}</svg>`,
};

export const starPill = () => `<span class="pill-star" aria-label="${S.stars} stars">${ICON.star}<b>${S.stars}</b></span>`;

// Standard top bar. left: 'back' | 'close' | 'none'
export function topBar({ title = '', left = 'back', right = '', dark = false } = {}) {
  const btn = left === 'none' ? '' : `<button class="round${dark ? ' on-dark' : ''}" data-act="${left}" aria-label="${left === 'close' ? 'Close' : 'Back'}">${ICON[left]}</button>`;
  return `<header class="bar">${btn}<h1 class="bar-title">${esc(title)}</h1>${right}</header>`;
}

// The buddy saying an instruction, with a big replay button inside the bubble.
export function promptBubble(html, { id = 'prompt' } = {}) {
  return `<div class="prompt" id="${id}"><span class="prompt-face">${buddyFace(S.buddy, S.outfit, 64)}</span><div class="prompt-bubble"><div class="prompt-text">${html}</div><button class="hear" data-act="hear" aria-label="Hear it again">${ICON.speaker}</button></div></div>`;
}

export const stars = (n, cls = 'st') => `<span class="${cls}" aria-label="${n} of 3 stars">${'<i class="on">★</i>'.repeat(n)}${'<i>★</i>'.repeat(3 - n)}</span>`;

export function confetti(n = 50) {
  const c = ['#FF6B5B', '#FFC93C', '#20C997', '#4263EB', '#9775FA', '#51CF66'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i'); d.className = 'cf';
    d.style.left = Math.random() * 100 + 'vw'; d.style.background = c[i % c.length];
    d.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); d.style.animationDelay = Math.random() * 0.5 + 's';
    document.body.appendChild(d); setTimeout(() => d.remove(), 2800);
  }
}

export function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2200); setTimeout(() => t.remove(), 2700);
}

// Pop-up shown after a lesson or game. buttons: [{icon, label, fn, primary}]
export function showReward({ art, stars: st = 3, gained = 0, bonus = 0, trophies = [], title = 'Well done!', buttons = [], home = '' }) {
  stopVoice();
  const ov = document.getElementById('overlay');
  ov.innerHTML = `<div class="sheet reward" role="dialog" aria-label="${esc(title)}">
    <div class="reward-art">${art}</div>
    <h2>${esc(title)}</h2>
    ${stars(st, 'rstars')}
    <div class="gain">${ICON.star}<span>+${gained}${bonus ? ` and +${bonus} for today's goal!` : ''}</span></div>
    ${trophies.map((t) => `<div class="new-trophy">New trophy: <b>${esc(t)}</b></div>`).join('')}
    ${home ? `<div class="home-idea"><b>Try at home</b>${esc(home)}</div>` : ''}
    <div class="rbtns">${buttons.map((b, i) => `<button class="${b.primary ? 'btn-primary' : 'round big'}" data-i="${i}" aria-label="${esc(b.label)}">${ICON[b.icon] || ''}${b.primary ? esc(b.label) : ''}</button>`).join('')}</div>
  </div>`;
  ov.hidden = false;
  ov.onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; ov.hidden = true; ov.innerHTML = ''; buttons[+b.dataset.i].fn(); };
  confetti(60); sfx.win(); setTimeout(bigCheer, 450);
}
export function closeOverlay() { const ov = document.getElementById('overlay'); ov.hidden = true; ov.innerHTML = ''; ov.onclick = null; }

// Press-and-hold so little fingers can't open grown-up things by accident.
export function holdToOpen(el, fn, ms = 1800) {
  let t = null;
  const stop = () => { clearTimeout(t); el.classList.remove('holding'); };
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.classList.add('holding'); el.style.setProperty('--hold', ms + 'ms'); t = setTimeout(() => { stop(); fn(); }, ms); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => el.addEventListener(ev, stop));
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

export const bigBuddy = (size) => buddySVG(S.buddy, S.outfit, { size });

// Save a backup file. Uses the phone's share sheet when it can (works well on iPhone and Android), else a download.
export async function saveBackup() {
  const data = JSON.stringify({ app: 'my-small-world', v: 1, saved: new Date().toISOString(), state: S });
  const d = new Date(), name = `my-small-world-backup-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}.json`;
  try {
    const file = new File([data], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'My Small World backup' }); return 'shared'; }
  } catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); return 'downloaded';
}

// Reward picture icons the grown-up can choose from.
export const REWARD_ICONS = {
  book: '<svg viewBox="0 0 44 38"><path d="M22 6 Q13 2 4 4 V32 Q13 30 22 34 Q31 30 40 32 V4 Q31 2 22 6Z" fill="#4263EB"/><path d="M22 6 V34" stroke="#fff" stroke-width="2"/></svg>',
  icecream: '<svg viewBox="0 0 40 44"><path d="M10 18 L20 42 L30 18Z" fill="#E0954A"/><circle cx="14" cy="15" r="8" fill="#FF9AB0"/><circle cx="26" cy="15" r="8" fill="#FFF3D6"/><circle cx="20" cy="9" r="8" fill="#B07AF0"/></svg>',
  tree: '<svg viewBox="0 0 44 44"><rect x="19" y="26" width="6" height="14" rx="2" fill="#9C5C22"/><circle cx="22" cy="18" r="13" fill="#51CF66"/><circle cx="14" cy="24" r="8" fill="#2F9E44"/><circle cx="31" cy="24" r="7" fill="#2F9E44"/></svg>',
  gift: '<svg viewBox="0 0 44 44"><rect x="6" y="16" width="32" height="24" rx="3" fill="#FF6B5B"/><rect x="4" y="12" width="36" height="8" rx="2" fill="#FA5252"/><rect x="19" y="12" width="6" height="28" fill="#FFC93C"/><path d="M22 12 Q14 2 10 8 Q10 12 22 12 Q34 12 34 8 Q30 2 22 12Z" fill="#FFC93C"/></svg>',
  car: '<svg viewBox="0 0 46 32"><path d="M4 22 V14 L12 6 H30 L38 14 H42 V22Z" fill="#FF6B5B"/><path d="M14 8 H28 L34 14 H14Z" fill="#BDE7FF"/><circle cx="13" cy="24" r="6" fill="#1F2A44"/><circle cx="34" cy="24" r="6" fill="#1F2A44"/></svg>',
  cake: '<svg viewBox="0 0 44 44"><rect x="8" y="22" width="28" height="16" rx="3" fill="#FFC9C9"/><rect x="8" y="22" width="28" height="5" fill="#FF8FAB"/><rect x="20" y="10" width="4" height="12" fill="#74C0FC"/><path d="M22 4 Q25 8 22 10 Q19 8 22 4Z" fill="#FFC93C"/></svg>',
  screen: '<svg viewBox="0 0 44 40"><rect x="4" y="4" width="36" height="24" rx="3" fill="#1F2A44"/><rect x="8" y="8" width="28" height="16" rx="1.5" fill="#74C0FC"/><rect x="16" y="30" width="12" height="4" fill="#495057"/><rect x="12" y="34" width="20" height="3" rx="1.5" fill="#495057"/></svg>',
  ball: '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="17" fill="#fff" stroke="#1F2A44" stroke-width="2"/><path d="M22 14 L29 19 L26 27 H18 L15 19Z" fill="#1F2A44"/></svg>',
};
