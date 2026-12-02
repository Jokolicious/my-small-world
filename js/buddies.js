// Buddy characters (all original designs) and the dress-up items they can wear.
// Every buddy is drawn in a 120×100 box. Anchors say where hats, glasses and neck items sit.

const DINO = `
<path d="M6 72 Q28 58 46 60 L46 78 Q24 80 6 72Z" fill="#3E9E4B"/>
<g fill="#FFB020"><path d="M34 60 40 48 46 58Z"/><path d="M44 54 51 41 57 52Z"/><path d="M55 51 62 38 68 50Z"/><path d="M66 50 73 38 78 50Z"/></g>
<rect x="42" y="78" width="12" height="18" rx="5" fill="#3E9E4B"/><rect x="64" y="78" width="12" height="18" rx="5" fill="#3E9E4B"/>
<ellipse cx="58" cy="68" rx="27" ry="19" fill="#5CC265"/>
<path d="M70 58 Q71 32 86 24 Q106 16 111 32 Q113 46 97 47 Q87 48 84 62Z" fill="#5CC265"/>
<ellipse cx="60" cy="75" rx="17" ry="9" fill="#C8F08F"/>
<circle cx="96" cy="31" r="6" fill="#fff"/><circle cx="97.5" cy="31.5" r="3" fill="#1F2A44"/>
<circle cx="91" cy="40" r="3" fill="#FF9AA2"/>
<path d="M99 41 Q104 44 109 39" stroke="#1F2A44" stroke-width="2" fill="none" stroke-linecap="round"/>`;

const PUP = `
<ellipse cx="34" cy="38" rx="11" ry="22" transform="rotate(20 34 38)" fill="#8A5A2B"/><ellipse cx="86" cy="38" rx="11" ry="22" transform="rotate(-20 86 38)" fill="#8A5A2B"/>
<ellipse cx="60" cy="90" rx="22" ry="12" fill="#C98A4B"/>
<circle cx="60" cy="50" r="30" fill="#D49A5C"/>
<ellipse cx="60" cy="63" rx="17" ry="12" fill="#F6DFC0"/>
<ellipse cx="60" cy="56" rx="6.5" ry="4.5" fill="#1F2A44"/>
<circle cx="48" cy="44" r="4.5" fill="#1F2A44"/><circle cx="72" cy="44" r="4.5" fill="#1F2A44"/><circle cx="49.5" cy="42.5" r="1.4" fill="#fff"/><circle cx="73.5" cy="42.5" r="1.4" fill="#fff"/>
<path d="M54 65 Q60 70 66 65" stroke="#1F2A44" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M57 68 Q60 76 63 68Z" fill="#FF7A8A"/>`;

const OCTO = `
<g fill="none" stroke="#FF7AA8" stroke-width="9" stroke-linecap="round"><path d="M38 62 Q26 78 32 92"/><path d="M50 66 Q46 82 52 94"/><path d="M62 66 Q66 82 60 94"/><path d="M74 66 Q80 80 76 92"/><path d="M84 60 Q98 72 94 88"/></g>
<ellipse cx="60" cy="44" rx="32" ry="30" fill="#FF7AA8"/>
<circle cx="48" cy="44" r="7" fill="#fff"/><circle cx="72" cy="44" r="7" fill="#fff"/><circle cx="49" cy="45" r="3.5" fill="#1F2A44"/><circle cx="73" cy="45" r="3.5" fill="#1F2A44"/>
<path d="M52 57 Q60 63 68 57" stroke="#1F2A44" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<circle cx="40" cy="54" r="3.5" fill="#FFB3CB"/><circle cx="80" cy="54" r="3.5" fill="#FFB3CB"/><circle cx="66" cy="22" r="3" fill="#FFB3CB"/>`;

const ROBOT = `
<line x1="60" y1="6" x2="60" y2="20" stroke="#6B7C8C" stroke-width="3"/><circle cx="60" cy="6" r="5" fill="#FF6B5B"/>
<rect x="24" y="68" width="12" height="18" rx="6" fill="#6B7C8C"/><rect x="84" y="68" width="12" height="18" rx="6" fill="#6B7C8C"/>
<rect x="38" y="66" width="44" height="30" rx="8" fill="#3A86FF"/><circle cx="60" cy="81" r="5" fill="#FFC93C"/>
<rect x="30" y="20" width="60" height="46" rx="12" fill="#A9B7C4"/>
<rect x="38" y="28" width="44" height="28" rx="8" fill="#1F2A44"/>
<circle cx="50" cy="40" r="5" fill="#5EF2E0"/><circle cx="70" cy="40" r="5" fill="#5EF2E0"/>
<path d="M52 49 Q60 54 68 49" stroke="#5EF2E0" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

const KITTY = `
<path d="M34 40 L36 10 L54 28Z" fill="#FF9F1C"/><path d="M86 40 L84 10 L66 28Z" fill="#FF9F1C"/>
<path d="M38 36 L39 18 L49 28Z" fill="#FFD8A8"/><path d="M82 36 L81 18 L71 28Z" fill="#FFD8A8"/>
<ellipse cx="60" cy="90" rx="22" ry="12" fill="#FF9F1C"/>
<circle cx="60" cy="52" r="30" fill="#FFB347"/>
<circle cx="49" cy="48" r="4.5" fill="#1F2A44"/><circle cx="71" cy="48" r="4.5" fill="#1F2A44"/><circle cx="50.5" cy="46.5" r="1.4" fill="#fff"/><circle cx="72.5" cy="46.5" r="1.4" fill="#fff"/>
<path d="M56 57 L64 57 L60 62Z" fill="#FF7A8A"/>
<path d="M54 65 Q60 69 66 65" stroke="#1F2A44" stroke-width="2" fill="none" stroke-linecap="round"/>
<g stroke="#1F2A44" stroke-width="1.6" stroke-linecap="round"><path d="M40 60 H24M40 64 L26 69M80 60 H96M80 64 L94 69"/></g>`;

const BUNNY = `
<ellipse cx="46" cy="22" rx="9" ry="22" fill="#D6DCE6"/><ellipse cx="74" cy="22" rx="9" ry="22" fill="#D6DCE6"/>
<ellipse cx="46" cy="22" rx="4" ry="15" fill="#FFB3C6"/><ellipse cx="74" cy="22" rx="4" ry="15" fill="#FFB3C6"/>
<ellipse cx="60" cy="92" rx="22" ry="11" fill="#D6DCE6"/>
<circle cx="60" cy="60" r="28" fill="#EEF1F6"/>
<circle cx="50" cy="56" r="4" fill="#1F2A44"/><circle cx="70" cy="56" r="4" fill="#1F2A44"/><circle cx="51.2" cy="54.8" r="1.2" fill="#fff"/><circle cx="71.2" cy="54.8" r="1.2" fill="#fff"/>
<ellipse cx="60" cy="65" rx="4" ry="3" fill="#FF7A8A"/>
<path d="M60 68 V72 M55 73 Q60 76 65 73" stroke="#1F2A44" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<circle cx="44" cy="68" r="3.5" fill="#FFD0DC"/><circle cx="76" cy="68" r="3.5" fill="#FFD0DC"/>`;

const OWL = `
<ellipse cx="60" cy="60" rx="34" ry="36" fill="#9C6B3F"/>
<path d="M30 30 L38 14 L48 28Z" fill="#9C6B3F"/><path d="M90 30 L82 14 L72 28Z" fill="#9C6B3F"/>
<ellipse cx="60" cy="72" rx="20" ry="20" fill="#E9C99A"/>
<circle cx="47" cy="42" r="11" fill="#fff"/><circle cx="73" cy="42" r="11" fill="#fff"/>
<circle cx="47" cy="43" r="5" fill="#1F2A44"/><circle cx="73" cy="43" r="5" fill="#1F2A44"/>
<path d="M56 52 L64 52 L60 60Z" fill="#FFB020"/>
<g stroke="#C9A06B" stroke-width="2" fill="none" stroke-linecap="round"><path d="M52 72 Q56 76 60 72 Q64 76 68 72"/><path d="M52 80 Q56 84 60 80 Q64 84 68 80"/></g>`;

const TURTLE = `
<ellipse cx="60" cy="78" rx="40" ry="20" fill="#2F9E44"/>
<path d="M28 78 Q60 50 92 78" fill="#40C057"/>
<g fill="#2B8A3E"><circle cx="46" cy="74" r="6"/><circle cx="60" cy="68" r="6"/><circle cx="74" cy="74" r="6"/></g>
<circle cx="60" cy="40" r="24" fill="#8CE99A"/>
<circle cx="50" cy="38" r="4.5" fill="#1F2A44"/><circle cx="70" cy="38" r="4.5" fill="#1F2A44"/><circle cx="51.4" cy="36.6" r="1.4" fill="#fff"/><circle cx="71.4" cy="36.6" r="1.4" fill="#fff"/>
<path d="M52 48 Q60 54 68 48" stroke="#1F2A44" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<circle cx="44" cy="46" r="3" fill="#FFB3C6"/><circle cx="76" cy="46" r="3" fill="#FFB3C6"/>`;

// anchors: [x, y, scale]; eyes adds spread (0 = side view, one lens)
export const BUDDIES = {
  dino: { name: 'Dino', body: DINO, hat: [97, 23, 0.7], eyes: [96, 31, 0.6, 0], neck: [82, 56, 0.75], likes: 'loves letters and cookies' },
  pup: { name: 'Pup', body: PUP, hat: [60, 22, 1], eyes: [60, 44, 1, 24], neck: [60, 78, 1], likes: 'loves running and rescues' },
  octo: { name: 'Octo', body: OCTO, hat: [60, 16, 1], eyes: [60, 44, 1, 24], neck: [60, 70, 0.9], likes: 'loves the deep blue sea' },
  robot: { name: 'Robo', body: ROBOT, hat: [60, 21, 1], eyes: [60, 40, 1, 20], neck: [60, 66, 0.9], likes: 'loves numbers and building' },
  kitty: { name: 'Kitty', body: KITTY, hat: [60, 24, 1], eyes: [60, 48, 1, 22], neck: [60, 80, 1], likes: 'loves naps and stories' },
  bunny: { name: 'Bunny', body: BUNNY, hat: [60, 34, 0.9], eyes: [60, 56, 1, 20], neck: [60, 86, 0.9], likes: 'loves carrots and hopping' },
  owl: { name: 'Owly', body: OWL, hat: [60, 24, 1], eyes: [60, 42, 1.1, 26], neck: [60, 92, 0.9], likes: 'loves books and the moon', egg: true },
  turtle: { name: 'Shelly', body: TURTLE, hat: [60, 18, 0.95], eyes: [60, 38, 1, 20], neck: [60, 62, 0.9], likes: 'loves the beach, slowly', egg: true },
};
export const BUDDY_ORDER = ['dino', 'pup', 'octo', 'robot', 'kitty', 'bunny', 'owl', 'turtle'];

/* ---------- dress-up items, drawn around their anchor (0,0) ---------- */
const lens = (spread, draw) => (spread ? draw(-spread / 2) + draw(spread / 2) + `<path d="M${-spread / 2 + 7} 0 H${spread / 2 - 7}" stroke="#1F2A44" stroke-width="2"/>` : draw(0));
const starPath = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
const heartPath = (cx, cy, r) => `M${cx} ${cy + r * 0.8} C${cx - r * 1.4} ${cy - r * 0.2} ${cx - r * 0.6} ${cy - r * 1.2} ${cx} ${cy - r * 0.4} C${cx + r * 0.6} ${cy - r * 1.2} ${cx + r * 1.4} ${cy - r * 0.2} ${cx} ${cy + r * 0.8}Z`;

export const ITEMS = {
  hat: [
    { id: 'crown', name: 'Crown', cost: 0, svg: () => `<path d="M-16 0 L-18 -18 L-9 -9 L0 -22 L9 -9 L18 -18 L16 0Z" fill="#FFC93C" stroke="#E0A51C" stroke-width="1.5" stroke-linejoin="round"/><circle cx="0" cy="-6" r="2.6" fill="#FF6B5B"/><circle cx="-9" cy="-4" r="2" fill="#4DABF7"/><circle cx="9" cy="-4" r="2" fill="#51CF66"/>` },
    { id: 'cap', name: 'Cap', cost: 0, svg: () => `<path d="M-17 0 Q-17 -19 0 -19 Q17 -19 17 0Z" fill="#3A86FF"/><path d="M4 0 H28 Q26 6 13 6 H4Z" fill="#1F5FB8"/><circle cx="0" cy="-19" r="2.5" fill="#1F5FB8"/>` },
    { id: 'party', name: 'Party hat', cost: 5, svg: () => `<path d="M0 -32 L14 0 H-14Z" fill="#FF6B5B"/><path d="M-6 -14 L6 -14 M-10 -6 L10 -6" stroke="#FFC93C" stroke-width="3"/><circle cx="0" cy="-32" r="4.5" fill="#FFC93C"/>` },
    { id: 'bow', name: 'Big bow', cost: 5, svg: () => `<path d="M0 -6 L-16 -16 V4Z M0 -6 L16 -16 V4Z" fill="#E0559B"/><circle cx="0" cy="-6" r="4.5" fill="#B63A79"/>` },
    { id: 'wizard', name: 'Wizard hat', cost: 10, svg: () => `<ellipse cx="0" cy="0" rx="22" ry="5" fill="#5F3DC4"/><path d="M-15 -1 L5 -38 Q8 -40 9 -36 L15 -1Z" fill="#7048E8"/><path d="${starPath(1, -16, 5)}" fill="#FFD43B"/><circle cx="-6" cy="-6" r="1.8" fill="#FFD43B"/>` },
    { id: 'flower', name: 'Flower crown', cost: 10, svg: () => [-16, -8, 0, 8, 16].map((x, i) => `<circle cx="${x}" cy="${-4 - (i % 2) * 3}" r="5.5" fill="${['#FF8FAB', '#FFD43B', '#B197FC', '#FF8FAB', '#69DB7C'][i]}"/><circle cx="${x}" cy="${-4 - (i % 2) * 3}" r="2" fill="#fff"/>`).join('') },
    { id: 'chef', name: 'Chef hat', cost: 15, svg: () => `<path d="M-13 0 V-12 Q-21 -14 -19 -23 Q-15 -31 -6 -27 Q0 -36 6 -27 Q15 -31 19 -23 Q21 -14 13 -12 V0Z" fill="#fff" stroke="#CED4DA" stroke-width="1.5"/><rect x="-13" y="-5" width="26" height="5" fill="#E9ECEF"/>` },
    { id: 'pirate', name: 'Pirate hat', cost: 15, svg: () => `<path d="M-24 0 Q0 -8 24 0 Q16 -24 0 -26 Q-16 -24 -24 0Z" fill="#1F2A44"/><circle cx="0" cy="-12" r="4.5" fill="#fff"/><path d="M-4 -6 L4 -6" stroke="#fff" stroke-width="2"/>` },
  ],
  eyes: [
    { id: 'round', name: 'Round glasses', cost: 0, svg: (s) => lens(s, (x) => `<circle cx="${x}" cy="0" r="8" fill="#ffffff40" stroke="#1F2A44" stroke-width="2.4"/>`) },
    { id: 'sun', name: 'Sunglasses', cost: 5, svg: (s) => lens(s, (x) => `<rect x="${x - 9}" y="-6" width="18" height="12" rx="5" fill="#1F2A44"/><path d="M${x - 5} -3 L${x - 1} -3" stroke="#fff" stroke-width="1.6" opacity=".6"/>`) },
    { id: 'star', name: 'Star glasses', cost: 10, svg: (s) => lens(s, (x) => `<path d="${starPath(x, 0, 10)}" fill="#FFD43B" stroke="#E0A51C" stroke-width="1.4"/><circle cx="${x}" cy="0" r="3.6" fill="#1F2A44"/>`) },
    { id: 'heart', name: 'Heart glasses', cost: 10, svg: (s) => lens(s, (x) => `<path d="${heartPath(x, 0, 8)}" fill="#FF8FAB" stroke="#E0559B" stroke-width="1.4"/>`) },
  ],
  neck: [
    { id: 'scarf', name: 'Scarf', cost: 0, svg: () => `<path d="M-20 -2 Q0 8 20 -2 L20 6 Q0 16 -20 6Z" fill="#FF6B5B"/><rect x="6" y="4" width="9" height="18" rx="3" fill="#E03131"/>` },
    { id: 'bowtie', name: 'Bow tie', cost: 5, svg: () => `<path d="M0 4 L-13 -4 V12Z M0 4 L13 -4 V12Z" fill="#7048E8"/><circle cx="0" cy="4" r="3.6" fill="#5F3DC4"/>` },
    { id: 'medal', name: 'Gold medal', cost: 10, svg: () => `<path d="M-10 -4 L0 14 L10 -4" stroke="#3A86FF" stroke-width="5" fill="none"/><circle cx="0" cy="18" r="8" fill="#FFC93C" stroke="#E0A51C" stroke-width="2"/><path d="${starPath(0, 18, 4.5)}" fill="#fff"/>` },
    { id: 'beads', name: 'Necklace', cost: 10, svg: () => [-16, -10, -4, 4, 10, 16].map((x, i) => `<circle cx="${x}" cy="${Math.abs(x) < 8 ? 7 : Math.abs(x) < 12 ? 4 : 0}" r="3.5" fill="${['#FF6B5B', '#FFC93C', '#51CF66', '#4DABF7', '#B197FC', '#FF8FAB'][i]}"/>`).join('') },
    { id: 'cape', name: 'Hero cape', cost: 15, behind: true, svg: () => `<path d="M-16 -2 Q-36 40 -32 46 H32 Q36 40 16 -2Z" fill="#E03131"/><path d="M-16 -2 Q0 6 16 -2" stroke="#C92A2A" stroke-width="4" fill="none"/>` },
  ],
  bg: [
    { id: 'sky', name: 'Sky', cost: 0, fill: '#D0EBFF' },
    { id: 'grass', name: 'Meadow', cost: 0, fill: '#D3F9D8' },
    { id: 'sunset', name: 'Sunset', cost: 5, fill: '#FFE8CC' },
    { id: 'sea', name: 'Sea', cost: 5, fill: '#C5F6FA' },
    { id: 'candy', name: 'Candy', cost: 10, fill: '#FFDEEB' },
    { id: 'night', name: 'Night', cost: 10, fill: '#364FC7', stars: true },
  ],
};
export const itemById = (cat, id) => ITEMS[cat].find((i) => i.id === id);

// Full buddy SVG markup. opts.bg draws the background circle; opts.size sets width.
export function buddySVG(kind = 'dino', outfit = {}, opts = {}) {
  const b = BUDDIES[kind] || BUDDIES.dino;
  const put = (cat, anchor) => {
    const it = outfit[cat] && itemById(cat, outfit[cat]); if (!it) return '';
    const [x, y, s, spread] = anchor;
    return `<g transform="translate(${x} ${y}) scale(${s})">${it.svg(spread)}</g>`;
  };
  const neckIt = outfit.neck && itemById('neck', outfit.neck);
  let bg = '';
  if (opts.bg) {
    const g = itemById('bg', outfit.bg || 'sky') || ITEMS.bg[0];
    bg = `<circle cx="60" cy="52" r="50" fill="${g.fill}"/>` + (g.stars ? '<g fill="#FFD43B"><circle cx="30" cy="26" r="1.8"/><circle cx="88" cy="18" r="1.5"/><circle cx="96" cy="44" r="1.8"/><circle cx="22" cy="58" r="1.4"/></g>' : '');
  }
  const w = opts.size ? ` width="${opts.size}" height="${Math.round(opts.size / 1.2)}"` : '';
  const label = opts.label === false ? 'aria-hidden="true"' : `role="img" aria-label="${b.name}"`;
  return `<svg viewBox="0 -8 120 108"${w} ${label} class="${opts.cls || ''}">${bg}${neckIt && neckIt.behind ? put('neck', b.neck) : ''}${b.body}${neckIt && !neckIt.behind ? put('neck', b.neck) : ''}${put('eyes', b.eyes)}${put('hat', b.hat)}</svg>`;
}

// A head-only crop for small avatars.
export function buddyFace(kind, outfit, size = 48) {
  const b = BUDDIES[kind] || BUDDIES.dino;
  const vb = kind === 'dino' ? '62 2 56 50' : kind === 'bunny' ? '24 14 72 66' : '20 0 80 72';
  const neckIt = outfit.neck && itemById('neck', outfit.neck);
  const put = (cat, anchor) => { const it = outfit[cat] && itemById(cat, outfit[cat]); if (!it) return ''; const [x, y, s, spread] = anchor; return `<g transform="translate(${x} ${y}) scale(${s})">${it.svg(spread)}</g>`; };
  return `<svg viewBox="${vb}" width="${size}" height="${size}" aria-hidden="true">${b.body}${neckIt && !neckIt.behind ? put('neck', b.neck) : ''}${put('eyes', b.eyes)}${put('hat', b.hat)}</svg>`;
}

export const EGG_SVG = (c1 = '#FFF6E0', c2 = '#8E6CF0') => `<svg viewBox="0 0 64 70" aria-hidden="true"><ellipse cx="32" cy="40" rx="24" ry="29" fill="${c1}"/><g fill="${c2}"><circle cx="22" cy="30" r="5"/><circle cx="40" cy="44" r="6"/><circle cx="28" cy="56" r="4"/></g></svg>`;
