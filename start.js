/* The gentle way in: a warm-up that starts with two keys, episodes cut into short
   parts with a rest between them, a helper that dims unused keys, and a skip button. */
const WARMUP = {
  th: [
    ['ดดด ด่ด่ ดด ด่ ด่ด', 'ด ใช้นิ้วชี้ซ้าย ่ ใช้นิ้วชี้ขวา สองปุ่มนี้มีขีดนูนให้คลำ'],
    ['กก าา กา ดา ก่า ด่า', 'เพิ่ม ก กับ า นิ้วกลางสองข้าง'],
    ['หห สส หา สา ห่า สาด', 'เพิ่ม ห กับ ส นิ้วนางสองข้าง'],
    ['ฟฟ วว ฟา วา ว่า ฟาด', 'เพิ่ม ฟ กับ ว นิ้วก้อยสองข้าง'],
    ['กาว่าดาว ดาวว่ากา', 'ครบแปดปุ่มแล้ว อันนี้เป็นประโยคจริง'],
  ],
  en: [
    ['fff jjj fj jf fj ff', 'f ใช้นิ้วชี้ซ้าย j ใช้นิ้วชี้ขวา สองปุ่มนี้มีขีดนูนให้คลำ'],
    ['dd kk dk kd fd jk', 'เพิ่ม d กับ k นิ้วกลางสองข้าง'],
    ['ss ll sl ls sd lk', 'เพิ่ม s กับ l นิ้วนางสองข้าง'],
    ['aa ;; as ad lad ask;', 'เพิ่ม a กับ ; นิ้วก้อยสองข้าง'],
    ['a sad lad asks dad', 'ครบแปดปุ่มแล้ว อันนี้เป็นประโยคจริง'],
  ],
};
const WARM_END = [['นิ้วตื่นครบทุกคน', 'สิบนิ้วเข้ากะพร้อมหน้า เจ๊จดชื่อไว้แล้ว ต่อไปได้ใช้งานจริง'], ['ตื่นแล้ว แต่ยังงัวเงีย', 'ไม่เป็นไร ตอนที่ 1 ใช้แปดปุ่มนี้เหมือนเดิม นิ้วจะจำได้เอง'], ['นิ้วยังหาที่นอนต่อ', 'ปกติมากสำหรับวันแรก เล่นอุ่นเครื่องอีกรอบก็ได้ หรือไปต่อเลยเจ๊ก็ไม่ว่า']];
const isNew = () => !Object.keys(save.done[save.lang]).length && !save.warm[save.lang];
const beginNext = () => onward()[1]();
function openWarm() {
  const e = { ...EPISODES[0], title: 'อุ่นเครื่อง 8 ปุ่มแรก', wall: '#ffb347' };
  shell(e.title, e, e.scene);
  overlay(`<div class="in"><h2>อุ่นเครื่องก่อน เริ่มแค่ 2 ปุ่ม</h2><p>วางนิ้วชี้ซ้ายบนปุ่ม F นิ้วชี้ขวาบนปุ่ม J แล้วเพิ่มทีละคู่ มีแค่ห้าบรรทัดสั้น ๆ ไม่จับเวลา</p>
    <div class="nk">${['KeyF', 'KeyJ'].map((c) => { const x = charFrom(c, false); return `<span class="k home" style="--c:var(--f${KEYS[save.lang][x].finger})"><span>${esc(show(x))}</span></span>`; }).join('')}</div>
    <div class="acts"><button class="btn" data-main>เริ่มเลย <kbd>Enter</kbd></button><button class="btn alt" id="jump" data-key="KeyS">พิมพ์เป็นอยู่แล้ว ไปตอนที่ 1 <kbd>S</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); run({ i: -5, e, warm: true, ends: WARM_END, again: openWarm, steps: WARMUP[save.lang].map(([t, n]) => ['อุ่นเครื่อง', t, false, n]) }); };
  $('#jump').onclick = () => { save.aid = false; store(); openEpisode(0); };
}

/* ---------- parts ---------- */
/* new keys two at a time, from the index fingers outwards, with real words as soon as there are any */
function keyParts(i) {
  const e = EPISODES[i], codes = e.keys.split(' '), n = codes.length, L = save.lang; if (n < 4 || (i === 0 && save.warm[L]) || !nextUnit(i)) return [];
  const fresh = newChars(e), pairs = []; for (let k = 0; k < Math.floor(n / 2); k++) pairs.push([codes[n / 2 - 1 - k], codes[n / 2 + k]]);
  const size = n > 8 ? 2 : 1, met = new Set(EPISODES.slice(0, i).flatMap((x) => x.keys.split(' ')).map((c) => charFrom(c, false))), base = i ? 'ก' : 'ด', parts = [];
  const unit = (c) => (MARK.test(c) || c === 'ำ' ? base + c : c);
  for (let k = 0; k < pairs.length; k += size) {
    const now = pairs.slice(k, k + size).flat().map((c) => charFrom(c, false)).filter((c) => fresh.includes(c)); if (!now.length) continue;
    now.forEach((c) => met.add(c)); const u = now.map(unit), note = `ปุ่มใหม่ ${now.map(show).join(' ')}`;
    const words = shuffle(wordsUpTo(i).filter((w) => [...w].every((c) => met.has(c)) && now.some((c) => w.includes(c)))).slice(0, 4);
    parts.push([['ปุ่มใหม่', [...u.map((x) => x + x), u.join(''), [...u].reverse().join('')].join(' '), false, note], ...(words.length ? [['ลองเป็นคำ', words.join(' ')]] : [])]);
  }
  return parts;
}
function episodeParts(i, drill, steps) {
  const real = steps.filter((s) => s[2]), soft = steps.filter((s) => !s[2]), keys = keyParts(i);
  return [...(keys.length ? keys : drill.length ? [drill] : []), soft, real].filter((p) => p.length);
}
/* flatten the parts from number k on; breaks: line index -> part it starts */
function joinParts(parts, k) {
  const steps = [], breaks = {}; parts.slice(k).forEach((p, j) => { if (j) breaks[steps.length] = k + j; steps.push(...p); });
  return { steps, breaks, parts: parts.length };
}
function restCard() {
  const k = G.breaks[G.si], n = G.parts; G.last = 0; G.real.on = false; save.part[save.lang][G.i] = k; store(); snd.cluck(); hint(null); $('.say')?.remove();
  overlay(`<div class="in"><h2>ผ่านไป ${k} จาก ${n} ช่วง</h2><p>${pick(['สะบัดมือสองที เจ๊สะบัดปีกเป็นเพื่อน', 'จิบน้ำก่อนได้ แป้นไม่หนีไปไหน', 'วางมือลงแล้วคลายไหล่ เจ๊เห็นนะว่าเกร็ง'])} ถ้าพอแค่นี้ก่อน คราวหน้าจะเริ่มต่อจากตรงนี้</p>
    <div class="pips">${Array.from({ length: n }, (_, j) => `<i class="${j < k ? 'on' : ''}"></i>`).join('')}</div>
    <div class="acts"><button class="btn" data-main="end">ช่วงต่อไป <kbd>Enter</kbd></button><button class="btn alt" id="hm">พักไว้ก่อน</button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); loadLine(); }; $('#hm').onclick = renderHome;
}

/* ---------- helper and skip ---------- */
function dimKeys() {
  const b = $('.board'); if (!b) return; b.classList.toggle('aid', !!(save.aid && G?.mode === 'story')); if (!G?.steps) return;
  const use = new Set(); G.steps.slice(0, G.si + 1).forEach((s) => [...s[1]].forEach((c) => { const k = KEYS[save.lang][c]; if (!k) return; use.add(k.code); if (k.shift) use.add(k.finger < 4 ? 'ShiftRight' : 'ShiftLeft'); }));
  $$('.board .k').forEach((k) => k.classList.toggle('use', use.has(k.dataset.code)));
}
function skipLine() { if (!G || G.over || G.mode !== 'story' || G.duel || G.daily || $('.over')) return; if (G.steps[G.si][2]) G.cut = true; nextLine(true); }

/* some real lines were skipped: no grade, no harm done */
function cutEnd(next, again) {
  overlay(`<div class="in"><h2>ข้ามมาถึงปลายทางแล้ว</h2><p>รอบนี้ยังไม่นับคะแนน เพราะมีบรรทัดจริงที่ข้ามไป กลับมาเล่นให้ครบเมื่อไรก็ได้ ส่วนตอนต่อไปเปิดได้เลย</p><div class="acts">${next ? `<button class="btn" id="nx" data-main="end">${next[0]} <kbd>Enter</kbd></button>` : '<button class="btn" id="hm" data-main="end">กลับหน้าแรก <kbd>Enter</kbd></button>'}<button class="btn alt" id="again" data-key="KeyR">เล่นอีกรอบ <kbd>R</kbd></button></div></div>`);
  if ($('#nx')) $('#nx').onclick = next[1]; if ($('#hm')) $('#hm').onclick = renderHome; $('#again').onclick = again;
}

/* ---------- season 2 ---------- */
const nextS2 = () => { const i = SEASON2.findIndex((_, k) => !save.s2[save.lang][k]); return i < 0 ? 0 : i; };
const s2HTML = () => { const got = save.s2[save.lang], n = Object.keys(got).length; return `<h2 class="s2h">ซีซัน 2 เจ๊จิกออกไปใช้ชีวิต ${n ? `(ผ่านแล้ว ${n} จาก 6 ตอน)` : ''}</h2><p class="sub">เรื่องต่อจากซีซัน 1 ประโยคยาวขึ้น เหมาะกับคนที่พิมพ์คล่องแล้ว แต่จะเข้ามาเล่นก่อนก็ได้ ตอนจบที่ดีที่สุดต้องทั้งแม่นและเร็วเท่าสถิติตัวเอง</p>
  <div class="eps">${SEASON2.map((e, k) => { const r = got[k]; return `<button class="ep" data-s2="${k}"><div class="thumb stage" style="${stageStyle(e, r ? [0.05, 0.5, 0.95][r.g] : 0.25)}">${sceneSVG(e.scene)}<span class="tag ${r ? GRADE[r.g][0] : ''}">${r ? `${GRADE[r.g][1]} ${r.acc}%` : 'ตอนที่ ' + (k + 1)}</span></div><div class="in"><h3>${e.title}</h3><p class="${r ? 'res' : ''}">${r ? e.end[r.g][0] : e.intro.split(' ').slice(0, 2).join(' ')}</p></div></button>`; }).join('')}</div>`; };
function openS2(k) {
  const e = SEASON2[k], t = e[save.lang], goal = clamp(save.wpm[save.lang] || 14, 10, 90);
  shell(`ซีซัน 2 ตอนที่ ${k + 1} ${e.title}`, e, e.scene);
  overlay(`<div class="in"><p class="sub" style="margin:0">ซีซัน 2 ตอนที่ ${k + 1} จาก ${SEASON2.length}</p><h2>${e.title}</h2><p>${e.intro}</p><p class="warn" style="margin-top:12px">ตอนจบที่ดีที่สุด ต้องแม่น 95% และเร็วอย่างน้อย ${goal} คำต่อนาที ซึ่งคือความเร็วล่าสุดของคุณ</p><p class="sub" style="margin:8px 0 0">${e.note}</p>
    <div class="acts"><button class="btn" data-main>ช่วยเจ๊เลย <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); run({ i: -6, s2: k, e, goal, steps: [...t.words.map((x) => ['อุ่นนิ้ว', x]), ...t.lines.map((x) => ['ของจริง', x, true])] }); };
}

/* ---------- type your own text ---------- */
const MINE = 'pim-pid-text', MAX = 2000; // kept apart from the save, so it never ends up in a backup file
const MINE_END = [['อ่านออกทุกคำ', 'เจ๊อ่านจบแล้ว ไม่เข้าใจ แต่พิมพ์ได้สวยมาก'], ['พออ่านได้', 'มีบางคำที่เจ๊ต้องเดา และเจ๊เดาเป็นเรื่องกินทุกคำ'], ['เจ๊นึกว่าเป็นรหัสลับ', 'ส่งให้ห่านถอดรหัส ห่านคิดค่าบริการ']];
const getMine = () => { try { return localStorage.getItem(MINE) || ''; } catch { return ''; } };
/* any pasted text -> lines this board can type: { lang, lines, cut, odd } */
function prepText(raw) {
  let t = raw.normalize('NFC').replace(/\u0E4D([\u0E48-\u0E4B]?)\u0E32/g, '$1\u0E33').replace(/เเ/g, 'แ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').replace(/[^\S\n]+/g, ' ').trim();
  const all = [...t], cut = all.length > MAX; if (cut) t = all.slice(0, MAX).join('');
  const lang = (t.match(/[\u0E00-\u0E7F]/g) || []).length >= (t.match(/[a-z]/gi) || []).length && /[\u0E00-\u0E7F]/.test(t) ? 'th' : 'en', can = (c) => !!KEYS[lang][c], size = lang === 'th' ? 38 : 48, lines = [];
  const words = window.Intl?.Segmenter ? new Intl.Segmenter(lang, { granularity: 'word' }) : null, split = (s) => (words ? [...words.segment(s)].map((x) => x.segment) : s.split(/(?<= )/));
  t.split('\n').forEach((row) => {
    let now = ''; const flush = () => { const s = now.trim(); if ([...s].some((c) => c !== ' ' && can(c))) lines.push(s); now = ''; };
    split(row.trim()).flatMap((w) => (w.length > size ? clusters(w) : [w])).forEach((w) => { if (clusters(now + w).length > size && now.trim()) flush(); now += w; }); flush();
  });
  return { lang, lines, cut, odd: [...new Set([...lines.join('')].filter((c) => !can(c)))] };
}
const mineHTML = () => `<div class="mine"><h2>พิมพ์ข้อความของตัวเอง</h2><p><label for="mt">วางเนื้อเพลง รายงาน หรืออะไรก็ได้ แล้วเจ๊ทำเป็นด่านให้ ข้อความอยู่ในเบราว์เซอร์นี้ ไม่ส่งไปไหน</label></p><textarea id="mt" rows="4" placeholder="วางข้อความตรงนี้">${esc(getMine())}</textarea><div class="acts"><button class="btn" id="mgo">พิมพ์อันนี้</button><span id="mmsg" aria-live="polite"></span></div></div>`;
function wireMine() {
  $('#mgo').onclick = () => { const raw = $('#mt').value; try { raw.trim() ? localStorage.setItem(MINE, raw.slice(0, 20000)) : localStorage.removeItem(MINE); } catch {} const p = prepText(raw); if (!p.lines.length) { $('#mmsg').textContent = raw.trim() ? 'ข้อความนี้ไม่มีตัวที่แป้นไทยหรืออังกฤษพิมพ์ได้เลย' : 'วางข้อความก่อนนะ'; $('#mt').focus(); return; } openMine(p); };
}
function openMine(p) {
  borrow(p.lang); const s = pick(EPISODES.slice(0, 8)), e = { scene: s.scene, wall: s.wall, title: 'ข้อความของคุณ', end: MINE_END };
  shell(e.title, e, e.scene);
  overlay(`<div class="in"><h2>ข้อความของคุณ</h2><p>${p.lines.length} บรรทัด ใช้แป้น${p.lang === 'th' ? 'ไทย' : 'อังกฤษ'} ไม่ต้องเปลี่ยนภาษาในเครื่อง</p>${p.odd.length ? `<p class="warn">แป้นนี้ไม่มี ${p.odd.slice(0, 12).map((c) => `<b class="kc">${esc(c)}</b>`).join(' ')}${p.odd.length > 12 ? ' และตัวอื่นอีก' : ''} เจ๊จะข้ามให้เอง</p>` : ''}${p.cut ? `<p class="warn" style="margin-top:8px">ข้อความยาวเกินไป เจ๊เอาแค่ ${MAX.toLocaleString('th-TH')} ตัวแรก</p>` : ''}<p class="mprev">${p.lines.slice(0, 3).map(esc).join('<br>')}</p><div class="acts"><button class="btn" data-main>เริ่มพิมพ์ <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); run({ i: -7, e, ends: MINE_END, again: () => openMine(p), steps: p.lines.map((t) => ['ข้อความ', t, true]) }); };
}
