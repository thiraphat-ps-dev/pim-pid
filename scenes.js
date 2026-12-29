/* Hand-drawn SVG cast and sets. Scenes read two CSS variables from the stage:
   --d danger 0..1 and --p progress 0..1 (race also reads --r, the rival). */
const INK = '#1e1a34';
const googly = (x, y, r, look = 2) => `<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle class="pupil" cx="${x + look}" cy="${y + 1}" r="${r * 0.42}" fill="${INK}" stroke="none"/></g>`;
const lid = (x, y, r, fill) => `<circle class="lid" cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

function hen(o = {}) {
  const { body = '#fff', wing = '#ece9f7', comb = '#f2384a', shadow = '#4aa8ff', gold = true, big = 1, tail = body, hat = '', lids = true, run = false, extra = '' } = o;
  return `<g class="bird ${run ? 'run' : ''}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <g class="leg l1"><path d="M-10-24V0M-24 0H4" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-10-24V0M-24 0H4" fill="none" stroke="#ffb02e" stroke-width="4"/></g>
    <g class="leg l2"><path d="M20-24V0M6 0H34" fill="none" stroke="${INK}" stroke-width="10"/><path d="M20-24V0M6 0H34" fill="none" stroke="#ffb02e" stroke-width="4"/></g>
    <g class="torso">
      <g fill="${tail}" transform="translate(-48 -66) scale(${big}) translate(48 66)"><path d="M-44-50C-84-44-104-66-98-80-84-78-70-76-52-70Z"/><path d="M-46-62C-84-72-96-98-84-110-72-100-60-94-46-84Z"/></g>
      <path fill="${body}" d="M-58-72C-50-86-28-88-10-92 8-98 14-112 17-132 21-152 36-161 50-160 68-158 76-144 72-126 69-108 67-96 67-76 67-40 42-17 4-17-38-17-66-42-58-72Z"/>
      ${gold ? `<path d="M15-108C28-88 52-86 69-100" fill="none" stroke-width="11"/><path d="M15-108C28-88 52-86 69-100" fill="none" stroke="#ffc933" stroke-width="5"/><circle cx="44" cy="-84" r="8" fill="#ffc933"/>` : ''}
      <g class="wing"><path fill="${wing}" d="M-36-66C-24-82 12-80 24-60 18-54 14-52 8-52 6-44-2-42-8-44-16-36-32-44-36-66Z"/></g>
      <g class="head">
        <path fill="${comb}" transform="translate(44 -158) scale(${big}) translate(-44 158)" d="M27-154C16-170 28-182 37-168 38-190 55-188 53-168 62-182 75-172 63-153Z"/>
        <path class="beak-low" fill="#f08a1d" d="M64-122L88-116 66-106Z"/>
        <path fill="#ffb02e" d="M66-136C80-136 92-130 98-120 86-118 74-117 64-119Z"/>
        <path fill="${comb}" d="M62-108C74-106 74-86 64-86 55-87 54-102 62-108Z"/>
        ${googly(42, -138, 12)}${googly(63, -140, 9)}
        ${lids ? lid(42, -138, 12, shadow) + lid(63, -140, 9, shadow) : ''}
        ${hat}${extra}
      </g>
    </g></g>`;
}
function goose(o = {}) {
  const { body = '#fff', wing = '#e3e6ee', h = 90, hat = '' } = o;
  const y = -70 - h;
  return `<g class="bird ${o.run ? 'run' : ''}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <g class="leg l1"><path d="M-12-24V0M-24 0H8" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-12-24V0M-24 0H8" fill="none" stroke="#ff8a3c" stroke-width="4"/></g>
    <g class="leg l2"><path d="M16-24V0M4 0H34" fill="none" stroke="${INK}" stroke-width="10"/><path d="M16-24V0M4 0H34" fill="none" stroke="#ff8a3c" stroke-width="4"/></g>
    <g class="torso">
      <path fill="none" stroke-width="34" d="M34-56C62-80 36-${70 + h * 0.6} 46${y}"/>
      <path fill="${body}" d="M-88-84C-60-82-40-92-8-92 34-92 56-74 56-52 56-28 32-16 0-16-44-16-70-42-88-84Z"/>
      <path fill="none" stroke="${body}" stroke-width="26" d="M34-56C62-80 36-${70 + h * 0.6} 46${y}"/>
      <g class="wing"><path fill="${wing}" d="M-46-66C-30-82 14-80 30-60 14-38-28-36-46-66Z"/></g>
      <g class="head"><path class="beak-low" fill="#e56a1f" d="M62 ${y + 6}L92 ${y + 12} 62 ${y + 18}Z"/><path fill="#ff8a3c" d="M62 ${y - 8}C80 ${y - 8} 94 ${y} 102 ${y + 8}L62 ${y + 9}Z"/>
      <circle cx="50" cy="${y}" r="21" fill="${body}"/>${googly(48, y - 5, 9)}${googly(64, y - 6, 7)}<path class="brow" d="M36 ${y - 20}L74 ${y - 12}" fill="none" stroke-width="5"/>${hat}</g>
    </g></g>`;
}
const at = (x, y, s, inner, cls = '', flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="${cls}">${inner}</g></g>`;
const box = (x, y, w, h, f, r = 6, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
const note = (x, y, i) => `<g class="cash c${i}"><g transform="translate(${x} ${y})">${box(-24, -13, 48, 26, '#7ddb8c', 4)}<circle r="7" fill="#d9f7dc"/></g></g>`;
const CHEF = `<path fill="#fff" d="M22-160C2-172 10-196 28-192 32-212 62-212 64-192 84-194 88-170 68-160L66-150H24Z"/>`;
const CAP = `<path fill="#ff9ad1" d="M12-146C8-184 32-196 48-194 70-194 82-172 74-146 54-154 34-154 12-146Z"/><circle cx="30" cy="-172" r="4" fill="#fff" stroke="none"/><circle cx="54" cy="-178" r="4" fill="#fff" stroke="none"/><circle cx="62" cy="-162" r="4" fill="#fff" stroke="none"/>`;
const SPECS = `<g fill="none" stroke-width="4"><circle cx="42" cy="-138" r="15"/><circle cx="65" cy="-139" r="12"/><path d="M27-138L14-142"/></g>`;

/* view box 0 0 960 320, floor line at y=250 */
const SCENES = {
  meeting: () => `${box(90, 34, 330, 160, '#fff', 8)}<path d="M120 70L190 92 240 84 300 138 390 166" fill="none" stroke="#f2384a" stroke-width="7"/><path d="M372 150L392 168 366 176" fill="none" stroke="#f2384a" stroke-width="7"/>
    <text x="118" y="182" class="t" font-size="20">กำไร (มั้ง)</text>
    ${at(190, 262, 0.72, hen({ body: '#c9b39b', wing: '#b39a80', gold: false, shadow: '#a58a70' }), 'asleep')}${at(320, 262, 0.72, hen({ body: '#8f93ad', wing: '#7b7f9c', gold: false, shadow: '#6f7390' }), 'asleep')}
    ${at(640, 266, 1.18, hen(), 'star nod')}<g class="zzz"><text x="750" y="70" class="t" font-size="42">ฟี้</text><text x="800" y="40" class="t" font-size="28">ฟี้</text></g>
    ${box(60, 238, 840, 26, '#b8683a', 10)}${box(120, 262, 24, 80, '#96502a', 2)}${box(816, 262, 24, 80, '#96502a', 2)}
    <g>${box(500, 206, 34, 32, '#fff', 5)}<path d="M534 214C550 212 550 232 534 230" fill="none"/></g>`,
  lice: () => `<g>${at(440, 470, 2.35, hen(), 'star')}</g>
    ${[[500, 62], [548, 26], [600, 66], [470, 118], [618, 98], [436, 172], [416, 226], [386, 256]].map(([x, y], i) => `<g class="louse" style="--i:${i}"><g transform="translate(${x} ${y})"><g class="bop" style="animation-delay:-${i * 0.13}s"><path d="M-12 8L-20 16M-4 12L-6 22M6 12L8 22M14 8L22 16" fill="none"/><ellipse rx="19" ry="13" fill="#8c5a3c"/><circle cx="-6" cy="-4" r="5" fill="#fff" stroke-width="3"/><circle cx="7" cy="-4" r="5" fill="#fff" stroke-width="3"/><path d="M-4 5Q1 9 6 5" fill="none" stroke-width="3"/><path class="party" d="M-9-12L0-32 9-12Z" fill="#ffd02e"/></g></g></g>`).join('')}
    <g>${box(716, 70, 150, 92, '#fff', 8)}<path d="M790 162V250" stroke-width="9"/><text x="791" y="107" class="t" font-size="17" text-anchor="middle">หมู่บ้านหงอนวิลล์</text><text x="791" y="140" class="t" font-size="20" text-anchor="middle">จองด่วน</text></g>`,
  debt: () => `<g class="scroll">${[0, 1, 2, 3].map((i) => `<g transform="translate(${i * 480} 0)">${box(20, 90, 130, 170, '#ff8f7a', 4)}${box(40, 112, 34, 34, '#fff3c4')}${box(94, 112, 34, 34, '#fff3c4')}${box(56, 184, 50, 76, '#7a3b52')}${box(190, 130, 180, 130, '#ffd27d', 4)}<path d="M180 150L198 112H362L380 150Z" fill="#f2566b"/><text x="280" y="202" class="t" font-size="26" text-anchor="middle">โรงจำนำ</text><path d="M426 260V130" stroke-width="12"/><circle cx="426" cy="112" r="44" fill="#4fb286"/></g>`).join('')}</g>
    <path d="M-900 250H1900" stroke-width="5"/><g class="scroll fast"><path d="M0 294H1920" stroke="#fff" stroke-width="7" stroke-dasharray="70 50"/></g>
    <g class="chaser">${at(330, 296, 1, goose({ run: true }), 'angry')}<g>${box(330, 60, 142, 46, '#fff', 12)}<text x="401" y="91" class="t" font-size="24" text-anchor="middle">ดอกเบี้ย!</text></g></g>
    ${at(650, 296, 1.1, hen({ run: true }), 'star trip')}`,
  sneak: () => `${box(110, 46, 120, 120, '#1c2350', 8)}<circle cx="184" cy="88" r="24" fill="#ffe9a8"/><path d="M170 46V166M110 106H230"/>
    ${box(690, 196, 230, 62, '#8a5a3b', 8)}${box(700, 168, 210, 44, '#ff8fa8', 14)}${box(846, 146, 66, 36, '#fff', 14)}${box(912, 116, 16, 144, '#6b4229', 4)}
    <g class="rock"><path d="M390 292Q470 318 550 292" fill="none" stroke-width="9"/>${box(388, 130, 18, 150, '#6b4229', 6)}${at(456, 282, 0.98, hen({ body: '#cfd3e6', wing: '#b4b9d4', shadow: '#aab0cc', gold: false, extra: SPECS }), 'granny')}</g>
    <g class="snore"><text x="556" y="96" class="t w" font-size="30">คร่อก</text></g><g class="alarm"><text x="548" y="84" class="t w" font-size="52">หืม!?</text></g>
    <g class="walker">${at(90, 302, 0.98, hen(), 'star tiptoe')}</g>`,
  cook: () => `${box(60, 40, 220, 120, '#2f6b4f', 6)}<text x="170" y="82" class="t w" font-size="25" text-anchor="middle">วันนี้มี</text><text x="170" y="116" class="t w" font-size="22" text-anchor="middle">ทุกอย่าง ยกเว้น</text><text x="170" y="144" class="t w" font-size="22" text-anchor="middle">ที่ลูกค้าสั่ง</text>
    ${at(392, 276, 1.2, hen({ hat: CHEF }), 'star')}
    <g class="fire"><path d="M560 214C520 160 566 130 570 84 600 110 606 60 640 30 648 80 690 84 686 130 716 124 724 170 690 214Z" fill="#ff6a2b"/><path d="M590 214C572 180 600 162 606 128 630 140 634 110 646 96 652 140 684 160 662 214Z" fill="#ffd02e"/></g>
    <g class="toss"><circle cx="596" cy="180" r="10" fill="#7ddb8c"/><rect x="616" y="164" width="24" height="14" rx="4" fill="#ffb199"/><circle cx="656" cy="182" r="9" fill="#f2384a"/></g>
    <path d="M540 196H710C704 244 546 244 540 196Z" fill="#4b4a63"/><path d="M544 208L476 190" stroke-width="13"/>${box(520, 240, 212, 22, '#b9bccf', 4)}${box(300, 258, 560, 90, '#ffb85c', 6)}<path d="M770 258V214M752 214H788L784 178H756Z" fill="#fff"/>`,
  borrow: () => `<g>${box(74, 58, 170, 74, '#fff', 14)}<text x="159" y="104" class="t" font-size="30" text-anchor="middle">ว่างไหม?</text></g>
    <g class="duck">${at(250, 286, 1.15, goose({ body: '#ffd84a', wing: '#f5bd2b', h: 40 }), 'sorry')}</g>
    ${at(690, 286, 1.2, hen(), 'star', true)}
    <g><path d="M766 206H900A12 12 0 0 1 912 218V282H754V218A12 12 0 0 1 766 206Z" fill="#a35a35"/><path d="M766 206L880 176 896 206Z" fill="#c97a4c"/>${box(874, 230, 44, 28, '#ffc933', 8)}</g>${[0, 1, 2, 3, 4].map((i) => note(800 + i * 14, 204, i)).join('')}`,
  shower: () => `<g opacity=".55" stroke="#fff" stroke-width="3"><path d="M-900 70H1900M-900 140H1900M-900 210H1900"/><path d="M80 0V70M240 0V70M720 0V70M880 0V70M160 70V140M800 70V140M80 140V210M880 140V210"/></g>
    <circle cx="180" cy="100" r="52" fill="#fff"/><g class="clock"><path d="M180 100V62" stroke-width="6"/></g><path d="M180 100L204 112" stroke-width="7"/><text x="180" y="186" class="t" font-size="20" text-anchor="middle">นัดบ่ายโมง</text>
    <path d="M700 250V40H590V58" fill="none" stroke-width="9"/><path d="M560 74A30 24 0 0 1 620 74Z" fill="#c9cedf"/><g class="drops" stroke="#2f8fd8">${[0, 1, 2, 3, 4].map((i) => `<path d="M${566 + i * 12} 86V106" style="animation-delay:-${i * 0.17}s"/>`).join('')}</g>
    ${at(470, 316, 1.25, hen({ hat: CAP }), 'star')}
    <g class="foam" fill="#fff">${[340, 384, 430, 476, 524, 572, 618].map((x, i) => `<circle cx="${x}" cy="${222 - (i % 2) * 10}" r="${24 + (i % 3) * 5}"/>`).join('')}</g>
    <path d="M300 214H670C666 292 640 306 600 306H370C330 306 304 292 300 214Z" fill="#fff"/>${box(286, 206, 398, 20, '#fff', 10)}<path d="M360 306L350 322M610 306L620 322" stroke-width="9"/>
    <g>${box(716, 92, 190, 60, '#fff', 14)}<text x="811" y="130" class="t" font-size="24" text-anchor="middle">ถึงไหนแล้ว??</text></g>`,
  resign: () => `${box(90, 50, 150, 100, '#fff', 6)}<text x="165" y="92" class="t" font-size="20" text-anchor="middle">พนักงานคือ</text><text x="165" y="122" class="t" font-size="20" text-anchor="middle">ครอบครัว</text>
    ${at(640, 266, 1.25, hen({ body: '#d98b4f', wing: '#b86d35', tail: '#2f6b6b', big: 1.35, gold: false, shadow: '#b86d35' }), 'boss', true)}
    <g class="steam" fill="#fff"><circle cx="546" cy="42" r="15"/><circle cx="524" cy="22" r="11"/><circle cx="650" cy="42" r="15"/><circle cx="674" cy="22" r="11"/></g>
    ${at(300, 272, 1.1, hen(), 'star')}${box(430, 236, 430, 24, '#8a5a3b', 8)}${box(456, 258, 24, 90, '#6b4229', 2)}${box(812, 258, 24, 90, '#6b4229', 2)}
    <g><path d="M720 236V192H830V236Z" fill="#e8b67a"/><path d="M742 192V158M742 158C722 154 722 128 742 134 746 116 766 128 758 146Z" fill="#4fb286"/>${box(786, 164, 22, 30, '#fff', 3)}</g><g class="letter">${box(440, 176, 66, 48, '#fff', 4)}<path d="M440 180L473 206 506 180" fill="none"/></g>`,
  race: () => `<g fill="#fff"><ellipse cx="180" cy="60" rx="64" ry="20"/><ellipse cx="560" cy="40" rx="80" ry="22"/></g>
    <path d="M-900 190H1900" stroke="#fff" stroke-width="12"/>${[-60, 60, 180, 300, 420, 540, 660, 780, 900].map((x) => `<path d="M${x} 170V212" stroke="#fff" stroke-width="12"/>`).join('')}
    <path d="M880 80V310" stroke-width="8"/><path d="M880 80H950V130H880Z" fill="#fff"/><path d="M880 80H915V105H880ZM915 105H950V130H915Z" fill="${INK}"/>
    <g class="rival">${at(80, 244, 0.86, hen({ body: '#d98b4f', wing: '#b86d35', tail: '#2f6b6b', big: 1.45, gold: false, shadow: '#b86d35', run: true }))}</g>
    <g class="racer">${at(80, 308, 0.98, hen({ run: true }), 'star')}</g>`,
};
function sceneSVG(name) {
  return `<svg class="set set-${name}" viewBox="0 0 960 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-2000" y="250" width="5000" height="900" fill="var(--floor)"/><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none">${SCENES[name]()}</g></svg>`;
}
