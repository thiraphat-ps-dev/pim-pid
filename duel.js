/* Challenge a friend with a link. There is no server: the score and the lines
   travel in the part of the URL after #, which browsers never send anywhere.
   Lines are named by hash, so a link can only show text that ships with the site.
   Scores can be edited by hand; this is for bragging, not for ranking. */
const lineHash = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return (h % 60466176).toString(36).padStart(5, '0'); };
let book = null; // { th: {hash: line}, en: {hash: line}, mono, special: Set of lines }
function lineBook() {
  if (book) return book;
  const all = { th: [], en: [] };
  EPISODES.forEach((e, i) => ['th', 'en'].forEach((l) => all[l].push(...e[l].lines, ...POOL[i][l].l)));
  [...SEASON2, ...MORE].forEach((e) => ['th', 'en'].forEach((l) => all[l].push(...e[l].lines)));
  DAILY.forEach((d) => { all.th.push(...d[3]); all.en.push(...d[4]); });
  const mono = [], special = [];
  Object.values(SPECIALS).forEach((S) => S.chapters.forEach((c) => { all[S.lang].push(...c.lines); special.push(...c.lines); if (S.mono) mono.push(...c.lines); }));
  const index = (a) => Object.fromEntries(a.map((t) => [lineHash(t), t]));
  return (book = { th: index(all.th), en: index(all.en), mono: new Set(mono), special: new Set(special) });
}
const cleanName = (s) => [...String(s).replace(/[\p{C}\p{Z}]+/gu, ' ').trim()].slice(0, 16).join('').trim();
const points = (acc, wpm) => Math.round((acc * wpm) / 10); // speed x accuracy

function packDuel({ lang, name, acc, wpm, lines, tap }) {
  const raw = new TextEncoder().encode(JSON.stringify([1, lang, name, acc, wpm, lines.map(lineHash).join(''), ...(tap ? [1] : [])]));
  return '#vs=' + btoa(String.fromCharCode(...raw)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/* null = no challenge in the URL, false = there is one but it makes no sense */
function readDuel(hash) {
  if (!hash.startsWith('#vs=')) return null;
  try {
    const bin = atob(hash.slice(4).replace(/-/g, '+').replace(/_/g, '/')), raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    const [v, lang, name, acc, wpm, ids, tap] = raw, lines = (ids.match(/.{5}/g) || []).map((h) => (['th', 'en'].includes(lang) && Object.hasOwn(lineBook()[lang], h) ? lineBook()[lang][h] : null));
    if (v !== 1 || !lines.length || lines.length > 12 || lines.includes(null) || !(acc >= 0 && acc <= 100) || !(wpm >= 1 && wpm <= 250)) return false;
    return { lang, name: cleanName(name) || 'เพื่อนนิรนาม', acc: Math.round(acc), wpm: Math.round(wpm), lines, tap: tap === 1 };
  } catch { return false; }
}

/* result of the real lines only, so warm-ups do not count */
function realScore(G) {
  const r = G.real, lines = G.steps.filter((s) => s[2] && lineBook()[save.lang][lineHash(s[1])] === s[1]).map((s) => s[1]);
  const wpm = r.ms > 1500 ? Math.round(r.typed / 5 / (r.ms / 60000)) : 0, acc = r.ok + r.no ? Math.round((r.ok / (r.ok + r.no)) * 100) : 0;
  return lines.length && lines.length === G.steps.filter((s) => s[2]).length && wpm >= 1 && wpm <= 250 ? { lang: save.lang, acc, wpm, lines, tap: (G.taps || 0) > G.typed / 2 } : null;
}
const siteURL = () => (location.protocol === 'file:' ? `https://${SITE}/` : location.origin + location.pathname.replace(/index\.html$/, ''));
/* share sheet on phones, clipboard elsewhere; throws when neither works */
async function sendLink(text, url) {
  if (matchMedia('(pointer:coarse)').matches && navigator.share) { await navigator.share({ text, url }); return 'share'; }
  await navigator.clipboard.writeText(`${text} ${url}`); return 'copy';
}
/* on a phone: pass the same challenge on to a machine with a keyboard */
const keepHTML = (d) => (TOUCH && !d.tap ? '<button class="btn alt" id="keep">เก็บไว้เล่นบนคอม</button>' : '');
function wireKeep(d) {
  const b = $('#keep'); if (!b) return;
  b.onclick = async () => { let said = 'ส่งแล้ว ไปเปิดบนคอมได้เลย'; try { if (await sendLink(`คำท้าจาก ${d.name} เปิดบนคอมที่มีคีย์บอร์ด`, siteURL() + packDuel(d)) === 'copy') said = 'คัดลอกลิงก์แล้ว'; } catch (err) { if (err.name === 'AbortError') return; said = 'ส่งไม่ได้ คัดลอกจากช่องที่อยู่เว็บแทนนะ'; } b.textContent = said; };
}
function challengePanel(score, btn) {
  if ($('.chal')) { $('.chal input').focus(); return; }
  const f = document.createElement('form'); f.className = 'chal';
  f.innerHTML = `<label for="cn">ชื่อที่เพื่อนจะเห็น</label><div class="row"><input id="cn" maxlength="16" autocomplete="off" placeholder="เช่น ลูกพี่เจ๊" value="${esc(save.name || '').replace(/"/g, '&quot;')}"><button class="btn">เอาลิงก์</button></div>
    <p class="sub" aria-live="polite">${points(score.acc, score.wpm)} แต้ม มาจากความเร็ว ${score.wpm} คูณความแม่น ${score.acc}% คิดเฉพาะบรรทัดจริง ไม่รวมอุ่นนิ้ว</p>`;
  btn.closest('.acts').after(f); $('input', f).focus(); f.scrollIntoView({ block: 'nearest' });
  f.onsubmit = async (ev) => {
    ev.preventDefault(); const name = cleanName($('#cn').value); if (!name) { $('.sub', f).textContent = 'ใส่ชื่อก่อน เพื่อนจะได้รู้ว่าต้องแค้นใคร'; $('#cn').focus(); return; }
    save.name = name; store();
    const url = siteURL() + packDuel({ ...score, name }), text = `${name} ทำได้ ${points(score.acc, score.wpm)} แต้ม กล้ามาแข่งไหม`;
    let out = $('.link', f); if (!out) { out = document.createElement('input'); out.className = 'link'; out.readOnly = true; out.setAttribute('aria-label', 'ลิงก์ท้าเพื่อน'); $('.row', f).after(out); }
    out.value = url; let said = 'คัดลอกลิงก์แล้ว เอาไปวางในกลุ่มได้เลย';
    try {
      if (await sendLink(text, url) === 'share') said = 'ส่งคำท้าแล้ว';
    } catch (err) { said = err.name === 'AbortError' ? 'ยังไม่ได้ส่ง ลิงก์อยู่ข้างบน' : 'คัดลอกให้ไม่ได้ เลือกลิงก์ข้างบนแล้วคัดลอกเอง'; out.focus(); out.select(); }
    $('.sub', f).textContent = said; f.scrollIntoView({ block: 'nearest' });
  };
}

/* ---------- the friend's side ---------- */
function openDuel(d) {
  borrow(d.lang); const e = { ...EPISODES[8], title: `คุณ ปะทะ ${esc(d.name)}` }, from = (kind) => d.lines.some((t) => lineBook()[kind].has(t));
  shell(e.title, e, 'race'); play.classList.toggle('coding', from('mono'));
  overlay(`<div class="thumb stage still" style="${stageStyle(e, 0.3, 0.45, 0.6)}">${sceneSVG('race')}</div><div class="in"><h2>${esc(d.name)} ท้าคุณแข่งพิมพ์</h2>
    <p>พิมพ์ ${d.lines.length} บรรทัดเดียวกับที่ ${esc(d.name)} พิมพ์ไว้ ไก่แดงในสนามวิ่งด้วยความเร็วจริงของเขา ตอนทำคะแนนนี้เขา${d.tap ? 'จิ้มบนจอมือถือ' : 'ใช้คีย์บอร์ดจริง'}</p>${TOUCH && !d.tap ? '<p class="warn" style="margin-top:10px">คุณกำลังจะจิ้มจอแข่งกับคีย์บอร์ดจริง เสียเปรียบแน่ เก็บลิงก์ไว้เล่นบนคอมก็ได้</p>' : ''}
    <div class="nums"><div><b>${points(d.acc, d.wpm)}</b>แต้มที่ต้องชนะ</div><div><b>${d.wpm}</b>คำต่อนาที</div><div><b>${d.acc}%</b>แม่น</div></div>
    <p class="sub" style="margin:0">ใช้แป้น${d.lang === 'th' ? 'ไทยเกษมณี' : 'อังกฤษ'} ไม่ต้องเปลี่ยนภาษาในเครื่อง แต้มคือความเร็วคูณความแม่น</p>
    <div class="acts"><button class="btn" data-main>รับคำท้า <kbd>Enter</kbd></button>${keepHTML(d)}<button class="btn alt" id="hm">ขอไปฝึกก่อน</button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); run({ i: -4, e, race: true, duel: { ...d, slow: from('special') }, steps: d.lines.map((t) => ['ศึกท้าดวล', t, true]) }); };
  $('#hm').onclick = renderHome; wireKeep(d);
}
function duelEnd() {
  const G0 = G, { duel: d, e } = G; G.over = true; clearInterval(G.timer); hint(null); $('#line').textContent = ''; $('.say')?.remove(); stats(); fade();
  if (!d.slow) logRun(G); // symbols would drag the speed chart down
  store();
  const mine = realScore(G) || { lang: d.lang, lines: d.lines, acc: acc(), wpm: 0, tap: false }, me = points(mine.acc, mine.wpm), them = points(d.acc, d.wpm), g = me > them ? 0 : me === them ? 1 : 2, n = esc(d.name);
  const head = [`ชนะ ${d.name} ${me - them} แต้ม`, `เสมอกับ ${d.name}`, `แพ้ ${d.name} ${them - me} แต้ม`][g], body = [`${n} เสียตำแหน่งแล้ว ส่งลิงก์ท้ากลับไปซ้ำเติมได้เลย`, 'กรรมการดูภาพช้าแล้ว แยกไม่ออก ต้องแข่งใหม่', mine.tap && !d.tap ? 'จิ้มจอสู้กับคีย์บอร์ดจริง เจ๊ถือว่าแพ้อย่างมีเกียรติ ไปแก้มือบนคอมได้' : 'เจ๊บอกว่าแป้นลื่น ลองอีกรอบก่อนใครเห็น'][g], tool = (x) => (x ? 'จิ้มจอ' : 'คีย์บอร์ด');
  const row = (label, a, b) => `<tr><td>${label}</td><td>${a}</td><td>${b}</td></tr>`;
  setTimeout(() => {
    if (G !== G0) return;
    overlay(`<div class="thumb stage still ${g === 2 ? 'bad wreck' : ''}" style="${stageStyle(e, ...endLook({ scene: 'race' }, g))}">${sceneSVG('race')}</div><div class="in"><h2>${esc(head)}</h2><p>${body}</p>
      <table class="rev vs"><tr><th></th><th>คุณ</th><th>${n}</th></tr>${row('แต้ม', `<b>${me}</b>`, `<b>${them}</b>`)}${row('คำต่อนาที', mine.wpm, d.wpm)}${row('แม่น', mine.acc + '%', d.acc + '%')}${row('พิมพ์ด้วย', tool(mine.tap), tool(d.tap))}</table>
      <div class="acts">${mine.wpm ? '<button class="btn" id="ch" data-main="end">ท้ากลับ <kbd>Enter</kbd></button>' : ''}<button class="btn alt" id="again" data-key="KeyR">แข่งอีกรอบ <kbd>R</kbd></button><button class="btn alt" id="pic" data-key="KeyS">เซฟรูปไปอวด <kbd>S</kbd></button>${g === 2 ? keepHTML(d) : ''}<button class="btn alt" id="hm">ไปหน้าแรก</button></div></div>`);
    if ($('#ch')) $('#ch').onclick = (ev) => challengePanel(mine, ev.currentTarget);
    $('#again').onclick = () => openDuel(d); $('#hm').onclick = renderHome; wireKeep(d);
    $('#pic').onclick = (ev) => shareCard({ label: `ศึกท้าดวล ${me} ต่อ ${them} แต้ม`, name: 'duel', e: { ...e, scene: 'race', end: [[head], [head], [head]] }, g, acc: mine.acc, wpm: mine.wpm, miss: G0.no }, ev.currentTarget);
  }, 750);
}
