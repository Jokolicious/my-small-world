// App entry: welcome, home, the play-time limit, and offline support.
import { register, go, back, start, current } from './nav.js';
import { S, todayCount } from './store.js';
import { buddySVG, buddyFace, BUDDIES } from './buddies.js';
import { ICON, starPill, holdToOpen, bigBuddy, saveBackup, toast, closeOverlay } from './ui.js';
import { say, sayPh, VO, loadClips, sfx, stopVoice, unlockAudio } from './sound.js';
import { nextLesson } from './classes.js';
import { CLASS_LIST } from './content.js';
import { esc } from './util.js';
import './play.js';
import './book.js';
import './treasure.js';
import './me.js';
import './parent.js';

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };

/* ---------- welcome ---------- */
register('welcome', (root) => {
  const name = S.prof.name;
  root.innerHTML = `<div class="screen welcome">
    <div class="w-top">${S.prof.set ? '' : '<button class="gate" id="gate">Grown-ups:<br>hold to set up</button>'}</div>
    <div class="w-hero">
      <div class="w-bubble">${name ? `Hi ${esc(name)}!` : 'Hi there!'}<span>Tap me!</span></div>
      <button class="w-buddy" aria-label="Say hi to ${esc(BUDDIES[S.buddy].name)}">${buddySVG(S.buddy, S.outfit, { bg: true })}</button>
      <h1 class="w-title">My Small<br>World</h1>
    </div>
    <button class="btn-start" id="go">${ICON.play}Let's go!</button></div>`;
  const hi = () => { unlockAudio(); const b = root.querySelector('.w-buddy'); b.classList.remove('wave'); void b.offsetWidth; b.classList.add('wave'); sfx.blip(2); say(VO.hello ? [['', 'hello']] : `Hi ${name || 'friend'}! I'm ${BUDDIES[S.buddy].name}. Let's play!`); };
  root.querySelector('.w-buddy').onclick = hi;
  root.querySelector('#go').onclick = () => { sfx.tap(); go('home'); };
  const g = root.querySelector('#gate'); if (g) holdToOpen(g, () => go('parent'));
});

/* ---------- home ---------- */
register('home', (root) => {
  const lastC = S.lastClass || 'reading', nx = nextLesson(lastC) || nextLesson('reading') || nextLesson('maths') || nextLesson('mengaji');
  const nxName = nx ? `${CLASS_LIST.find((c) => c.id === nx.l.id.split(':')[0]).name} · ${nx.l.title}` : 'All done!';
  const tc = Math.min(3, todayCount());
  root.innerHTML = `<div class="screen home">
    <header class="h-top"><button class="h-face" data-go="me" aria-label="Me">${buddyFace(S.buddy, S.outfit, 46)}</button><div class="h-hi"><small>${greet()}</small><b>${esc(S.prof.name || 'Friend')}</b></div>${starPill()}<button class="gate small" id="gate" aria-label="Grown-ups: press and hold">${ICON.lock}<span>hold</span></button></header>
    <div class="h-cards">
      <button class="sec-card class" data-go="classes">
        <svg class="sec-art" viewBox="0 0 230 200" aria-hidden="true"><circle cx="140" cy="110" r="96" fill="#5C7CFA"/><path d="M115 150 Q80 132 44 140 V64 Q80 56 115 74Z" fill="#fff"/><path d="M115 150 Q150 132 186 140 V64 Q150 56 115 74Z" fill="#E7ECFF"/><path d="M115 74 V150" stroke="#BAC8FF" stroke-width="3"/><text x="78" y="112" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="26" font-weight="700" fill="#4263EB">Aa</text><text x="152" y="118" text-anchor="middle" font-family="'Noto Naskh Arabic', serif" font-size="34" font-weight="700" fill="#2F9E44">ب</text><circle cx="196" cy="40" r="16" fill="#FFD43B"/><text x="196" y="46" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="15" font-weight="700" fill="#1F2A44">1+1</text></svg>
        <span class="sec-name">Class</span><span class="sec-sub">Learn something new</span>
        <span class="sec-chip">${ICON.play}${esc(nxName)}</span>
      </button>
      <button class="sec-card play" data-go="playMap">
        <svg class="sec-art" viewBox="0 0 230 200" aria-hidden="true"><circle cx="140" cy="110" r="96" fill="#FF8A7A"/><rect x="60" y="112" width="52" height="52" rx="10" fill="#FFD43B"/><text x="86" y="148" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="28" font-weight="700" fill="#1F2A44">A</text><rect x="116" y="112" width="52" height="52" rx="10" fill="#51CF66"/><text x="142" y="148" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="28" font-weight="700" fill="#fff">2</text><rect x="88" y="56" width="52" height="52" rx="10" fill="#4DABF7"/><path d="M114 70 L126 92 H102Z" fill="#fff"/><circle cx="196" cy="140" r="22" fill="#fff"/><path d="M174 140 Q196 128 218 140 M196 118 Q186 140 196 162" stroke="#FF6B5B" stroke-width="3" fill="none"/></svg>
        <span class="sec-name">Play</span><span class="sec-sub">Games that help you grow</span>
        <span class="sec-chip"><span class="goal-dots">${[0, 1, 2].map((i) => `<i class="${i < tc ? 'on' : ''}"></i>`).join('')}</span>${tc >= 3 ? 'Goal done today!' : `Today's goal ${tc} of 3`}</span>
      </button>
    </div>
    <button class="save-row" data-save>${ICON.save}<span><b>All saved</b><small>Progress is kept on this phone. Tap to save a backup.</small></span></button>
    <nav class="tabbar" aria-label="Main"><button class="on" aria-current="page">${ICON.home}<span>Home</span></button><button data-go="book">${ICON.book}<span>Book</span></button><button data-go="treasure">${ICON.chest}<span>Treasure</span></button><button data-go="me">${ICON.me}<span>Me</span></button></nav></div>`;
  root.querySelector('.home').onclick = (e) => { if (e.target.closest('[data-save]')) { sfx.tap(); openSave(); return; } const b = e.target.closest('[data-go]'); if (!b) return; sfx.tap(); const to = b.dataset.go; if (to === 'classes') say('Class!'); if (to === 'playMap') say('Play!'); go(to); };
  holdToOpen(root.querySelector('#gate'), () => go('parent'));
});

function openSave() {
  const ov = document.getElementById('overlay');
  const when = S.hist[0] ? new Date(S.hist[0].t).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' }) : '';
  ov.innerHTML = `<div class="sheet save-sheet" role="dialog" aria-label="Save"><span class="save-big">${ICON.save}</span><h2>All saved!</h2><p>Every star, sticker and lesson is saved on this phone automatically${when ? `. Last played: ${when}` : ''}.</p><p class="muted">A backup file keeps it safe if the phone is changed or Chrome/Safari data is cleared. Restore it in Grown-ups › Settings.</p><div class="rbtns"><button class="btn-ghost sm" data-x>Close</button><button class="btn-primary sm" data-bk>Save backup file</button></div></div>`;
  ov.hidden = false;
  ov.onclick = async (e) => { if (e.target.closest('[data-x]') || e.target === ov) closeOverlay(); else if (e.target.closest('[data-bk]')) { const r = await saveBackup(); closeOverlay(); if (r !== 'cancelled') toast('Backup saved'); } };
}

/* ---------- back buttons ---------- */
document.addEventListener('click', (e) => { if (e.target.closest('[data-act="back"],[data-act="close"]')) { sfx.tap(); back(); } });

/* ---------- play-time limit ---------- */
let played = 0;
const PLAYING = ['classes', 'classPath', 'lesson', 'playMap', 'world', 'tracePick', 'trace', 'game'];
setInterval(() => {
  const ov = document.getElementById('overlay');
  if (document.hidden || !S.set.limit || ov.dataset.brk) return;
  if (!PLAYING.includes(current().name)) return;
  played += 5;
  if (played >= S.set.limit * 60) {
    stopVoice(); ov.dataset.brk = '1';
    ov.innerHTML = `<div class="sheet brk">${bigBuddy(200)}<h2>Time for a break!</h2><p>Great playing today. See you soon!</p><button class="gate wide" id="brkGate">Grown-ups: hold to keep playing</button></div>`; ov.hidden = false;
    sayPh('break');
    holdToOpen(document.getElementById('brkGate'), () => { played = 0; delete ov.dataset.brk; ov.hidden = true; ov.innerHTML = ''; });
  }
}, 5000);

/* ---------- start ---------- */
loadClips();
start('welcome');
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
