// Stars, diary and trophies after each lesson or game.
import { S, save, addStars, logActivity } from './store.js';
import { HIJAIYAH, READING } from './content.js';

const lessonCount = (prefix = '') => Object.keys(S.lessons).filter((k) => k.startsWith(prefix)).length;
const done = (k) => !!S.lessons[k];
const totalPlays = () => Object.values(S.acts).reduce((s, r) => s + (r.plays || 0), 0);

export const TROPHIES = [
  { id: 'first', name: 'First lesson', icon: '🎓', test: () => lessonCount() >= 1 },
  { id: 'five', name: '5 lessons', icon: '📚', test: () => lessonCount() >= 5 },
  { id: 'twenty', name: '20 lessons', icon: '🏅', test: () => lessonCount() >= 20 },
  { id: 'sounds6', name: 'First 6 sounds', icon: '🔤', test: () => READING.slice(0, 6).every((r) => done('reading:' + r.id)) },
  { id: 'alljim', name: 'Alif to Jim', icon: '🌙', test: () => HIJAIYAH.slice(0, 5).every((h) => done('mengaji:' + h.id)) },
  { id: 'hijaiyah', name: 'All 29 letters', icon: '🕌', test: () => HIJAIYAH.every((h) => done('mengaji:' + h.id)) },
  { id: 'count10', name: 'Counted to 10', icon: '🔟', test: () => Array.from({ length: 10 }, (_, i) => 'maths:n' + (i + 1)).every(done) },
  { id: 'games10', name: '10 games played', icon: '🎮', test: () => totalPlays() >= 10 },
  { id: 'trace10', name: 'Traced 10', icon: '✏️', test: () => Object.keys(S.trace).length >= 10 },
  { id: 'treasure', name: 'First treasure', icon: '🎁', test: () => S.requests.some((r) => r.status === 'given') },
  { id: 'dressed', name: 'Dressed up', icon: '👑', test: () => !!(S.outfit.hat || S.outfit.eyes || S.outfit.neck) },
  { id: 'firstwords', name: 'First words read', icon: '📖', test: () => done('reading:blend1') },
  { id: 'writer', name: 'Little writer', icon: '🖍️', test: () => lessonCount('writing:') >= 5 },
  { id: 'bm', name: 'Pandai BM', icon: '🇲🇾', test: () => lessonCount('malay:') >= 5 },
  { id: 'scientist', name: 'Little scientist', icon: '🔬', test: () => lessonCount('science:') >= 5 },
  { id: 'helper', name: 'Helper hero', icon: '🦸', test: () => lessonCount('world:') >= 5 },
];

export function checkTrophies() {
  const fresh = [];
  for (const t of TROPHIES) if (!S.trophies[t.id] && t.test()) { S.trophies[t.id] = Date.now(); fresh.push(t.name); }
  if (fresh.length) save();
  return fresh;
}

// entry: {type:'lesson'|'game'|'trace', label, icon, s}
export function finish(entry, gain) {
  addStars(gain);
  const { bonus } = logActivity(entry);
  return { gained: gain, bonus, trophies: checkTrophies() };
}
