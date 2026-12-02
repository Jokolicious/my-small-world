// GROWN-UPS area: progress, rewards, voice and settings.
import { register, refresh, onLeave } from './nav.js';
import { S, save, DEF, replaceState } from './store.js';
import { READING, HIJAIYAH, NUMBERS, LETTERS, CLASS_LIST } from './content.js';
import { classProgress } from './classes.js';
import { MALAY_WORDS } from './lessons.js';
import { TROPHIES } from './progress.js';
import { topBar, ICON, REWARD_ICONS, stars, toast, saveBackup } from './ui.js';
import { say, VO, VOICES, onVoices, curVoice, putClip, delClip, canRecord, startRecording, storageOK, PHRASES, stopVoice } from './sound.js';
import { esc } from './util.js';

let tab = 'progress', editing = null, rec = null, openGroup = 'phrases';
const TABS = [['progress', 'Progress'], ['rewards', 'Rewards'], ['voice', 'Voice'], ['settings', 'Settings']];

const SOUND_HINT = { s: 'sss, like a snake', a: 'short "a", as in apple', t: 'a quick "t" (no "uh")', p: 'a quick puff "p"', i: 'short "i", as in insect', n: 'nnn', m: 'mmm, like "yummy"', d: 'a quick "d"', g: 'a quick "g", as in goat', o: 'short "o", as in octopus', c: 'a quick "k" sound', k: 'a quick "k" sound', e: 'short "e", as in egg', u: 'short "u", as in up', r: 'rrr, like a little growl', h: 'a soft breath "h"', b: 'a quick "b"', f: 'fff, like a cat hissing', l: 'lll', j: 'a quick "j"', v: 'vvv, like a buzz', w: 'a quick "w"', x: '"ks", like the end of fox', y: 'a quick "y", as in yo-yo', z: 'zzz, like a bee', q: '"kw", as in queen' };
const VOICE_GROUPS = [
  ['phrases', 'Cheers and prompts', PHRASES.map(([k, t]) => [k, t, t])],
  ['mengaji', "Mengaji sounds (Iqra')", HIJAIYAH.map((h) => ['I:' + h.id, `${h.fg}  ${h.snd}`, `"${h.snd}" (huruf ${h.name} with fathah)`, h.alt])],
  ['malay', 'Bahasa Malaysia words', MALAY_WORDS.map(([w, en]) => ['BM:' + w, w, `${w} (${en})`, w])],
  ['reading', 'Reading letter sounds', READING.map((r) => ['R:' + r.id, r.g, `${SOUND_HINT[r.id] || r.snd} (the sound, not the name)`, `${r.g.toUpperCase()}, as in ${r.words[0][0]}.`])],
  ['numbers', 'Numbers', NUMBERS.map((n) => [n.k, n.g, n.say])],
  ['letters', 'Play: letters', LETTERS.map((l) => [l.k, l.g, l.say])],
];
const partsFor = (k) => { const t = textFor(k); if (k.startsWith('BM:')) return [[k.slice(3), k, 'ms', k.slice(3)]]; if (k.startsWith('I:')) { const h = HIJAIYAH.find((x) => 'I:' + x.id === k); return [[h.fg, k, 'ar', h.alt]]; } return [[t, k]]; };
const textFor = (k) => { for (const [, , rows] of VOICE_GROUPS) { const r = rows.find((x) => x[0] === k); if (r) return r[3] || r[2]; } return ''; };

function progressTab() {
  const today = new Date().toDateString();
  const todayN = S.hist.filter((h) => new Date(h.t).toDateString() === today).length;
  return `<div class="pc"><h3>At a glance</h3><div class="kpis"><div><b>${todayN}</b><small>played today</small></div><div><b>${S.earned}</b><small>stars earned</small></div><div><b>${Object.keys(S.trophies).length}/${TROPHIES.length}</b><small>trophies</small></div></div></div>
  <div class="pc"><h3>Class</h3>${CLASS_LIST.map((c) => { const [d, t] = classProgress(c.id); return `<div class="prow"><span>${c.name}</span><span class="mini-bar"><i style="width:${Math.round((d / t) * 100)}%;background:${c.bar}"></i></span><small>${d}/${t}</small></div>`; }).join('')}</div>
  <div class="pc"><h3>Play</h3><div class="prow"><span>Letters traced</span><small>${LETTERS.filter((l) => S.trace['abc:' + l.g]).length}/26</small></div><div class="prow"><span>Numbers traced</span><small>${NUMBERS.filter((n) => S.trace['num:' + n.g]).length}/10</small></div><div class="prow"><span>Games played</span><small>${Object.values(S.acts).reduce((s, r) => s + (r.plays || 0), 0)}</small></div></div>
  <div class="pc"><h3>Recent activity</h3>${S.hist.length ? S.hist.slice(0, 15).map((h) => `<div class="prow"><span>${esc(h.label)}<small class="sub">${new Date(h.t).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })}</small></span>${stars(h.s || 0)}</div>`).join('') : '<p class="muted">Nothing yet.</p>'}</div>`;
}

function rewardsTab() {
  const pend = S.requests.filter((r) => r.status === 'pending'), past = S.requests.filter((r) => r.status !== 'pending').slice(0, 5);
  const iconPick = (sel, name) => `<div class="icon-pick">${Object.keys(REWARD_ICONS).map((k) => `<label class="ip${sel === k ? ' on' : ''}"><input type="radio" name="${name}" value="${k}" ${sel === k ? 'checked' : ''}>${REWARD_ICONS[k]}</label>`).join('')}</div>`;
  return `${pend.map((r) => `<div class="pc ask"><b>${esc(S.prof.name || 'Your child')} asked for: ${esc(r.name)}</b><small class="sub">${r.cost} stars · ${new Date(r.t).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })}</small><div class="row"><button class="sb pri" data-give="${r.id}">Give it</button><button class="sb" data-decline="${r.id}">Not today (refund stars)</button></div></div>`).join('')}
  <div class="pc"><h3>Rewards he can earn</h3><p class="muted">Star balance: ${S.stars}. He earns 1–3 stars a game, more for new lessons, and +5 for 3 activities in a day.</p>
  ${S.rewards.map((r) => editing === r.id ? `<form class="rw-edit" data-save="${r.id}"><label>Name<input name="name" value="${esc(r.name)}" maxlength="40" required></label><label>Stars<input name="cost" type="number" min="1" max="999" value="${r.cost}" required></label>${iconPick(r.icon, 'icon')}<div class="row"><button class="sb pri">Save</button><button type="button" class="sb" data-cancel>Cancel</button><button type="button" class="sb warn" data-del="${r.id}">Delete</button></div></form>` : `<div class="prow"><span class="rw-mini">${REWARD_ICONS[r.icon] || ''}</span><span class="grow">${esc(r.name)}</span><small>${r.cost} ★</small><button class="sb" data-edit="${r.id}">Edit</button></div>`).join('')}</div>
  <form class="pc" data-add><h3>Add a reward</h3><div class="row2"><label>What is it?<input name="name" placeholder="e.g. Pick dinner" maxlength="40" required></label><label>Stars<input name="cost" type="number" min="1" max="999" value="15" required></label></div>${iconPick('gift', 'icon')}<button class="sb pri">Add reward</button></form>
  <div class="pc"><h3>Mystery egg price</h3><div class="row">${[20, 30, 40, 60].map((n) => `<button class="sb${S.set.egg === n ? ' on' : ''}" data-egg="${n}">${n} ★</button>`).join('')}</div></div>
  ${past.length ? `<div class="pc"><h3>Past requests</h3>${past.map((r) => `<div class="prow"><span class="grow">${esc(r.name)}</span><small>${r.status === 'given' ? 'Given' : 'Refunded'}</small></div>`).join('')}</div>` : ''}`;
}

function voiceTab() {
  const cv = curVoice();
  return `<div class="pc"><h3>Built-in voice</h3><p class="muted">Free voices already on the phone, used for anything you haven't recorded.</p>
    <div class="row"><select id="voiceSel" class="sel">${VOICES.length ? VOICES.map((v) => `<option ${cv && v.name === cv.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option>Default voice</option>'}</select><button class="sb pri" data-test>Test</button></div>
    <div class="row"><span>Speed</span><input type="range" id="rate" min="0.6" max="1.1" step="0.05" value="${S.set.rate}"><span id="rateV">${S.set.rate}×</span></div>
    <p class="muted">Better voices: Android Settings › Accessibility › Text-to-speech › install Google English voice data.</p></div>
  <div class="pc"><h3>Your voice</h3><p class="muted">Record your own voice for any line; it replaces the built-in voice. Recordings stay on this phone. For Mengaji, a recording by you or a teacher is strongly recommended because built-in voices pronounce Arabic poorly.</p>
    ${storageOK() ? '' : '<p class="warn-txt">This browser blocked storage, so recordings cannot be saved.</p>'}
    ${VOICE_GROUPS.map(([g, title, rows]) => { const n = rows.filter((r) => VO[r[0]]).length; return `<details ${openGroup === g ? 'open' : ''} data-group="${g}"><summary>${title} <small>${n}/${rows.length} recorded</small></summary>${canRecord() ? `<button class="sb pri guided-btn" data-guided="${g}">${ICON.mic} Record them one by one</button>` : ''}${rows.map(([k, label, text]) => `<div class="vrow"><div><b${/[؀-ۿ]/.test(label) ? ' class="ar-lbl"' : ''}>${esc(label)}</b><small class="${VO[k] ? 'mine' : ''}">${VO[k] ? 'Your voice' : 'Built-in'} · say “${esc(text)}”</small></div><div class="vbtns"><button class="ib" data-play="${k}" aria-label="Play">${ICON.play}</button>${canRecord() ? `<button class="ib rec${rec && rec.k === k ? ' on' : ''}" data-rec="${k}" aria-label="${rec && rec.k === k ? 'Stop recording' : 'Record'}">${rec && rec.k === k ? ICON.stop : ICON.mic}</button>` : ''}<button class="ib" data-up="${k}" aria-label="Upload a recording">${ICON.upload}</button>${VO[k] ? `<button class="ib warn" data-del="${k}" aria-label="Remove recording">${ICON.trash}</button>` : ''}</div></div>`).join('')}</details>`; }).join('')}
  </div>`;
}

function settingsTab() {
  return `<form class="pc" data-prof><h3>Child</h3><label>Name<input name="name" value="${esc(S.prof.name)}" maxlength="20" placeholder="e.g. Sam"></label><div class="row"><span>Age</span>${[3, 4, 5, 6, 7].map((a) => `<label class="sb chip${S.prof.age === a ? ' on' : ''}"><input type="radio" name="age" value="${a}" ${S.prof.age === a ? 'checked' : ''}>${a}</label>`).join('')}</div><button class="sb pri">Save</button></form>
  <div class="pc"><h3>Play time limit</h3><p class="muted">After this long, the buddy asks for a break. Hold the button to keep playing.</p><div class="row">${[0, 10, 15, 20, 30].map((m) => `<button class="sb${S.set.limit === m ? ' on' : ''}" data-lim="${m}">${m ? m + ' min' : 'No limit'}</button>`).join('')}</div></div>
  <div class="pc"><h3>Tracing</h3><div class="row">${[['easy', 'Easy (wide path)'], ['normal', 'Normal']].map(([k, l]) => `<button class="sb${S.set.tol === k ? ' on' : ''}" data-tol="${k}">${l}</button>`).join('')}</div></div>
  <div class="pc"><h3>Lessons</h3><label class="toggle"><input type="checkbox" data-unlock ${S.set.unlockAll ? 'checked' : ''}> Open all lessons (skip the order)</label></div>
  <div class="pc"><h3>Backup</h3><p class="muted">Everything is saved on this phone only. Save a backup file before changing phones or clearing Chrome.</p><div class="row"><button class="sb pri" data-backup>Save backup</button><button class="sb" data-restore>Restore backup</button><button class="sb warn" data-reset>Reset progress</button></div></div>`;
}

register('parent', (root) => {
  stopVoice();
  onLeave(() => { if (rec) { rec.r.cancel(); rec = null; } });
  const body = { progress: progressTab, rewards: rewardsTab, voice: voiceTab, settings: settingsTab }[tab]();
  root.innerHTML = `<div class="screen parent">${topBar({ title: 'Grown-ups' })}<nav class="ptabs">${TABS.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</nav><div class="pbody">${body}</div></div>`;
  const el = root.querySelector('.screen');
  el.onclick = async (e) => {
    const t = e.target, q = (s) => t.closest(s);
    if (q('[data-tab]')) { tab = q('[data-tab]').dataset.tab; editing = null; refresh(); return; }
    if (q('[data-give]')) { const r = S.requests.find((x) => x.id === q('[data-give]').dataset.give); r.status = 'given'; save(); toast('Marked as given'); refresh(); return; }
    if (q('[data-decline]')) { const r = S.requests.find((x) => x.id === q('[data-decline]').dataset.decline); r.status = 'declined'; S.stars += r.cost; save(); toast('Stars refunded'); refresh(); return; }
    if (q('[data-edit]')) { editing = q('[data-edit]').dataset.edit; refresh(); return; }
    if (q('[data-cancel]')) { editing = null; refresh(); return; }
    if (q('[data-del]') && tab === 'rewards') { S.rewards = S.rewards.filter((r) => r.id !== q('[data-del]').dataset.del); editing = null; save(); refresh(); return; }
    if (q('[data-egg]')) { S.set.egg = +q('[data-egg]').dataset.egg; save(); refresh(); return; }
    if (q('[data-test]')) { say(S.prof.name ? `Hi ${S.prof.name}! A is for apple. Let's count: one, two, three!` : "Hi! A is for apple. Let's count: one, two, three!"); return; }
    if (q('[data-guided]')) { openGuided(q('[data-guided]').dataset.guided); return; }
    if (q('[data-play]')) { say(partsFor(q('[data-play]').dataset.play)); return; }
    if (q('[data-rec]')) {
      const k = q('[data-rec]').dataset.rec;
      if (rec && rec.k === k) { const blob = await rec.r.stop(); rec = null; await putClip(k, blob); refresh(); say(textFor(k), k); return; }
      if (rec) { rec.r.cancel(); rec = null; }
      try { rec = { k, r: await startRecording() }; openGroup = (q('details') || {}).dataset?.group || openGroup; refresh(); } catch (err) { toast('Microphone not allowed. You can upload a recording instead.'); }
      return;
    }
    if (q('[data-up]')) { const k = q('[data-up]').dataset.up; pickFile('audio/*', async (f) => { if (f.size > 8e6) { toast('Too long. Keep it to a few seconds.'); return; } await putClip(k, f); refresh(); say(textFor(k), k); }); return; }
    if (q('[data-del]') && tab === 'voice') { await delClip(q('[data-del]').dataset.del); refresh(); return; }
    if (q('[data-lim]')) { S.set.limit = +q('[data-lim]').dataset.lim; save(); refresh(); return; }
    if (q('[data-tol]')) { S.set.tol = q('[data-tol]').dataset.tol; save(); refresh(); return; }
    if (q('[data-backup]')) { const r = await saveBackup(); if (r !== 'cancelled') toast('Backup saved'); return; }
    if (q('[data-restore]')) { pickFile('application/json,.json', async (f) => { try { const v = JSON.parse(await f.text()); if (v.app !== 'my-small-world' || !v.state || typeof v.state !== 'object') throw 0; const base = DEF(); for (const k in base) if (v.state[k] !== undefined && typeof v.state[k] === typeof base[k]) base[k] = v.state[k]; replaceState(base); toast('Progress restored'); refresh(); } catch (_) { toast('That is not a My Small World backup.'); } }); return; }
    if (q('[data-reset]')) { const b = q('[data-reset]'); if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to reset'; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = 'Reset progress'; } }, 3000); return; } const keep = { prof: S.prof, set: S.set, rewards: S.rewards, buddy: S.buddy, outfit: S.outfit, owned: S.owned }; replaceState(Object.assign(DEF(), keep)); toast('Progress cleared. Profile, rewards and recordings were kept.'); refresh(); }
  };
  el.addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target, fd = new FormData(f);
    if (f.dataset.add !== undefined) { S.rewards.push({ id: 'r' + Date.now(), name: String(fd.get('name')).trim().slice(0, 40), cost: Math.max(1, Math.min(999, +fd.get('cost') | 0)), icon: fd.get('icon') || 'gift' }); save(); toast('Reward added'); refresh(); }
    else if (f.dataset.save) { const r = S.rewards.find((x) => x.id === f.dataset.save); r.name = String(fd.get('name')).trim().slice(0, 40); r.cost = Math.max(1, Math.min(999, +fd.get('cost') | 0)); r.icon = fd.get('icon') || r.icon; editing = null; save(); refresh(); }
    else if (f.dataset.prof !== undefined) { S.prof.name = String(fd.get('name') || '').trim().slice(0, 20); S.prof.age = +fd.get('age') || S.prof.age; S.prof.set = true; save(); toast('Saved'); refresh(); }
  });
  el.addEventListener('change', (e) => {
    if (e.target.id === 'voiceSel') { S.set.voice = e.target.value; save(); }
    if (e.target.matches('[data-unlock]')) { S.set.unlockAll = e.target.checked; save(); }
    if (e.target.type === 'radio') { e.target.closest('.icon-pick, .row')?.querySelectorAll('label').forEach((l) => l.classList.toggle('on', l.contains(e.target))); }
  });
  el.addEventListener('toggle', (e) => { if (e.target.matches('details') && e.target.open) openGroup = e.target.dataset.group; }, true);
  el.addEventListener('input', (e) => { if (e.target.id === 'rate') { S.set.rate = +e.target.value; root.querySelector('#rateV').textContent = S.set.rate + '×'; save(); } });
});
onVoices(() => { if (tab === 'voice' && document.querySelector('.screen.parent')) { const s = document.getElementById('voiceSel'); if (s && s.options.length <= 1) refresh(); } });

// Walk through a whole group: show what to say, tap to record, tap to stop, it plays back, then Next.
function openGuided(g) {
  const [, title, rows] = VOICE_GROUPS.find((x) => x[0] === g);
  let i = Math.max(0, rows.findIndex((r) => !VO[r[0]])), live = null;
  const ov = document.getElementById('overlay');
  const close = () => { if (live) live.cancel(); live = null; ov.hidden = true; ov.innerHTML = ''; ov.onclick = null; openGroup = g; refresh(); };
  function draw(state = '') {
    const [k, label, text] = rows[i];
    ov.innerHTML = `<div class="sheet guided" role="dialog" aria-label="${esc(title)}"><small class="muted">${esc(title)} · ${i + 1} of ${rows.length}</small>
      <div class="g-label${/[\u0600-\u06FF]/.test(label) ? ' ar-lbl' : ''}">${esc(label)}</div><p class="g-say">Say: <b>${esc(text)}</b></p>
      <button class="g-mic${live ? ' on' : ''}" data-g="mic" aria-label="${live ? 'Stop' : 'Record'}">${live ? ICON.stop : ICON.mic}</button>
      <p class="g-state">${live ? 'Recording… tap to stop' : state || (VO[k] ? 'Recorded. Tap the mic to redo it.' : 'Tap the mic and speak')}</p>
      <div class="rbtns"><button class="btn-ghost sm" data-g="prev" ${i === 0 ? 'disabled' : ''}>Back</button>${VO[k] ? `<button class="btn-ghost sm" data-g="play">${ICON.play}Play</button>` : ''}<button class="btn-primary sm" data-g="next">${i === rows.length - 1 ? 'Finish' : 'Next'}</button></div>
      <button class="g-close" data-g="close">Close</button></div>`;
  }
  ov.onclick = async (e) => {
    const b = e.target.closest('[data-g]'); if (!b) return; const act = b.dataset.g, k = rows[i][0];
    if (act === 'close') return close();
    if (act === 'mic') {
      if (live) { const r = live; live = null; draw('Saving…'); const blob = await r.stop(); await putClip(k, blob); draw('Saved! Listen:'); say(rows[i][3] || rows[i][2], k); return; }
      try { stopVoice(); live = await startRecording(); draw(); } catch (err) { draw('The microphone is blocked. Allow it in the browser settings.'); }
      return;
    }
    if (live) { live.cancel(); live = null; }
    if (act === 'play') { say(rows[i][3] || rows[i][2], k); return; }
    if (act === 'prev' && i > 0) { i--; draw(); }
    if (act === 'next') { if (i === rows.length - 1) return close(); i++; draw(); }
  };
  ov.hidden = false; draw();
}

function pickFile(accept, fn) {
  const inp = document.getElementById('fileIn'); inp.accept = accept; inp.value = '';
  inp.onchange = () => { const f = inp.files && inp.files[0]; if (f) fn(f); };
  inp.click();
}
export function openParentTab(t) { tab = t; }
