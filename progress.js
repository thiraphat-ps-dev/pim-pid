/* Daily story, egg tray and progress report. Everything lives in the browser save.
   save.log[lang][day]  = [clean, missed, typed, ms]   totals for that day
   save.daily.res[lang] = { day, full, g, acc, wpm }   today's story result
   Days are whole local days since 1970, so a new story starts at local midnight. */
function today() { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
const dayName = (n) => new Date(n * 864e5).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const storyOf = (day) => DAILY[((day % DAILY.length) + DAILY.length) % DAILY.length];

/* ---------- daily story ---------- */
/* keys this player has met: every episode up to the one they have reached */
function metKeys() { const L = save.lang; return new Set(EPISODES.slice(0, reach() + 1).flatMap((e) => [...e[L].drill, ...e[L].words, ...e[L].lines]).join('')); }
/* the whole story if its keys are known, otherwise swap the lines that need more */
function dailyLines(day) {
  const L = save.lang, met = metKeys(), full = storyOf(day)[L === 'th' ? 3 : 4], can = (t) => [...t].every((c) => c === ' ' || met.has(c));
  const spare = shuffle(EPISODES.slice(0, reach() + 1).flatMap((e, i) => [...e[L].lines, ...POOL[i][L].l]).filter(can));
  const easy = full.map((t) => (can(t) ? t : spare.pop() || shuffle(wordsUpTo(reach())).slice(0, 5).join(' ')));
  return { full, easy, same: full.every(can) };
}
function dailyEpisode(day) {
  const [scene, title, intro, , , good, bad] = storyOf(day);
  return { ...EPISODES.find((e) => e.scene === scene), title, intro, end: [[good], [good], [bad]] };
}
function openDaily() {
  const day = today(), e = dailyEpisode(day), L = dailyLines(day);
  shell(`ข่าวเจ๊วันนี้ ${e.title}`, e, e.scene);
  overlay(`<div class="in"><p class="sub" style="margin:0">ข่าวเจ๊ ${dayName(day)}</p><h2>${e.title}</h2><p>${e.intro}</p>
    ${L.same ? '' : '<p class="warn">ฉบับนี้ใช้เฉพาะปุ่มที่คุณเรียนถึงแล้ว ถ้าพิมพ์คล่องทุกปุ่ม เลือกฉบับเต็มได้เลย</p>'}
    <div class="acts"><button class="btn" data-main>ช่วยเจ๊เลย <kbd>Enter</kbd></button>${L.same ? '' : '<button class="btn alt" id="full" data-key="KeyS">ฉบับเต็ม <kbd>S</kbd></button>'}</div></div>`);
  const go = (lines, full) => () => {
    const warm = shuffle([...new Set([...repairWords(reach(), 4), ...shuffle(wordsUpTo(full ? 8 : reach())).slice(0, 10)])]).slice(0, 10);
    closeOverlay(); run({ i: -2, e, race: e.race, daily: { day, full }, steps: [['อุ่นนิ้ว', warm.slice(0, 5).join(' ')], ['อุ่นนิ้ว', warm.slice(5).join(' ')], ...lines.map((t) => ['ข่าวจริง', t, true])].filter((s) => s[1]) });
  };
  $('[data-main]').onclick = go(L.easy, L.same); if ($('#full')) $('#full').onclick = go(L.full, true);
}

/* ---------- egg tray ---------- */
/* one egg a day; a single missed day is forgiven, two in a row start a new tray */
const trayRun = () => (today() - save.daily.last > 2 ? 0 : save.daily.run);
function layEgg(day) {
  const d = save.daily, gap = day - d.last;
  if (gap <= 0) return null; // already laid today, or the clock was turned back
  const old = d.run; d.run = gap <= 2 ? d.run + 1 : 1; d.last = day; d.total++; d.best = Math.max(d.best, d.run);
  return { late: gap === 2 && old > 0, reset: gap > 2 && old > 0 };
}
function finishDaily(G, g, acc, wpm) {
  const L = save.lang, { day, full } = G.daily, r = save.daily.res[L], egg = layEgg(day);
  if (!r || r.day !== day || (full && !r.full) || (full === r.full && (g < r.g || (g === r.g && acc > r.acc)))) save.daily.res[L] = { day, full, g, acc, wpm };
  const n = save.daily.run;
  if (!egg) return 'ไข่วันนี้ออกไปแล้ว เจ๊ออกได้วันละฟอง รอบนี้ถือว่าซ้อม';
  if (egg.reset) return 'หายไปหลายวัน แผงเก่าเจ๊เอาไปทอดแล้ว เริ่มแผงใหม่ ฟองที่ 1';
  if (egg.late) return `เมื่อวานหายไปไหนมา เจ๊บ่นแล้วแต่ไข่ยังอยู่ครบ วันนี้ฟองที่ ${n}`;
  return n % 30 === 0 ? `ไข่เต็มแผง ${n} ฟอง ห่านขอซื้อ เจ๊ไม่ขาย` : `เจ๊ออกไข่แล้ว ฟองที่ ${n} พรุ่งนี้มาเอาอีก`;
}
function traySVG() {
  const n = trayRun(), fill = n ? ((n - 1) % 30) + 1 : 0;
  const cell = (k) => { const x = 22 + (k % 10) * 40, y = 26 + Math.floor(k / 10) * 46;
    return `<ellipse cx="${x}" cy="${y + 8}" rx="16" ry="11" fill="${INK}" opacity=".2"/>${k < fill ? `<path d="M${x} ${y - 19}c9 0 14 13 14 21a14 14 0 0 1-28 0c0-8 5-21 14-21Z" fill="${k === fill - 1 ? ORANGE : PAPER}"/>` : ''}`; };
  return `<svg viewBox="0 0 404 148" role="img" aria-label="ไข่ ${n} ฟอง">${[...Array(30).keys()].map(cell).join('')}</svg>`;
}
function dailyHTML() {
  const day = today(), e = dailyEpisode(day), r = save.daily.res[save.lang], done = r && r.day === day, n = trayRun();
  const late = n && day - save.daily.last === 2;
  return `<section class="news"><div class="thumb stage" style="${stageStyle(e, done ? [0.05, 0.5, 0.95][r.g] : 0.3)}">${sceneSVG(e.scene)}</div>
    <div class="in"><p class="sub">ข่าวเจ๊วันนี้ ${dayName(day)}</p><h2>${e.title}</h2><p>${done ? e.end[r.g][0] : e.intro}</p>
    <div class="acts"><button class="btn" id="daily">${done ? 'เล่นข่าวนี้อีกรอบ' : 'ช่วยเจ๊วันนี้'}</button><span class="fj">${done ? `แม่น ${r.acc}% ${r.wpm} คำต่อนาที ข่าวใหม่มาหลังเที่ยงคืน` : 'หรือกด <kbd id="kd">D</kbd> กับ <kbd id="kk">K</kbd> พร้อมกัน'}</span></div></div>
    <div class="tray"><h3>${n ? `แผงไข่ ${n} ฟอง` : 'แผงไข่ยังว่าง'}</h3>${traySVG()}<p>${late ? 'เมื่อวานไม่มา วันนี้ต้องมา ไม่งั้นเจ๊เริ่มแผงใหม่' : 'ช่วยเจ๊วันละข่าว ได้ไข่วันละฟอง หยุดได้หนึ่งวัน ไข่ไม่หาย'}${save.daily.total > n ? ` สะสมมาแล้ว ${save.daily.total} ฟอง` : ''}</p></div></section>`;
}

/* ---------- progress report ---------- */
function logRun(G) {
  if (G.ms < 1500) return; // too short to have a speed
  const l = save.log[save.lang], d = today(), a = (l[d] ||= [0, 0, 0, 0]);
  [G.ok, G.no, G.typed, Math.round(G.ms)].forEach((v, i) => (a[i] += v));
  Object.keys(l).map(Number).sort((x, y) => x - y).slice(0, -365).forEach((k) => delete l[k]);
}
const history30 = () => Object.entries(save.log[save.lang]).map(([d, [ok, no, typed, ms]]) => ({ d: +d, wpm: Math.round(typed / 5 / (ms / 60000)) || 0, acc: Math.round((ok / (ok + no)) * 100) || 0 }))
  .sort((a, b) => a.d - b.d).filter((x) => x.d > today() - 30);
function chart(H, key, name, unit) {
  const W = 480, T = 34, B = 132, Lx = 40, R = 424, v = H.map((h) => h[key]), last = H[H.length - 1];
  const lo = key === 'acc' ? Math.min(80, Math.floor(Math.min(...v) / 10) * 10) : 0, hi = key === 'acc' ? 100 : Math.max(20, Math.ceil(Math.max(...v) / 10) * 10);
  const x = (d) => (H.length < 2 ? R : Lx + 8 + ((d - H[0].d) / (last.d - H[0].d)) * (R - Lx - 8)), y = (n) => B - ((n - lo) / (hi - lo)) * (B - T);
  const pts = H.map((h) => [x(h.d), y(h[key])]);
  return `<figure class="gph" data-key="${key}" data-unit="${unit}"><figcaption>${name}</figcaption><svg viewBox="0 0 ${W} 164" role="img" aria-label="${name} ล่าสุด ${last[key]}${unit}">
    ${[lo, (lo + hi) / 2, hi].map((n) => `<line x1="${Lx}" x2="${R}" y1="${y(n)}" y2="${y(n)}" class="gr"/><text x="${Lx - 8}" y="${y(n) + 5}" text-anchor="end" class="ax">${n}</text>`).join('')}
    ${H.length > 1 ? `<text x="${Lx}" y="156" class="ax">${dayName(H[0].d)}</text>` : ''}<text x="${R}" y="156" text-anchor="end" class="ax">${last.d === today() ? 'วันนี้' : dayName(last.d)}</text>
    <line class="cross" y1="${T}" y2="${B}" hidden/><path d="M${pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}" class="ln"/>
    <circle class="pt" cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="5"/><text x="${R + 10}" y="${pts[pts.length - 1][1] + 6}" class="now">${last[key]}${unit === '%' ? '%' : ''}</text><circle class="pt hov" r="5" hidden/></svg><div class="tip" hidden></div></figure>`;
}
function wireCharts(H) {
  $$(".gph").forEach((f) => {
    const svg = $('svg', f), tip = $('.tip', f), cr = $('.cross', f), hv = $('.hov', f), P = $('.ln', f).getAttribute('d').slice(1).split('L').map((p) => p.split(' ').map(Number));
    const hide = () => [tip, cr, hv].forEach((n) => n.toggleAttribute('hidden', true));
    svg.onpointermove = svg.onpointerdown = (ev) => {
      const b = svg.getBoundingClientRect(), mx = ((ev.clientX - b.left) / b.width) * 480; let k = 0; P.forEach((p, i) => { if (Math.abs(p[0] - mx) < Math.abs(P[k][0] - mx)) k = i; });
      [tip, cr, hv].forEach((n) => n.toggleAttribute('hidden', false)); cr.setAttribute('x1', P[k][0]); cr.setAttribute('x2', P[k][0]); hv.setAttribute('cx', P[k][0]); hv.setAttribute('cy', P[k][1]);
      tip.textContent = `${dayName(H[k].d)} ${H[k][f.dataset.key]}${f.dataset.unit}`; tip.style.left = clamp((P[k][0] / 480) * 100, 16, 80) + '%';
    };
    svg.onpointerleave = hide;
  });
}
/* ok = learnt, p = practising, w = often missed, '' = not tried */
function keyState(ch) { const c = save.chars[save.lang][ch]; if (!c || c[0] + c[1] < 1) return ''; return learnt(ch) === 2 ? 'ok' : c[1] >= 2 && c[1] / (c[0] + c[1]) > 0.08 ? 'w' : 'p'; }
const keyTip = (ch) => { const c = save.chars[save.lang][ch]; return `${show(ch)} ${c && c[0] + c[1] >= 1 ? `แม่น ${Math.round((c[0] / (c[0] + c[1])) * 100)}%` : 'ยังไม่เคยกด'}`; };
function keyMap() {
  const L = save.lang, two = (b, s) => !(L === 'en' && /[a-z]/.test(b));
  return `<div class="kmap">${ROWS.map((row, r) => `<div class="kr">${row.map((_, c) => { const b = [...CHARS[L].base[r]][c], s = [...CHARS[L].shift[r]][c], up = !two(b, s);
    return `<span class="km ${keyState(b)}" title="${esc(keyTip(b))}${KEYS[L][s]?.shift ? ' / ' + esc(keyTip(s)) : ''}">${esc(up ? s : show(b))}${keyState(s) === 'w' && !up ? '<i></i>' : ''}</span>`; }).join('')}</div>`).join('')}</div>
    <p class="leg"><span><b class="km ok">ก</b>จำได้แล้ว</span><span><b class="km p">ก</b>กำลังจำ</span><span><b class="km w">ก</b>พลาดบ่อย</span><span><b class="km">ก</b>ยังไม่เคยกด</span></p>`;
}
function reportHTML() {
  const H = history30(); if (!H.length) return '';
  return `<section class="report"><h2>สมุดพกนิ้ว</h2><p class="sub">${H.length < 2 ? 'วันนี้วันแรก เล่นอีกวันแล้วเส้นกราฟจะเริ่มเดิน' : 'รวมทุกตอนที่เล่นจบใน 30 วันล่าสุด ไม่นับตอนเขียนโค้ด'}</p>
    <div class="charts">${chart(H, 'wpm', 'ความเร็ว (คำต่อนาที)', ' คำต่อนาที')}${chart(H, 'acc', 'ความแม่น', '%')}</div>
    <details><summary>ดูเป็นตาราง</summary><table class="rev"><tr><th>วัน</th><th>คำต่อนาที</th><th>แม่น</th></tr>${[...H].reverse().map((h) => `<tr><td>${dayName(h.d)}</td><td>${h.wpm}</td><td>${h.acc}%</td></tr>`).join('')}</table></details>
    <h3>แผนที่แป้น</h3>${keyMap()}</section>`;
}
