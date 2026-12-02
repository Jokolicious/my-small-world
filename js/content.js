// Learning content. Pictures are emoji so they work offline on any phone.

/* ---------- Play: letters and numbers worlds ---------- */
export const LETTERS = [['A', 'Apple', '🍎'], ['B', 'Bear', '🐻'], ['C', 'Cat', '🐱'], ['D', 'Dinosaur', '🦕'], ['E', 'Elephant', '🐘'], ['F', 'Fish', '🐟'], ['G', 'Giraffe', '🦒'], ['H', 'Horse', '🐴'], ['I', 'Ice cream', '🍦'], ['J', 'Juice', '🧃'], ['K', 'Kite', '🪁'], ['L', 'Lion', '🦁'], ['M', 'Monkey', '🐵'], ['N', 'Nest', '🪺'], ['O', 'Octopus', '🐙'], ['P', 'Puppy', '🐶'], ['Q', 'Queen', '👸'], ['R', 'Robot', '🤖'], ['S', 'Shark', '🦈'], ['T', 'Turtle', '🐢'], ['U', 'Umbrella', '☂️'], ['V', 'Van', '🚐'], ['W', 'Whale', '🐳'], ['X', 'Fox', '🦊'], ['Y', 'Yo-yo', '🪀'], ['Z', 'Zebra', '🦓']]
  .map(([g, w, e]) => ({ k: 'L:' + g, g, w, e, say: g === 'X' ? 'X. X is in fox!' : `${g}. ${g} is for ${w}!` }));
export const NUMWORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const COUNTERS = ['🦕', '🐠', '🐙', '🤖', '🐶', '🐢', '🦀', '🐳', '🦖', '⭐'];
export const NUMBERS = NUMWORDS.slice(1).map((w, i) => ({ k: 'N:' + (i + 1), g: String(i + 1), n: i + 1, w, e: COUNTERS[i], say: `${i + 1}. ${w}!` }));

/* ---------- Class: Reading (letter sounds, phonics order) ---------- */
const PHONICS = [
  ['s', 'sss', [['sun', '☀️'], ['sock', '🧦'], ['snake', '🐍']]],
  ['a', 'a', [['apple', '🍎'], ['ant', '🐜'], ['alligator', '🐊']]],
  ['t', 't', [['tiger', '🐯'], ['turtle', '🐢'], ['tent', '⛺']]],
  ['p', 'p', [['pig', '🐷'], ['pizza', '🍕'], ['penguin', '🐧']]],
  ['i', 'i', [['insect', '🐛'], ['igloo', '🧊']]],
  ['n', 'nnn', [['nest', '🪺'], ['nose', '👃'], ['net', '🥅']]],
  ['m', 'mmm', [['moon', '🌙'], ['monkey', '🐵'], ['milk', '🥛']]],
  ['d', 'd', [['dog', '🐶'], ['duck', '🦆'], ['drum', '🥁']]],
  ['g', 'g', [['goat', '🐐'], ['gift', '🎁'], ['grapes', '🍇']]],
  ['o', 'o', [['octopus', '🐙'], ['ox', '🐂'], ['otter', '🦦']]],
  ['c', 'c', [['cat', '🐱'], ['car', '🚗'], ['cake', '🍰']]],
  ['k', 'k', [['kite', '🪁'], ['key', '🔑'], ['kangaroo', '🦘']]],
  ['e', 'e', [['egg', '🥚'], ['elephant', '🐘'], ['elf', '🧝']]],
  ['u', 'u', [['umbrella', '☂️'], ['up', '⬆️']]],
  ['r', 'rrr', [['rabbit', '🐰'], ['rainbow', '🌈'], ['robot', '🤖']]],
  ['h', 'h', [['hat', '🎩'], ['horse', '🐴'], ['house', '🏠']]],
  ['b', 'b', [['ball', '⚽'], ['bear', '🐻'], ['banana', '🍌']]],
  ['f', 'fff', [['fish', '🐟'], ['frog', '🐸'], ['fox', '🦊']]],
  ['l', 'lll', [['lion', '🦁'], ['leaf', '🍃'], ['lemon', '🍋']]],
  ['j', 'j', [['juice', '🧃'], ['jeans', '👖'], ['jellyfish', '🪼']]],
  ['v', 'vvv', [['van', '🚐'], ['violin', '🎻'], ['volcano', '🌋']]],
  ['w', 'w', [['whale', '🐳'], ['watermelon', '🍉'], ['worm', '🪱']]],
  ['x', 'ks', [['fox', '🦊'], ['box', '📦']]],
  ['y', 'y', [['yo-yo', '🪀'], ['yarn', '🧶']]],
  ['z', 'zzz', [['zebra', '🦓'], ['zero', '0️⃣']]],
  ['q', 'kw', [['queen', '👸'], ['question', '❓']]],
];
export const READING = PHONICS.map(([g, snd, words]) => ({ id: g, g, snd, words, end: g === 'x' }));
export const READING_UNITS = [['First sounds', 0, 6], ['More sounds', 6, 12], ['Sounds part 3', 12, 19], ['Last sounds', 19, 26]];

/* ---------- Class: Maths ---------- */
export const SHAPES = [
  { id: 'circle', name: 'circle', things: ['🍪', '⚽', '🍩'], color: '#FF6B5B' },
  { id: 'square', name: 'square', things: ['🧇', '🎁', '🔲'], color: '#4263EB' },
  { id: 'triangle', name: 'triangle', things: ['🍕', '⛺', '🔺'], color: '#20C997' },
  { id: 'rectangle', name: 'rectangle', things: ['🚪', '📱', '📺'], color: '#FF922B' },
  { id: 'star', name: 'star', things: ['⭐', '🌟', '✨'], color: '#FCC419' },
  { id: 'heart', name: 'heart', things: ['❤️', '💖', '💌'], color: '#F06595' },
];
export const SHAPE_SVG = {
  circle: (c) => `<circle cx="50" cy="50" r="38" fill="${c}"/>`,
  square: (c) => `<rect x="14" y="14" width="72" height="72" rx="6" fill="${c}"/>`,
  triangle: (c) => `<path d="M50 10 L90 86 H10Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`,
  rectangle: (c) => `<rect x="6" y="26" width="88" height="50" rx="6" fill="${c}"/>`,
  star: (c) => { let d = ''; for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i - Math.PI / 2, r = i % 2 ? 18 : 42; d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (54 + r * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`; },
  heart: (c) => `<path d="M50 86 C10 58 10 22 34 18 C44 16 50 26 50 30 C50 26 56 16 66 18 C90 22 90 58 50 86Z" fill="${c}"/>`,
};
export const COMPARE = [
  { id: 'big', name: 'Big and small', a: 'big', b: 'small' },
  { id: 'more', name: 'More and fewer', a: 'more', b: 'fewer' },
  { id: 'long', name: 'Long and short', a: 'long', b: 'short' },
];

/* ---------- Class: Mengaji (huruf hijaiyah, Malaysian names) ---------- */
// dots: [count, 'above'|'below'|'inside'|''], fam: letters with the same body shape
// Iqra' 1 style: each letter is read with fathah. fg = letter with fathah, snd = how it is read, alt = spelling for an English phone voice.
const IQRA = [['أَ', 'a', 'ah'], ['بَ', 'ba', 'bah'], ['تَ', 'ta', 'tah'], ['ثَ', 'tha', 'thah'], ['جَ', 'ja', 'jah'], ['حَ', 'ha', 'hah'], ['خَ', 'kho', 'khoh'], ['دَ', 'da', 'dah'], ['ذَ', 'dza', 'dzah'], ['رَ', 'ro', 'roh'],
  ['زَ', 'za', 'zah'], ['سَ', 'sa', 'sah'], ['شَ', 'sya', 'shah'], ['صَ', 'so', 'soh'], ['ضَ', 'dho', 'dhoh'], ['طَ', 'to', 'toh'], ['ظَ', 'zo', 'zoh'], ['عَ', "'a", 'ah'], ['غَ', 'gho', 'ghoh'], ['فَ', 'fa', 'fah'],
  ['قَ', 'qo', 'koh'], ['كَ', 'ka', 'kah'], ['لَ', 'la', 'lah'], ['مَ', 'ma', 'mah'], ['نَ', 'na', 'nah'], ['وَ', 'wa', 'wah'], ['هَ', 'ha', 'hah'], ['ءَ', 'a', 'ah'], ['يَ', 'ya', 'yah']].map(([fg, snd, alt]) => ({ fg, snd, alt }));
export const HIJAIYAH = [
  ['ا', 'Alif', [0, ''], ''], ['ب', 'Ba', [1, 'below'], 'بتث'], ['ت', 'Ta', [2, 'above'], 'بتث'], ['ث', 'Tha', [3, 'above'], 'بتث'],
  ['ج', 'Jim', [1, 'inside'], 'جحخ'], ['ح', 'Ha', [0, ''], 'جحخ'], ['خ', 'Kha', [1, 'above'], 'جحخ'], ['د', 'Dal', [0, ''], 'دذ'],
  ['ذ', 'Zal', [1, 'above'], 'دذ'], ['ر', 'Ra', [0, ''], 'رز'], ['ز', 'Zai', [1, 'above'], 'رز'], ['س', 'Sin', [0, ''], 'سش'],
  ['ش', 'Syin', [3, 'above'], 'سش'], ['ص', 'Sad', [0, ''], 'صض'], ['ض', 'Dad', [1, 'above'], 'صض'], ['ط', 'Ta', [0, ''], 'طظ'],
  ['ظ', 'Za', [1, 'above'], 'طظ'], ['ع', 'Ain', [0, ''], 'عغ'], ['غ', 'Ghain', [1, 'above'], 'عغ'], ['ف', 'Fa', [1, 'above'], 'فق'],
  ['ق', 'Qaf', [2, 'above'], 'فق'], ['ك', 'Kaf', [0, ''], ''], ['ل', 'Lam', [0, ''], ''], ['م', 'Mim', [0, ''], ''],
  ['ن', 'Nun', [1, 'above'], ''], ['و', 'Wau', [0, ''], ''], ['ه', 'Ha', [0, ''], ''], ['ء', 'Hamzah', [0, ''], ''], ['ي', 'Ya', [2, 'below'], ''],
].map(([g, name, dots, fam], i) => ({ id: 'h' + (i + 1), i, g, name, dots, fam, ...IQRA[i] }));
export const MENGAJI_UNITS = [['Alif to Jim', 0, 5], ['Ha to Zai', 5, 11], ['Sin to Za', 11, 17], ['Ain to Mim', 17, 24], ['Nun to Ya', 24, 29]];

/* ---------- Class list ---------- */
export const CLASS_LIST = [
  { id: 'malay', name: 'Bahasa Malaysia', sub: 'Warna, nombor, haiwan', color: '#C92A2A', soft: '#FFF5F5', bar: '#FA5252', icon: '<b class="ci-txt">BM</b>', ready: true },
  { id: 'reading', name: 'Reading', sub: 'Sounds and first words', color: '#E8590C', soft: '#FFF4E6', bar: '#FD7E14', icon: '<b class="ci-txt">Aa</b>', ready: true },
  { id: 'maths', name: 'Maths', sub: 'Numbers, shapes, positions', color: '#1971C2', soft: '#E7F5FF', bar: '#339AF0', icon: '<b class="ci-txt">1+2</b>', ready: true },
  { id: 'mengaji', name: 'Mengaji', sub: "Iqra' 1: a, ba, ta", color: '#2F9E44', soft: '#EBFBEE', bar: '#40C057', icon: '<b class="ci-ar" lang="ar">أَ بَ</b>', ready: true },
  { id: 'writing', name: 'Writing', sub: 'Lines, curves, letters', color: '#C2255C', soft: '#FFF0F6', bar: '#F06595', icon: '<svg viewBox="0 0 28 28"><path d="M4 24 L6 18 L19 5 L23 9 L10 22Z" fill="#F783AC"/><path d="M4 24 L6 18 L10 22Z" fill="#1F2A44"/></svg>', ready: true },
  { id: 'science', name: 'Science', sub: 'Senses, animals, weather', color: '#6741D9', soft: '#F3F0FF', bar: '#845EF7', icon: '<svg viewBox="0 0 28 30"><path d="M10 2 H18 M11 2 V11 L3 25 Q2 28 6 28 H22 Q26 28 25 25 L17 11 V2" fill="none" stroke="#7048E8" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 21 H22 L24 25 Q25 27 22 27 H6 Q3 27 4 25Z" fill="#B197FC"/></svg>', ready: true },
  { id: 'world', name: 'My World', sub: 'Family, helpers, safety', color: '#087F5B', soft: '#E6FCF5', bar: '#20C997', icon: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="#63E6BE"/><path d="M7 11 Q12 8 14 12 Q16 17 11 19 Q8 21 9 25 M18 5 Q17 10 22 11 Q26 12 26 16" stroke="#0CA678" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>', ready: true },
];

/* ---------- Reading: listening games and blending words ---------- */
export const RHYMES = [['cat', '🐱', 'hat', '🎩'], ['dog', '🐶', 'frog', '🐸'], ['bee', '🐝', 'tree', '🌳'], ['cake', '🍰', 'snake', '🐍'], ['star', '⭐', 'car', '🚗'], ['mouse', '🐭', 'house', '🏠'], ['goat', '🐐', 'boat', '⛵'], ['moon', '🌙', 'spoon', '🥄']];
export const SYLLABLES = [['cat', '🐱', ['cat']], ['sun', '☀️', ['sun']], ['dog', '🐶', ['dog']], ['apple', '🍎', ['ap', 'ple']], ['tiger', '🐯', ['ti', 'ger']], ['monkey', '🐵', ['mon', 'key']], ['rabbit', '🐰', ['rab', 'bit']], ['banana', '🍌', ['ba', 'na', 'na']], ['elephant', '🐘', ['el', 'e', 'phant']], ['butterfly', '🦋', ['but', 'ter', 'fly']]];
export const BLENDS = [
  [['pin', '📌'], ['pan', '🍳'], ['tap', '🚰'], ['ant', '🐜'], ['tin', '🥫'], ['sit', '🪑'], ['nap', '😴']],
  [['dog', '🐶'], ['cat', '🐱'], ['pig', '🐷'], ['pot', '🍲'], ['map', '🗺️'], ['cap', '🧢'], ['kid', '🧒'], ['dig', '⛏️']],
  [['bed', '🛏️'], ['hen', '🐔'], ['sun', '☀️'], ['bus', '🚌'], ['cup', '☕'], ['hat', '🎩'], ['bug', '🐛'], ['bat', '🦇']],
  [['fox', '🦊'], ['box', '📦'], ['leg', '🦵'], ['jam', '🍯'], ['van', '🚐'], ['web', '🕸️'], ['six', '6️⃣'], ['zip', '🤐']],
];

/* ---------- Bahasa Malaysia (KSPK themes) ---------- */
// [malay word, picture (emoji or {c: colour}), English meaning]
export const MALAY_UNITS = [
  ['Salam', [
    ['Salam dan sapaan', [['Assalamualaikum', '👋', 'peace be upon you'], ['Selamat pagi', '🌅', 'good morning'], ['Selamat malam', '🌙', 'good night']]],
    ['Kata sopan', [['Terima kasih', '🙏', 'thank you'], ['Sama-sama', '😊', "you're welcome"], ['Maaf', '🥺', 'sorry']]],
  ]],
  ['Warna', [
    ['Warna 1', [['merah', { c: '#E03131' }, 'red'], ['biru', { c: '#1C7ED6' }, 'blue'], ['kuning', { c: '#FCC419' }, 'yellow']]],
    ['Warna 2', [['hijau', { c: '#2F9E44' }, 'green'], ['oren', { c: '#FD7E14' }, 'orange'], ['ungu', { c: '#7048E8' }, 'purple']]],
    ['Warna 3', [['hitam', { c: '#212529' }, 'black'], ['putih', { c: '#FFFFFF' }, 'white'], ['merah jambu', { c: '#F783AC' }, 'pink']]],
  ]],
  ['Nombor', [
    ['Satu hingga tiga', [['satu', { n: 1 }, 'one'], ['dua', { n: 2 }, 'two'], ['tiga', { n: 3 }, 'three']]],
    ['Empat hingga enam', [['empat', { n: 4 }, 'four'], ['lima', { n: 5 }, 'five'], ['enam', { n: 6 }, 'six']]],
    ['Tujuh hingga sepuluh', [['tujuh', { n: 7 }, 'seven'], ['lapan', { n: 8 }, 'eight'], ['sembilan', { n: 9 }, 'nine'], ['sepuluh', { n: 10 }, 'ten']]],
  ]],
  ['Haiwan', [
    ['Haiwan 1', [['kucing', '🐱', 'cat'], ['ayam', '🐔', 'chicken'], ['ikan', '🐟', 'fish']]],
    ['Haiwan 2', [['lembu', '🐄', 'cow'], ['gajah', '🐘', 'elephant'], ['burung', '🐦', 'bird']]],
    ['Haiwan 3', [['arnab', '🐰', 'rabbit'], ['itik', '🦆', 'duck'], ['kambing', '🐐', 'goat']]],
  ]],
  ['Badan saya', [
    ['Muka saya', [['mata', '👀', 'eyes'], ['hidung', '👃', 'nose'], ['mulut', '👄', 'mouth']]],
    ['Badan saya', [['telinga', '👂', 'ear'], ['tangan', '✋', 'hand'], ['kaki', '🦶', 'foot']]],
  ]],
  ['Buah-buahan', [
    ['Buah 1', [['pisang', '🍌', 'banana'], ['epal', '🍎', 'apple'], ['tembikai', '🍉', 'watermelon']]],
    ['Buah 2', [['anggur', '🍇', 'grapes'], ['limau', '🍊', 'orange'], ['nanas', '🍍', 'pineapple']]],
  ]],
];

/* ---------- Science ---------- */
export const SENSES = [
  { id: 'see', part: 'eyes', pic: '👀', verb: 'see', things: ['🌈', '📚', '⭐'], q: [['a rainbow', '🌈'], ['a picture book', '📚']] },
  { id: 'hear', part: 'ears', pic: '👂', verb: 'hear', things: ['🎵', '🔔', '🐶'], q: [['music', '🎵'], ['a bell', '🔔']] },
  { id: 'smell', part: 'nose', pic: '👃', verb: 'smell', things: ['🌸', '🍞', '🧼'], q: [['a flower', '🌸'], ['fresh bread', '🍞']] },
  { id: 'taste', part: 'tongue', pic: '👅', verb: 'taste', things: ['🍦', '🍋', '🍓'], q: [['ice cream', '🍦'], ['a lemon', '🍋']] },
  { id: 'touch', part: 'hands', pic: '✋', verb: 'touch', things: ['🧸', '🌵', '🧊'], q: [['a soft teddy', '🧸'], ['cold ice', '🧊']] },
];
export const HOMES = [
  { id: 'land', name: 'on land', pic: '🌳', animals: ['🐄', '🐘', '🐰', '🦁', '🐐'] },
  { id: 'sea', name: 'in the sea', pic: '🌊', animals: ['🐟', '🐙', '🐳', '🦀', '🐢'] },
  { id: 'sky', name: 'in the sky', pic: '☁️', animals: ['🐦', '🦋', '🦅', '🐝', '🦉'] },
];
export const WEATHER = [
  { id: 'sunny', name: 'sunny', pic: '☀️', wear: '🕶️', wearName: 'sunglasses and a hat' },
  { id: 'rainy', name: 'rainy', pic: '🌧️', wear: '☂️', wearName: 'an umbrella' },
  { id: 'windy', name: 'windy', pic: '🌬️', wear: '🪁', wearName: 'a kite, it will fly!' },
  { id: 'cloudy', name: 'cloudy', pic: '☁️', wear: '🧥', wearName: 'a jacket' },
];

/* ---------- My World ---------- */
export const FAMILY = [['ayah', '👨', 'father'], ['ibu', '👩', 'mother'], ['abang', '👦', 'big brother'], ['kakak', '👧', 'big sister'], ['adik', '👶', 'little one'], ['atuk', '👴', 'grandpa'], ['nenek', '👵', 'grandma']];
export const HELPERS = [
  { id: 'doctor', name: 'doctor', pic: '🧑‍⚕️', does: 'helps us when we are sick', tool: '🩺' },
  { id: 'firefighter', name: 'firefighter', pic: '🧑‍🚒', does: 'puts out fires', tool: '🚒' },
  { id: 'police', name: 'police officer', pic: '👮', does: 'keeps us safe', tool: '🚓' },
  { id: 'teacher', name: 'teacher', pic: '🧑‍🏫', does: 'helps us learn', tool: '📚' },
  { id: 'farmer', name: 'farmer', pic: '🧑‍🌾', does: 'grows our food', tool: '🚜' },
  { id: 'chef', name: 'chef', pic: '🧑‍🍳', does: 'cooks our food', tool: '🍳' },
];
export const TRANSPORT = [
  { id: 'road', name: 'on the road', pic: '🛣️', things: [['car', '🚗'], ['bus', '🚌'], ['bicycle', '🚲']] },
  { id: 'water', name: 'on the water', pic: '🌊', things: [['boat', '⛵'], ['ship', '🚢'], ['canoe', '🛶']] },
  { id: 'air', name: 'in the sky', pic: '☁️', things: [['aeroplane', '✈️'], ['helicopter', '🚁'], ['hot-air balloon', '🎈']] },
];
