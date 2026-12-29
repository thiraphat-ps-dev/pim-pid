/* Save progress to a file and read it back. A file can come from anywhere, so it
   is rebuilt field by field: numbers become numbers, unknown fields are dropped. */
const num = (v, lo, hi) => { const n = Number(v); return Number.isFinite(n) ? clamp(n, lo, hi) : lo; };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const text = (v) => (typeof v === 'string' ? v.slice(0, 200) : '');
function cleanSave(raw) {
  const s = obj(raw), both = (f) => ({ th: f('th'), en: f('en') });
  const grade = (r) => ({ g: Math.round(num(r.g, 0, 2)), acc: Math.round(num(r.acc, 0, 100)), wpm: Math.round(num(r.wpm, 0, 400)) });
  const grades = (o, n) => Object.fromEntries(Object.entries(obj(o)).filter(([k, r]) => /^\d+$/.test(k) && +k < n && r && typeof r === 'object').map(([k, r]) => [k, grade(r)]));
  const int = (v, hi) => Math.round(num(v, 0, hi)), D = obj(s.daily), limit = today() + 1; // a day in the future would block new eggs
  return {
    v: 2, lang: s.lang === 'en' ? 'en' : 'th', sound: s.sound !== false, board: ['auto', 'show', 'blank'].includes(s.board) ? s.board : 'auto', name: cleanName(text(s.name)),
    done: both((l) => grades(obj(s.done)[l], EPISODES.length)),
    ...Object.fromEntries(Object.keys(SPECIALS).map((id) => [id, grades(s[id], SPECIALS[id].chapters.length)])),
    s2: both((l) => grades(obj(s.s2)[l], SEASON2.length)), more: both((l) => grades(obj(s.more)[l], MORE.length)), aid: s.aid !== false, warm: both((l) => !!obj(s.warm)[l]),
    part: both((l) => Object.fromEntries(Object.entries(obj(obj(s.part)[l])).filter(([k]) => /^\d+$/.test(k) && +k < EPISODES.length).map(([k, v]) => [k, int(v, 12)]))),
    unit: both((l) => Object.fromEntries(units(l).filter((u) => Number.isFinite(obj(obj(s.unit)[l])[u.id])).map((u) => [u.id, int(s.unit[l][u.id], 3)]))),
    dance: both((l) => Object.fromEntries(SONGS.filter((x) => obj(obj(s.dance)[l])[x.id]).map((x) => [x.id, int(s.dance[l][x.id], 1e7)]))), ...(['easy', 'fun', 'pro'].includes(s.dlv) ? { dlv: s.dlv } : {}),
    goose: both((l) => int(obj(s.goose)[l], 9999)), argue: both((l) => int(obj(s.argue)[l], 9999)),
    chat: both((l) => { const c = obj(obj(s.chat)[l]), all = CHAT_IDS.flatMap((id) => CHATS[id][l].flatMap((m, i) => m[3].map((_, k) => `${id}${i}.${k}`))); return { slips: all.filter((x) => Array.isArray(c.slips) && c.slips.includes(x)), end: Object.fromEntries(CHAT_IDS.filter((id) => [0, 1, 2].includes(obj(c.end)[id])).map((id) => [id, c.end[id]])) }; }),
    chars: both((l) => Object.fromEntries(Object.entries(obj(obj(s.chars)[l])).filter(([c, a]) => Object.hasOwn(KEYS[l], c) && Array.isArray(a)).map(([c, a]) => [c, [num(a[0], 0, 1000), num(a[1], 0, 1000)]]))),
    wpm: both((l) => int(obj(s.wpm)[l], 400)), egg: both((l) => int(obj(s.egg)[l], 9999)),
    seen: both((l) => Object.fromEntries(Object.entries(obj(obj(s.seen)[l])).filter(([k, a]) => /^\d+$/.test(k) && +k < EPISODES.length && Array.isArray(a)).map(([k, a]) => [k, a.map(text).filter(Boolean).slice(-60)]))),
    log: both((l) => Object.fromEntries(Object.entries(obj(obj(s.log)[l])).filter(([d, a]) => /^\d+$/.test(d) && +d <= limit && Array.isArray(a)).slice(-365).map(([d, a]) => [d, [0, 1, 2, 3].map((i) => int(a[i], 1e9))]))),
    daily: { last: D.last > limit ? 0 : int(D.last, limit), run: int(D.run, 99999), best: int(D.best, 99999), total: int(D.total, 99999),
      res: Object.fromEntries(['th', 'en'].filter((l) => obj(D.res)[l]).map((l) => { const r = obj(D.res[l]); return [l, { day: int(r.day, 1e6), full: !!r.full, ...grade(r) }]; })) },
  };
}
const saveSummary = (s) => { const n = (o) => Object.keys(o).length; return `ผ่านแล้ว ${n(s.done.th) + n(s.done.en) + n(s.s2.th) + n(s.s2.en) + n(s.more.th) + n(s.more.en) + Object.keys(SPECIALS).reduce((k, id) => k + n(s[id]), 0)} ตอน ไข่สะสม ${s.daily.total} ฟอง เล่นมา ${new Set([...Object.keys(s.log.th), ...Object.keys(s.log.en)]).size} วัน`; };
const backupHTML = () => `<section class="keep"><div><h3>สำรองสถิติ</h3><p>ล้างเบราว์เซอร์หรือเปลี่ยนเครื่องแล้วสถิติจะหาย เซฟเป็นไฟล์เก็บไว้ แล้วเปิดในเครื่องใหม่ได้</p></div>
  <div class="acts"><button class="btn alt" id="bkSave">เซฟเป็นไฟล์</button><button class="btn alt" id="bkOpen">กู้จากไฟล์</button><input type="file" id="bkFile" accept="application/json,.json" hidden></div><div id="bkMsg" aria-live="polite"></div></section>`;
function wireBackup() {
  const msg = $('#bkMsg');
  $('#bkSave').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: KEY, save })], { type: 'application/json' }));
    a.download = `pim-pid-${new Date(today() * 864e5).toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    msg.innerHTML = '<p class="warn yes">เซฟไฟล์แล้ว เจ๊ฝากชีวิตไว้กับไฟล์นี้นะ</p>';
  };
  $('#bkOpen').onclick = () => $('#bkFile').click();
  $('#bkFile').onchange = async (ev) => {
    const f = ev.target.files[0]; ev.target.value = ''; if (!f) return; let next;
    try { if (f.size > 2e6) throw 0; const d = JSON.parse(await f.text()); if (d.app !== KEY || !d.save || typeof d.save !== 'object') throw 0; next = cleanSave(d.save); }
    catch { msg.innerHTML = '<p class="warn">ไฟล์นี้ไม่ใช่สถิติของเว็บนี้ ลองเลือกไฟล์ที่ชื่อขึ้นต้นว่า pim-pid</p>'; return; }
    msg.innerHTML = `<div class="warn"><p><b>ในไฟล์</b> ${saveSummary(next)}</p><p><b>ในเครื่องนี้</b> ${saveSummary(save)}</p><p>ถ้าใช้ไฟล์นี้ สถิติในเครื่องนี้จะถูกแทนที่ทั้งหมด</p><div class="acts"><button class="btn" id="bkYes">ใช้ไฟล์นี้</button><button class="btn alt" id="bkNo">ไม่เอา</button></div></div>`;
    $('#bkNo').onclick = () => { msg.textContent = ''; };
    $('#bkYes').onclick = () => {
      const old = save; save = next; store(); renderHome();
      $('#bkMsg').innerHTML = '<p class="warn yes">กู้สถิติแล้ว เจ๊จำคุณได้แล้ว <button class="lk" id="bkUndo">เปลี่ยนใจ เอาของเดิมคืน</button></p>'; $('#bkMsg').scrollIntoView({ block: 'center' });
      $('#bkUndo').onclick = () => { save = old; store(); renderHome(); $('#bkMsg').innerHTML = '<p class="warn yes">คืนสถิติเดิมแล้ว</p>'; };
    };
  };
}
