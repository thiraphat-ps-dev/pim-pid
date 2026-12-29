/* Everything on stage is a letter: the first letter of its own name.
   ก is the hen (ก ไก่), ห the goose (ห่าน), ฟ is fire (ไฟ). English lessons
   use h, g, F and so on. Glyph boxes are measured once the font is ready, so
   eyes, beaks and hats stay attached whatever the font metrics are.
   Scenes read --d danger 0..1, --p progress 0..1 and --r (rival) from CSS. */
const INK = '#17130f', PAPER = '#fffdf4', RED = '#e5261f', YOLK = '#f4c60b', ORANGE = '#f07c12';
const TH = () => save.lang === 'th';
const tr = (th, en) => (TH() ? th : en);

const boxes = {};
const pen = document.createElement('canvas').getContext('2d');
function box100(c) {
  if (boxes[c]) return boxes[c];
  pen.font = '700 200px Mitr, Thonburi, sans-serif';
  const m = pen.measureText(c);
  return (boxes[c] = { l: -m.actualBoundingBoxLeft / 2, w: (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2, up: m.actualBoundingBoxAscent / 2, h: (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 2 });
}
/* letter with its ink box standing on (x, y), h tall */
function L(c, x, y, h, fill, attr = '') {
  const b = box100(c), s = h / b.h;
  return `<text class="gl" x="${(x - b.l * s).toFixed(1)}" y="${(y - (b.h - b.up) * s).toFixed(1)}" font-size="${(100 * s).toFixed(1)}" fill="${fill}" ${attr}>${c === '<' ? '&lt;' : c}</text>`;
}
const widthOf = (c, h) => (box100(c).w * h) / box100(c).h;
const words = (t, x, y, s, fill = INK, attr = 'text-anchor="middle"') => `<text class="gl" x="${x}" y="${y}" font-size="${s}" fill="${fill}" ${attr}>${t}</text>`;

/* where the face goes, as a fraction of the ink box: eye, beak edge, crown; face: -1 looks left */
const RIG = {
  'ก': { eye: [0.29, 0.15], beak: [0.02, 0.27], top: [0.54, 0.05], tail: [0.93, 0.32], face: -1 },
  h: { eye: [0.2, 0.13], beak: [0.02, 0.17], top: [0.21, 0.01], tail: [0.94, 0.5], face: -1 },
  'ห': { eye: [0.21, 0.17], beak: [0.02, 0.22], top: [0.21, 0.01], face: -1 },
  g: { eye: [0.33, 0.2], beak: [0.02, 0.25], top: [0.45, 0.02], face: -1 },
  'ย': { eye: [0.22, 0.16], beak: [0.03, 0.24], top: [0.24, 0.02], face: -1 },
  'ซ': { eye: [0.24, 0.24], beak: [0.03, 0.32], top: [0.3, 0.02], face: -1 },
  n: { eye: [0.25, 0.2], beak: [0.02, 0.28], top: [0.4, 0.03], face: -1 },
  'ป': { eye: [0.79, 0.12], beak: [0.98, 0.17], top: [0.79, 0.01], face: 1 },
  d: { eye: [0.79, 0.12], beak: [0.98, 0.17], top: [0.79, 0.01], face: 1 },
  'บ': { eye: [0.79, 0.16], beak: [0.98, 0.25], top: [0.79, 0.01], face: 1 },
  B: { eye: [0.62, 0.2], beak: [0.9, 0.27], top: [0.48, 0.01], face: 1 },
  'ต': { eye: [0.27, 0.2], beak: [0.04, 0.3], top: [0.5, 0.06], tail: [0.95, 0.35], face: -1 },
  r: { eye: [0.24, 0.17], beak: [0.02, 0.27], top: [0.3, 0.02], tail: [0.9, 0.3], face: -1 },
  'พ': { eye: [0.84, 0.17], beak: [0.98, 0.24], top: [0.85, 0.01], face: 1 },
  s: { eye: [0.62, 0.17], beak: [0.93, 0.2], top: [0.55, 0.01], face: 1 },
  'น': { eye: [0.78, 0.17], beak: [0.98, 0.24], top: [0.78, 0.01], face: 1 },
  t: { eye: [0.5, 0.14], beak: [0.72, 0.18], top: [0.42, 0.01], face: 1 },
  'จ': { eye: [0.42, 0.22], beak: [0.06, 0.3], top: [0.5, 0], face: -1 },
  c: { eye: [0.42, 0.22], beak: [0.06, 0.32], top: [0.5, 0], face: -1 },
};
const hats = {
  comb: (f = RED) => `<path fill="${f}" d="M-44 9C-68-30-32-44-22-18-18-58 20-56 18-18 36-42 64-22 42 9Z"/>`,
  bowler: () => `<path fill="${INK}" d="M-44 4V-8H-32V-48Q-32-54-26-54H26Q32-54 32-48V-8H44V4Z"/><path fill="${RED}" d="M-32-20H32V-9H-32Z"/>`,
  chef: () => `<path fill="${PAPER}" d="M-36 8V-22C-66-34-54-74-26-66-20-92 22-92 28-66 56-74 66-34 38-22V8Z"/><path d="M-36-8H38" stroke="${RED}" stroke-width="7"/>`,
  cap: () => `<path fill="${RED}" d="M-62 16C-70-60 70-66 62 16Z"/><g fill="${PAPER}"><circle cx="-26" cy="-12" r="7"/><circle cx="4" cy="-28" r="7"/><circle cx="30" cy="-8" r="7"/></g><path d="M-68 16H68" stroke="${PAPER}" stroke-width="13" stroke-linecap="round"/>`,
  bun: () => `<circle cy="-14" r="24" fill="${PAPER}"/><path d="M-36-34L36 2" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`,
  none: () => '',
};
/* a letter with legs; feet stand on (x, y) */
function actor(c, o) {
  const { x, y, h, fill = INK, hat = 'none', legs = ORANGE, beak = ORANGE, cls = '', run = false, leg = 0.3, eyeR = 25, brow = '', specs = false, tail = false, extra = '' } = o;
  const r = RIG[c], w = widthOf(c, h), u = h / 185, ll = h * leg, top = -h - ll, f = r.face;
  const at = ([a, b]) => [a * w, top + b * h];
  const [ex, ey] = at(r.eye), [bx, by] = at(r.beak), [tx, ty] = at(r.top);
  const foot = (px, k) => `<g transform="translate(${px} ${-ll - 4})"><g class="leg ${k}"><path d="M0 0L${f * -8 * u} ${ll * 0.5} ${f * -2 * u} ${ll}H${f * 24 * u}" fill="none" stroke="${legs}" stroke-width="${12 * u}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  const tl = tail && r.tail ? `<g transform="translate(${at(r.tail).join(' ')}) scale(${u})"><path class="tail" fill="${tail}" d="M-14 34C44 24 62-22 44-44 24-20 6-14-14-12Z"/></g>` : '';
  const crown = `<g transform="translate(${tx} ${ty}) scale(${u})">${hats[hat]()}</g>`;
  return `<g transform="translate(${x} ${y})"><g class="bird ${run ? 'run' : ''} ${cls}">${leg ? foot(w * 0.24, 'l1') + foot(w * 0.76, 'l2') : ''}<g class="torso">
    ${tl}${hat === 'comb' ? crown : ''}${L(c, 0, -ll, h, fill)}${extra ? extra(w, top, u) : ''}
    <g transform="translate(${bx} ${by}) scale(${-f * u} ${u})"><path class="beak-low" d="M4 6L-44 16 6 26Z" fill="${beak}" style="filter:brightness(.8)"/><path d="M6-18L-62 8 6 16Z" fill="${beak}"/></g>
    <g transform="translate(${ex} ${ey}) scale(${u})"><circle r="${eyeR}" fill="${PAPER}" ${fill === PAPER ? `stroke="${INK}" stroke-width="6"` : ''}/><circle class="pupil" cx="${f * 8}" cy="3" r="${eyeR * 0.42}" fill="${INK}"/><circle class="lid" r="${eyeR + 1.5}" fill="${fill === PAPER ? '#d9d2be' : fill === INK ? '#6a5f52' : fill}"/>${specs ? `<circle r="${eyeR + 5}" fill="none" stroke="${RED}" stroke-width="7"/><path d="M${-f * 30} 0H${-f * 62}" stroke="${RED}" stroke-width="7"/>` : ''}${brow ? `<path class="brow" d="M${-f * 30} ${brow === 'mad' ? -40 : -30}L${f * 30} ${brow === 'mad' ? -22 : -42}" stroke="${fill === INK ? PAPER : INK}" stroke-width="11" stroke-linecap="round"/>` : ''}</g>
    ${hat === 'comb' ? '' : crown}</g></g></g>`;
}
const C = { hen: () => tr('ก', 'h'), goose: () => tr('ห', 'g'), granny: () => tr('ย', 'n'), duck: () => tr('ป', 'd'), boss: () => tr('บ', 'B'), rival: () => tr('ต', 'r'), chick: () => tr('จ', 'c') };
const hen = (o) => actor(C.hen(), { hat: 'comb', tail: INK, cls: 'star', ...o });

const T = 'var(--tint)';
const rect = (x, y, w, h, f, r = 0, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const bubble = (x, y, w, t, s = 26) => `${rect(x, y, w, s * 1.9, PAPER, 6)}<path d="M${x + 24} ${y + s * 1.8}V${y + s * 1.9 + 18}L${x + 50} ${y + s * 1.8}Z" fill="${PAPER}"/>${words(t, x + w / 2, y + s * 1.3, s)}`;
/* a street or skyline out of letters */
const skyline = (list, y = 258) => list.map(([c, x, h]) => L(c, x, y, h, T)).join('');

/* 960 x 320, ground from y=256 */
const SCENES = {
  meeting: () => `${skyline([[tr('ป', 'M'), -170, 190], [tr('ร', 'E'), 20, 190], [tr('ะ', 'E'), 500, 190], [tr('ช', 'T'), 640, 190], [tr('ม', 'S'), 900, 190]])}
    <g transform="translate(0 -16)">${rect(130, 26, 250, 138, PAPER, 4)}<path class="chart" d="M152 52L196 70 230 60 276 112 316 104 354 144" fill="none" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/>${words(tr('กำไร', 'PROFIT'), 154, 146, 20, INK, '')}</g>
    ${actor(tr('พ', 's'), { x: 170, y: 262, h: 74, fill: PAPER, cls: 'asleep', leg: 0.2 })}${actor(tr('น', 't'), { x: 330, y: 262, h: 74, fill: RED, cls: 'asleep s2', leg: 0.2, beak: INK })}
    ${hen({ x: 560, y: 272, h: 172, leg: 0.2, cls: 'star nod' })}
    <g class="zzz">${words(tr('ฟี้', 'Z'), 500, 92, 44, PAPER)}${words(tr('ฟี้', 'z'), 462, 50, 30, PAPER)}</g>
    ${rect(90, 222, 780, 20, INK, 4)}${rect(130, 238, 18, 30, INK)}${rect(812, 238, 18, 30, INK)}${rect(478, 192, 28, 30, PAPER, 3)}<path d="M504 200h10v14h-10" fill="none" stroke="${PAPER}" stroke-width="6"/>`,

  lice: () => `${skyline([[tr('ผ', 'H'), -190, 230], [tr('ม', 'A'), 30, 230], [tr('ค', 'I'), 700, 230], [tr('น', 'R'), 860, 230]])}
    ${hen({ x: 290, y: 520, h: 400, leg: 0 })}
    ${(TH() ? [[396, 62], [450, 34], [512, 14], [570, 36], [628, 66], [660, 128], [474, 74], [560, 80]] : [[330, 46], [368, 20], [410, 10], [452, 28], [486, 60], [560, 226], [640, 236], [400, 64]]).map(([x, y], i) => `<g class="louse" style="--i:${i}"><g transform="translate(${x - 40} ${y})"><g class="bop" style="animation-delay:-${i * 0.13}s"><path d="M-12 8L-22 20M-3 10L-7 23M6 10L9 23M14 8L24 20" stroke="${PAPER}" stroke-width="4" stroke-linecap="round"/>${L(tr('ห', 'L'), -15, 12, 32, PAPER)}<circle cx="-6" cy="-10" r="6" fill="${YOLK}"/><circle cx="-7" cy="-10" r="2.6" fill="${INK}"/><path class="party" d="M-14-20L-2-44 8-19Z" fill="${YOLK}"/></g></g></g>`).join('')}
    ${rect(724, 96, 176, 78, PAPER, 4)}${rect(804, 172, 12, 90, INK)}${words(tr('หมู่บ้านหงอนวิลล์', 'COMB VILLAGE'), 812, 128, 19)}${words(tr('จองด่วน', 'last units'), 812, 158, 19, RED)}`,

  debt: () => `<g class="scroll">${[-1, 0, 1, 2].map((i) => `<g transform="translate(${i * 640} 0)">${skyline([[tr('บ', 'B'), 0, 120], [tr('ร', 'S'), 140, 90], [tr('บ', 'H'), 250, 158], [tr('ต', 'T'), 410, 108], [tr('ธ', 'P'), 530, 134]])}</g>`).join('')}</g>
    <g class="scroll fast"><path d="M-900 290H1900" stroke="var(--wall)" stroke-width="7" stroke-dasharray="52 52"/></g>
    <g class="chaser">${actor(C.goose(), { x: 560, y: 288, h: 178, fill: PAPER, legs: RED, hat: 'bowler', brow: 'mad', run: true, leg: 0.28 })}${rect(720, 74, 104, 42, INK, 4)}${words(tr('ดอกเบี้ย', 'interest'), 772, 102, 20, PAPER)}</g>
    <g class="trip">${hen({ x: 270, y: 288, h: 158, run: true, leg: 0.3 })}</g>`,

  sneak: () => `<circle cx="800" cy="72" r="40" fill="${PAPER}"/><circle cx="784" cy="64" r="34" fill="var(--wall)"/>${[[60, 40, 30], [300, 24, 22], [600, 50, 30], [930, 140, 24], [-120, 90, 34], [1060, 60, 30]].map(([x, y, h]) => L(tr('ด', 'S'), x, y + h, h, T)).join('')}
    ${rect(20, 206, 200, 34, RED, 6)}${rect(20, 188, 66, 32, PAPER, 8)}${rect(4, 150, 16, 110, INK, 3)}${rect(208, 206, 14, 54, INK, 3)}
    <g class="rock"><path d="M390 268Q470 292 560 268" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>${rect(552, 110, 15, 158, INK, 5)}${actor(C.granny(), { x: 420, y: 272, h: 140, fill: PAPER, hat: 'bun', specs: true, cls: 'granny', leg: 0.18 })}</g>
    <g class="snore">${words(tr('คร่อก', 'zzz'), 380, 84, 30, PAPER)}</g><g class="alarm">${words(tr('หืม!?', 'HM!?'), 370, 84, 50, YOLK)}</g>
    <g class="walker">${hen({ x: 800, y: 300, h: 130, leg: 0.34, cls: 'star tiptoe' })}</g>`,

  cook: () => `${skyline([[tr('ผ', 'F'), -180, 200], [tr('ด', 'R'), -10, 200], [tr('ข', 'Y'), 760, 200], [tr('า', 'E'), 960, 200]])}
    <g class="fire">${[[262, 118, RED], [330, 150, RED], [408, 122, RED], [300, 92, YOLK], [372, 96, YOLK]].map(([x, h, f], i) => `<g class="fl" style="animation-delay:-${i * 0.07}s">${L(tr('ฟ', 'F'), x, 200, h, f)}</g>`).join('')}</g>
    <g class="toss">${L(tr('ก', 'e'), 312, 152, 28, PAPER)}${L(tr('ข', 'g'), 366, 134, 28, PAPER)}${L(tr('ม', 'o'), 416, 156, 28, PAPER)}</g>
    <path d="M250 178H500C494 236 256 236 250 178Z" fill="${INK}"/><path d="M490 190L590 172" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>${rect(290, 236, 170, 26, INK, 3)}
    ${hen({ x: 574, y: 284, h: 162, leg: 0.26, hat: 'chef' })}
    ${rect(24, 30, 196, 92, INK, 4)}${words(tr('วันนี้มีทุกอย่าง', 'we have it all'), 122, 68, 21, PAPER)}${words(tr('ยกเว้นที่คุณสั่ง', 'except that'), 122, 100, 21, YOLK)}`,

  borrow: () => `${skyline([[tr('ห', 'I'), -120, 170], [tr('น', 'O'), 420, 170], [tr('ส', 'U'), 960, 170]])}
    ${bubble(60, 20, 150, tr('ว่างไหม?', 'you up?'))}
    <g class="duck">${actor(C.duck(), { x: 130, y: 290, h: 176, fill: YOLK, brow: 'sad', leg: 0.22, legs: RED, beak: RED })}</g>
    ${[0, 1, 2, 3, 4].map((i) => `<g class="cash c${i}"><g transform="translate(${800 + i * 12} 214) rotate(${i * 9 - 18})">${rect(-24, -15, 48, 30, PAPER, 3)}${L('฿', -7, 11, 22, '#178a4f')}</g></g>`).join('')}
    ${hen({ x: 570, y: 290, h: 164, leg: 0.28 })}<path d="M770 204L872 182 884 204Z" fill="${INK}"/>${rect(764, 200, 136, 84, RED, 8)}${rect(866, 230, 42, 24, YOLK, 5)}`,

  shower: () => `${skyline([[tr('ส', 'S'), -140, 190], [tr('บ', 'O'), 30, 190], [tr('อ', 'A'), 690, 190], [tr('น', 'P'), 870, 190]])}
    <circle cx="170" cy="92" r="58" fill="${PAPER}"/><g class="clock"><path d="M170 92V50" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g><path d="M170 92L196 106" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${words(tr('นัดบ่ายโมง', 'due 1 pm'), 170, 184, 22)}
    <path d="M746 262V24H640V40" fill="none" stroke="${INK}" stroke-width="13"/><path d="M600 62Q640 16 680 62Z" fill="${INK}"/><g class="drops">${[0, 1, 2, 3, 4, 5].map((i) => `<g style="animation-delay:-${i * 0.21}s">${L(tr('น', 'w'), 596 + ((i * 37) % 76), 88, 17, PAPER)}</g>`).join('')}</g>
    ${hen({ x: 400, y: 306, h: 200, leg: 0.05, hat: 'cap' })}
    <g class="foam" fill="${PAPER}">${[312, 356, 404, 452, 500, 550, 598, 640].map((x, i) => `<circle cx="${x}" cy="${222 - (i % 2) * 12}" r="${24 + (i % 3) * 6}"/>`).join('')}</g>
    ${rect(270, 214, 420, 20, RED, 10)}<path d="M284 232H676C668 296 640 304 604 304H356C318 304 292 296 284 232Z" fill="${RED}"/>
    ${bubble(780, 100, 178, tr('ถึงไหนแล้ว??', 'where r u??'), 23)}`,

  resign: () => `${skyline([[tr('ล', 'Q'), -150, 200], [tr('า', 'U'), 40, 200], [tr('อ', 'I'), 420, 200], [tr('ก', 'T'), 860, 200]])}
    <g class="boss">${actor(C.boss(), { x: 200, y: 262, h: 176, fill: PAPER, leg: 0.1, brow: 'mad', beak: YOLK, extra: (w, top, u) => `<g class="mad">${L(C.boss(), 0, -17.6, 176, RED)}</g>` })}</g>
    <g class="steam">${words(tr('ฮึ่ม', 'GRR'), 150, 76, 36, RED)}${words(tr('ฮึ่ม', 'grr'), 470, 56, 28, RED)}</g>
    ${rect(110, 206, 400, 18, INK, 3)}${rect(136, 220, 18, 44, INK)}${rect(466, 220, 18, 44, INK)}${rect(134, 172, 84, 34, YOLK, 3)}${words(tr('บอส', 'BOSS'), 176, 197, 22)}
    <g class="letter">${rect(500, 128, 84, 58, PAPER, 3)}<path d="M502 131L542 162 582 131" fill="none" stroke="${INK}" stroke-width="6"/></g>
    ${hen({ x: 640, y: 290, h: 164, leg: 0.28 })}`,

  server: () => `${skyline([['{', -150, 230], [';', 60, 150], ['}', 480, 230], ['<', 900, 170]])}
    <g class="blaze">${[[40, 128, RED], [128, 152, RED], [226, 134, RED], [318, 148, RED], [92, 112, YOLK], [186, 128, YOLK], [282, 118, YOLK]].map(([x, h, f], i) => `<g class="fl" style="animation-delay:-${i * 0.07}s">${L('ฟ', x, 190, h, f)}</g>`).join('')}</g>
    ${[60, 172, 284].map((x, i) => `${actor(tr('ซ', 's'), { x: x + 8, y: 190, h: 96, fill: PAPER, leg: 0.12, cls: 'srv s' + i, beak: YOLK })}${rect(x - 8, 188, 102, 74, INK, 5)}${[0, 1, 2].map((k) => `<circle class="led" style="animation-delay:-${(i * 3 + k) * 0.23}s" cx="${x + 12 + k * 20}" cy="208" r="6" fill="${[YOLK, '#6fd0a0', YOLK][k]}"/>`).join('')}${rect(x + 6, 226, 74, 7, '#4a4238', 3)}`).join('')}
    ${rect(430, 20, 212, 122, INK, 8)}<g class="up">${words('200 OK', 536, 84, 42, '#6fd0a0')}</g><g class="down">${words('500 !!', 536, 84, 46, RED)}</g>${rect(452, 108, 168, 12, '#4a4238', 6)}<g class="load">${rect(452, 108, 168, 12, YOLK, 6)}</g>
    ${rect(520, 214, 176, 16, INK, 3)}${rect(536, 226, 16, 40, INK)}${rect(664, 226, 16, 40, INK)}<path d="M560 160L574 210H650V202H586L574 160Z" fill="${PAPER}"/>
    ${hen({ x: 722, y: 290, h: 164, leg: 0.26 })}`,

  office: () => `${skyline([['๑', -160, 190], ['๒', 20, 190], ['๓', 420, 170], ['๙', 880, 190]])}
    ${rect(60, 16, 300, 62, INK, 6)}${words(tr('เรียกคิวที่ ๕', 'now serving 5'), 210, 58, 32, YOLK)}
    ${actor(tr('จ', 'c'), { x: 130, y: 250, h: 140, fill: PAPER, leg: 0, cls: 'clerk', specs: true, beak: YOLK })}
    ${rect(60, 196, 390, 66, INK, 4)}${rect(84, 212, 96, 34, PAPER, 3)}${words(tr('ช่อง ๓', 'desk 3'), 132, 237, 21)}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g class="sheet" style="--i:${i}">${rect(318 + (i % 3) * 5, 182 - i * 15, 104, 13, i % 3 === 1 ? RED : PAPER, 2)}</g>`).join('')}
    <g class="lunch">${rect(226, 150, 176, 58, RED, 4)}${words(tr('พักเที่ยง', 'LUNCH'), 314, 190, 32, PAPER)}</g>
    <g class="queue">${hen({ x: 500, y: 290, h: 160, leg: 0.28 })}${actor(tr('ย', 'n'), { x: 720, y: 288, h: 118, fill: PAPER, hat: 'bun', specs: true, cls: 'asleep' })}${actor(tr('ต', 'r'), { x: 860, y: 288, h: 126, fill: RED, hat: 'comb', legs: YOLK, beak: YOLK, brow: 'mad' })}</g>`,

  race: () => `<g class="crowd">${[...tr('ขคงชดตถทนบปผพฟมยรลวสห', 'abcdefijklmnopqstuvwx')].map((c, i) => `<g style="animation-delay:-${(i * 0.37) % 1}s">${L(c, -250 + i * 70, 150, 50, T)}<circle cx="${-236 + i * 70}" cy="112" r="6" fill="${PAPER}"/><circle cx="${-235 + i * 70}" cy="112" r="2.6" fill="${INK}"/></g>`).join('')}</g>
    ${rect(-900, 150, 2800, 14, PAPER)}<path d="M-900 262H1900" stroke="var(--wall)" stroke-width="6" stroke-dasharray="40 40"/>
    ${rect(96, 40, 10, 270, INK)}${[0, 1, 2, 3, 4, 5].map((i) => rect(6 + (i % 3) * 30, 40 + Math.floor(i / 3) * 28, 30, 28, i % 2 ? INK : PAPER)).join('')}
    <g class="rival">${actor(C.rival(), { x: 760, y: 252, h: 104, fill: RED, hat: 'comb', tail: RED, legs: YOLK, beak: YOLK, run: true, brow: 'mad' })}</g>
    <g class="racer">${hen({ x: 760, y: 312, h: 118, run: true })}</g>`,
};
function sceneSVG(name) {
  return `<svg class="set set-${name}" viewBox="0 0 960 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-2000" y="256" width="5000" height="900" fill="${INK}"/>${SCENES[name]()}</svg>`;
}
const chickSVG = () => `<svg viewBox="-26 -86 86 90" aria-hidden="true">${actor(C.chick(), { x: 0, y: 0, h: 56, fill: YOLK, leg: 0.4, eyeR: 30, legs: ORANGE, beak: RED })}</svg>`;
