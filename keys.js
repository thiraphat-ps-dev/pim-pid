/* Key by key: the slow, thorough way to meet the board. A unit teaches two keys
   (four for English capitals): see the reach, press it home and back, swap, mix with
   older keys, type words, then a short exam graded on the new keys alone. A failed
   exam brings back only the keys that went wrong.
   Units belong to episodes 1-8 and come before their story; the rest are rare keys. */
const SHIFT_UNITS = {
  th: ['โ็', 'ู์', 'ฉษ', 'ธณ', 'ศซ', 'ญฮ', '๊๋', 'ฐ?'],
  en: ['FJDK', 'SLAG', 'HRUE', 'IWOT', 'YMNB', 'CPV?', 'QZX:'],
};
const RARE_UNITS = {
  th: ['ฎฑ', 'ฏฒ', 'ฆฌ', 'ฬฯ', 'ฤฦ', '๑๒', '๓๔', '๕๖', '๗๘', '๙๐', '.,', '()', '"%', '฿+', '_ฃ', 'ๅฅ'],
  en: ['!"', '<>', '()', '@#', '$%', '&*', '_+', '{}', '^~', '|\\', '`'],
};
const NOT_YET = 'ๅ'; // on the number row, but almost nobody needs it
let unitBook = {};
function units(L = save.lang) {
  if (unitBook[L]) return unitBook[L];
  const out = [], add = (ep, chars) => chars.length && out.push({ id: chars.join(''), ep, chars });
  const at = (code) => { for (let r = 0; r < 4; r++) { const c = ROWS[r].indexOf(code); if (c >= 0) return [...CHARS[L].base[r]][c]; } };
  EPISODES.forEach((e, i) => {
    if (e.keys === 'SHIFT') return SHIFT_UNITS[L].forEach((s) => add(i, [...s])); const k = e.keys.split(' ').filter(Boolean), n = k.length;
    const pairs = n === 4 ? [k.slice(0, 2), k.slice(2)] : n === 3 ? [k.slice(0, 2), k.slice(2)] : Array.from({ length: n / 2 }, (_, j) => [k[n / 2 - 1 - j], k[n / 2 + j]]); // index fingers first, then outwards
    pairs.forEach((p) => add(i, p.map(at).filter((c) => c !== NOT_YET)));
  });
  RARE_UNITS[L].forEach((s) => add(9, [...s])); return (unitBook[L] = out);
}
const unitsOf = (i) => units().filter((u) => u.ep === i);
const unitDone = (u) => save.unit[save.lang][u.id] >= 1 || u.chars.every((c) => learnt(c) >= 1); // someone who already types these cleanly may move on
const nextUnit = (i) => unitsOf(i).find((u) => !unitDone(u));

/* ---------- material ---------- */
let wordBook = {};
/* every short word on the site, cut out of its sentences */
function wordsAll(L = save.lang) {
  if (wordBook[L]) return wordBook[L];
  const text = [...EPISODES.flatMap((e, i) => [...e[L].words, ...e[L].lines, POOL[i][L].w, ...POOL[i][L].l]), ...[...MORE, ...SEASON2].flatMap((e) => [...e[L].words, ...e[L].lines]), ...DAILY.flatMap((d) => d[L === 'th' ? 3 : 4]), ...(L === 'th' ? SPECIALS.gov.chapters.flatMap((c) => [...c.words, ...c.lines]) : [])];
  const sg = L === 'th' && window.Intl?.Segmenter ? new Intl.Segmenter('th', { granularity: 'word' }) : null, parts = text.flatMap((t) => t.split(' ')).flatMap((w) => (sg ? [w, ...[...sg.segment(w)].map((x) => x.segment)] : [w]));
  return (wordBook[L] = [...new Set(parts)].filter((w) => { const n = [...w].length; return n > 1 && n < 9 && !/^[\u0E30-\u0E3A\u0E45-\u0E4E]/.test(w); }));
}
const HOME_AT = { 0: 0, 1: 1, 2: 2, 3: 3, 5: 6, 6: 7, 7: 8, 8: 9 };
const homeOf = (c) => [...CHARS[save.lang].base[2]][HOME_AT[KEYS[save.lang][c].finger]];
/* a vowel or tone mark needs a letter to sit on */
const seat = (c, met) => (MARK.test(c) || c === 'ำ' ? (met.has('ก') ? 'ก' : 'ด') + c : c);
function unitLines(u, only) {
  const L = save.lang, all = units(), fresh = only || u.chars, met = new Set([...all.slice(0, all.indexOf(u) + 1).flatMap((x) => x.chars)]), s = (c) => seat(c, met), W = weak();
  const old = [...met].filter((c) => !u.chars.includes(c)), oldies = old.length > 14 ? shuffle(old).sort((a, b) => W.includes(b) - W.includes(a)).slice(0, 10) : old, steps = [];
  /* groups where every other press or so is a new key, shared out evenly */
  const mix = (groups, len = 3) => { let k = Math.floor(Math.random() * fresh.length); return Array.from({ length: groups }, () => shuffle(Array.from({ length: len }, (_, j) => (j < Math.ceil(len / 2) || !oldies.length ? fresh[k++ % fresh.length] : pick(oldies)))).map(s).join('')).join(' '); };
  const caps = L === 'en' ? wordsAll().filter((w) => /^[a-z]+$/.test(w)).map((w) => w[0].toUpperCase() + w.slice(1)) : [];
  const can = [...new Set([...wordsAll(), ...caps])].filter((w) => [...w].every((c) => met.has(c)) && fresh.some((c) => w.includes(c))), used = new Set();
  /* words for each new key in turn, so no key is left out */
  const words = (n) => { const out = []; for (let k = 0; k < n; k++) { const c = fresh[k % fresh.length], w = shuffle(can.filter((x) => x.includes(c) && !used.has(x))).sort((a, b) => [...a].length - [...b].length).slice(0, 14); if (w.length) { const x = pick(w); used.add(x); out.push(x); } } return out; };
  for (const c of fresh) {
    const mate = u.chars.find((x) => x !== c), h = homeOf(c) === c ? mate || c : homeOf(c), x = s(c), a = s(h);
    steps.push([`ปุ่ม ${show(c)}`, `${x}${x}${x} ${a}${x}${a} ${x}${a}${x} ${x}${x}${x}`, false, howTo(c)]);
  }
  if (fresh.length > 1) steps.push(['สลับกัน', (fresh.length === 2 ? [[0, 1], [1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 0, 1]] : [[0, 1], [1, 0], [2, 3], [3, 2], [0, 2], [3, 1]]).map((g) => g.map((i) => s(fresh[i])).join('')).join(' '), false, 'สองมือผลัดกัน ช้าได้ แต่ให้จังหวะเท่ากัน']);
  steps.push(['ปนปุ่มเก่า', mix(5), false, oldies.length ? 'ปุ่มเก่ากลับมาปน อย่าก้มมองแป้น' : 'สลับไปมา ไม่ต้องรีบ']);
  const w1 = words(5); steps.push(w1.length > 2 ? ['เป็นคำ', w1.join(' ')] : ['ทบทวน', mix(6)]);
  const w2 = words(4); steps.push(w2.length > 2 ? ['เป็นคำ', w2.join(' ')] : ['ทบทวน', mix(6)]);
  const w3 = words(3); steps.push(['สอบ', mix(4), true, 'สอบแล้วนะ ช้าได้ แต่ขอแม่น'], ['สอบ', [mix(3), ...(w3.length > 1 ? w3 : [mix(3)])].join(' '), true]);
  return steps;
}
const rowOf = (c) => ROWS.findIndex((r) => r.includes(KEYS[save.lang][c].code)), colOf = (c) => ROWS[rowOf(c)].indexOf(KEYS[save.lang][c].code);
/* how the finger gets there, in words */
function howTo(c) {
  const k = KEYS[save.lang][c], r = rowOf(c), h = HOME_AT[k.finger], side = r === 2 && colOf(c) !== h, f = FINGER_NAMES[k.finger], hold = k.shift ? `ก้อย${k.finger < 4 ? 'ขวา' : 'ซ้าย'}กด Shift ค้างไว้ก่อน แล้ว` : '';
  return hold + (r === 2 && !side ? `นิ้ว${f}พักอยู่บนปุ่มนี้พอดี กดลงตรง ๆ` : side ? `นิ้ว${f}เอื้อมไปข้าง ๆ หนึ่งช่อง แล้วกลับที่เดิม` : `นิ้ว${f}${['ยืดขึ้นสองแถว ไกลสุดแล้ว แตะแล้วรีบกลับ', 'ยืดขึ้นหนึ่งแถว ข้อมืออยู่กับที่', '', 'งอลงหนึ่งแถว ฝ่ามือไม่ต้องตาม'][r]}`);
}
/* a small board with the path from the resting key to the new one */
function reachSVG(c) {
  const k = KEYS[save.lang][c], r = rowOf(c), col = colOf(c), S = 25, xy = (rr, cc) => [8 + [0, 14, 20, 32][rr] + cc * S, 6 + rr * S], h = [2, HOME_AT[k.finger]], [x, y] = xy(r, col), [hx, hy] = xy(...h), at = r === 2 && col === h[1], m = 10.5;
  const keys = ROWS.map((row, i) => row.map((_, j) => { const [a, b] = xy(i, j), t = i === r && j === col, o = i === h[0] && j === h[1]; return `<rect x="${a}" y="${b}" width="21" height="21" rx="4" fill="${t ? `var(--f${k.finger})` : o ? INK : '#ddd6c4'}"/>`; }).join('')).join('');
  const dx = x - hx, dy = y - hy, len = Math.hypot(dx, dy) || 1, ex = x + m - (dx / len) * 5, ey = y + m - (dy / len) * 5, turn = (Math.atan2(dy, dx) * 180) / Math.PI;
  const sx = k.finger < 4 ? 8 + 32 + 10 * S : 0;
  return `<svg viewBox="-4 0 352 110" aria-hidden="true">${keys}${k.shift ? `<rect x="${sx}" y="${6 + 3 * S}" width="${k.finger < 4 ? 56 : 36}" height="21" rx="4" fill="var(--f0)"/>` : ''}${at ? `<circle class="tapd" cx="${x + m}" cy="${y + m}" r="7" fill="${INK}"/>` : `<g class="reach"><path d="M${hx + m} ${hy + m}L${ex} ${ey}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/><path transform="translate(${ex} ${ey}) rotate(${turn})" d="M7 0L-5-8V8Z" fill="${RED}"/></g>`}</svg>`;
}

/* ---------- lesson ---------- */
const unitName = (u) => u.chars.map(show).join(' '), unitTag = (u) => `<span class="rk">${esc(unitName(u))}</span>`; // the display font has no dotted circle
function openUnit(u, only) {
  const e = { ...EPISODES[Math.min(u.ep, 8)], title: `ปุ่ม ${unitName(u)}` }, mine = only || u.chars, set = unitsOf(u.ep), k = set.indexOf(u) + 1;
  shell(`เรียนปุ่ม ${unitTag(u)}`, e, e.scene);
  overlay(`<div class="in"><p class="sub" style="margin:0">${u.ep < 9 ? `ปูพื้นฐานตอนที่ ${u.ep + 1} ชุดที่ ${k} จาก ${set.length}` : `ปุ่มหายาก ชุดที่ ${k} จาก ${set.length}`}</p><h2>${only ? `ซ้ำอีกนิด <span class="rk">${esc(mine.map(show).join(' '))}</span>` : `${mine.length} ปุ่มใหม่`}</h2>
    <div class="meet n${mine.length}">${mine.map((c) => `<div><span class="k" style="--c:var(--f${KEYS[save.lang][c].finger})"><span>${esc(show(c))}</span></span>${reachSVG(c)}<p>${howTo(c)}</p></div>`).join('')}</div>
    <div class="acts"><button class="btn" data-main>${only ? 'ซ้ำเลย' : 'เริ่มฝึก'} <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); run({ i: -9, e, unit: u, only, per: {}, steps: unitLines(u, only) }); };
}
const starRow = (n) => `<span class="stars" role="img" aria-label="${n} จาก 3 ดาว">${[1, 2, 3].map((k) => `<i class="${k <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
function unitEnd() {
  const me = G, { unit: u, only, per, e } = G, L = save.lang; G.over = true; clearInterval(G.timer); hint(null); $('#line').textContent = ''; $('.say')?.remove(); $('#stage').style.setProperty('--p', 1); stats(); fade();
  const cut = G.cut, mine = only || u.chars, rate = mine.map((c) => { const [a, b] = per[c] || [0, 0]; return [c, a + b ? Math.round((a / (a + b)) * 100) : 0]; }), low = Math.min(...rate.map((x) => x[1])), star = low >= 95 ? 3 : low >= 85 ? 2 : low >= 70 ? 1 : 0, bad = rate.filter((x) => x[1] < 85).map((x) => x[0]);
  if (!cut) { save.unit[L][u.id] = Math.max(save.unit[L][u.id] || 0, only ? Math.min(star, 2) : star); logRun(G); } store();
  const after = nextUnit(u.ep), all = units(), next = after ? [`ปุ่มต่อไป ${unitTag(after)}`, () => openUnit(after)] : u.ep < 9 ? [`ครบแล้ว ไปตอนที่ ${u.ep + 1}`, () => openEpisode(u.ep)] : null;
  const again = () => openUnit(u, only), fix = () => openUnit(u, bad);
  if (cut) return cutEnd(next, again);
  const main = star ? next : ['ซ้ำเฉพาะตัวที่พลาด', fix];
  setTimeout(() => { if (G !== me) return; overlay(`<div class="in"><h2>${['นิ้วยังหาทางไม่เจอ', 'ผ่านแบบเฉียด ๆ', 'นิ้วเริ่มจำทางได้', 'นิ้วจำทางได้แล้ว'][star]}</h2>${starRow(star)}<p>${['ปกติมาก ปุ่มใหม่ต้องเจอกันหลายรอบกว่าจะสนิท', 'ไปต่อได้ แต่ถ้าซ้ำอีกรอบ เจ๊จะนอนหลับสบายกว่านี้', 'อีกนิดเดียวจะเต็มสามดาว', 'หลับตากดยังถูก เจ๊ลองแล้ว เจ๊ไม่มีนิ้ว แต่เจ๊เชื่อ'][star]}</p>
    <div class="nums">${rate.map(([c, v]) => `<div><b>${v}%</b>ปุ่ม <span class="kc">${esc(show(c))}</span> ตอนสอบ</div>`).join('')}</div>
    <div class="acts">${main ? `<button class="btn" id="nx" data-main="end">${main[0]} <kbd>Enter</kbd></button>` : '<button class="btn" id="nx" data-main="end">กลับหน้าแรก <kbd>Enter</kbd></button>'}<button class="btn alt" id="again" data-key="KeyR">ฝึกอีกรอบ <kbd>R</kbd></button>${star && bad.length ? `<button class="btn alt" id="fx" data-key="KeyT">ซ้ำเฉพาะ <span class="rk">${esc(bad.map(show).join(' '))}</span> <kbd>T</kbd></button>` : ''}${!star && next ? `<button class="btn alt" id="on" data-key="KeyS">ไปต่อก่อน <kbd>S</kbd></button>` : ''}</div></div>`);
    $('#nx').onclick = main ? main[1] : renderHome; $('#again').onclick = again; if ($('#fx')) $('#fx').onclick = fix; if ($('#on')) $('#on').onclick = next[1]; }, 600);
}

/* ---------- home ---------- */
function unitsHTML() {
  const L = save.lang, all = units(), done = all.filter(unitDone).length, onto = onward().unit, idx = (c) => all.findIndex((u) => u.chars.includes(c));
  const cls = (u) => `${unitDone(u) ? 'ok' : save.unit[L][u.id] === 0 ? 'try' : ''} ${u === onto ? 'next' : ''}`, stars = (u) => save.unit[L][u.id] || 0;
  const chip = (u) => `<button class="uc ${cls(u)}" data-unit="${all.indexOf(u)}">${esc(unitName(u))}${stars(u) ? `<small>${'★'.repeat(stars(u))}</small>` : ''}</button>`;
  return `<section class="basics"><h3 class="half">พื้นฐาน เรียนทีละปุ่ม</h3><p class="sub">ชุดละสองปุ่ม กดซ้ำจนนิ้วจำทาง แล้วสอบ ${done ? `ผ่านแล้ว ${done} จาก ${all.length} ชุด` : `ทั้งหมด ${all.length} ชุด`} เลือกปุ่มไหนบนแป้นก็ได้</p>
    <div class="umap">${ROWS.map((row, r) => `<div class="kr">${row.map((_, c) => { const b = [...CHARS[L].base[r]][c], n = idx(b), u = all[n]; return u ? `<button class="uk ${cls(u)}" data-unit="${n}" style="--c:var(--f${FINGER[r][c]})" title="${esc(show(b))} นิ้ว${FINGER_NAMES[FINGER[r][c]]}">${esc(L === 'en' ? b.toUpperCase() : show(b))}</button>` : `<span class="uk no">${esc(show(b))}</span>`; }).join('')}</div>`).join('')}</div>
    <div class="ulist"><p>ต้องกด Shift</p><div>${unitsOf(7).map(chip).join('')}</div><p>ปุ่มหายาก</p><div>${unitsOf(9).map(chip).join('')}</div></div></section>`;
}
