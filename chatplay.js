/* Playing the chat. Nothing stops a wrong key here: Backspace fixes it, Enter sends it. */
const CHAT_IDS = ['boss', 'granny', 'goose'], chatName = (id) => CHATS[id].name[save.lang === 'th' ? 0 : 1];
const slipIds = (id) => CHATS[id][save.lang].flatMap((m, i) => m[3].map((_, k) => `${id}${i}.${k}`));
const foundIn = (id) => slipIds(id).filter((x) => save.chat[save.lang].slips.includes(x)).length;
const phone = (x, y) => `<g transform="translate(${x} ${y}) rotate(-8)">${rect(-26, -44, 52, 86, INK, 9)}${rect(-20, -34, 40, 62, '#d8f0f7', 3)}</g>`;
const henTexts = () => `${hen({ x: 726, y: 290, h: 172, leg: 0.27, mood: 'typing' })}${phone(704, 222)}`;
Object.assign(SCENES, {
  chatboss: () => `${skyline([[tr('ง', 'W'), -160, 200], [tr('า', 'O'), 60, 200], [tr('น', 'R'), 560, 200], [tr('!', 'K'), 900, 200]])}${actor(C.boss(), { x: 20, y: 290, h: 176, fill: PAPER, leg: 0.24, brow: 'mad', beak: YOLK, mood: 'grumpy' })}${henTexts()}`,
  chatgranny: () => `${skyline([[tr('บ', 'H'), -160, 200], [tr('้', 'O'), 60, tr(0, 200)], [tr('า', 'M'), 560, 200], [tr('น', 'E'), 900, 200]].filter((x) => x[2]))}${actor(C.granny(), { x: 20, y: 290, h: 170, fill: PAPER, leg: 0.2, legs: RED, hat: 'bun', specs: true, mood: 'idle' })}${henTexts()}`,
  chatgoose: () => `${skyline([[tr('ห', 'D'), -160, 200], [tr('น', 'E'), 60, 200], [tr('บ', 'B'), 560, 200], [tr('฿', 'T'), 900, 200]])}${actor(C.goose(), { x: 20, y: 290, h: 178, fill: PAPER, legs: RED, hat: 'bowler', brow: 'mad', leg: 0.26, mood: 'wait' })}${henTexts()}`,
});
const chatHTML = () => { const all = CHAT_IDS.flatMap(slipIds).length, n = CHAT_IDS.reduce((s, id) => s + foundIn(id), 0);
  return `<h2 class="gap">แชตหลุด</h2><p class="sub">พิมพ์แชตแทนเจ๊ โหมดนี้ไม่มีใครห้ามพิมพ์ผิด พิมพ์อะไรก็ส่งไปอย่างนั้น ${n ? `เจอคำหลุดแล้ว ${n} จาก ${all} แบบ` : `มีคำหลุดซ่อนอยู่ ${all} แบบ`}</p>
  <div class="eps">${CHAT_IDS.map((id) => { const end = save.chat[save.lang].end[id]; return `<button class="ep" data-chat="${id}"><div class="thumb stage" style="--wall:${CHATS[id].wall};--d:0;--p:.4;--r:0">${sceneSVG('chat' + id)}${end === undefined ? '' : `<span class="tag ${GRADE[end][0]}">${GRADE[end][1]}</span>`}</div><div class="in"><h3>คุยกับ${{ boss: 'หัวหน้า', granny: 'ยาย', goose: 'ห่านเจ้าหนี้' }[id]}</h3><p>${foundIn(id) ? `เจอคำหลุด ${foundIn(id)}/${slipIds(id).length}` : 'แชต 6 ข้อความ'}</p></div></button>`; }).join('')}</div>`; };
function openChat(id) {
  const e = { scene: 'chat' + id, wall: CHATS[id].wall };
  shell(`แชตกับ${{ boss: 'หัวหน้า', granny: 'ยาย', goose: 'ห่านเจ้าหนี้' }[id]}`, e, e.scene);
  overlay(`<div class="in"><h2>แชตหลุด</h2><p>พิมพ์ข้อความตามที่เจ๊อยากบอก แล้วกด <kbd>Enter</kbd> ส่ง พิมพ์ผิดลบได้ด้วย <kbd>Backspace</kbd> แต่ถ้าไม่ลบ มันก็ไปอย่างนั้นเลย</p><p class="sub" style="margin:0">พิมพ์ถูกครบ ชีวิตดี จงใจพิมพ์ผิดให้เป็นคำอื่น อาจได้คำตอบที่ดีกว่า</p><div class="acts"><button class="btn" data-main>เปิดแชต <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => {
    closeOverlay(); G = fresh({ mode: 'chat', id, e, msgs: CHATS[id][save.lang], at: -1, buf: '', good: 0, got: [], fresh: 0 });
    $('#stage').insertAdjacentHTML('beforeend', '<div class="chat" aria-live="polite"></div>');
    $('.type').insertAdjacentHTML('beforeend', '<div class="keys2"><button tabindex="-1" data-do="del">ลบ <kbd>Backspace</kbd></button><button tabindex="-1" data-do="send">ส่ง <kbd>Enter</kbd></button></div>');
    $('.keys2').onpointerdown = (ev) => { const b = ev.target.closest('[data-do]'); if (!b) return; ev.preventDefault(); b.dataset.do === 'del' ? chatDel() : chatSend(); };
    chatNext();
  };
}
function bubbleIn(who, t, cls = '') { const c = $('.chat'); c.querySelector('.wait')?.remove(); c.insertAdjacentHTML('beforeend', `<p class="${who} ${cls}"><span>${esc(t)}</span></p>`); while (c.children.length > 4) c.firstChild.remove(); }
function chatNext() {
  if (++G.at >= G.msgs.length) return chatEnd(); G.buf = ''; G.busy = false; G.slipped = false; bubbleIn('them', G.msgs[G.at][0]); snd.cluck(); $('#stage').style.setProperty('--p', (G.at / G.msgs.length).toFixed(2)); chatView();
}
const goalNow = () => G.msgs[G.at][1];
/* tone and vowel marks on one letter look the same in either order */
const tidy = (t) => clusters(t.toLowerCase().trim().replace(/ +/g, ' ')).map((c) => c[0] + [...c.slice(1)].sort().join('')).join('');
function chatView() {
  const goal = goalNow(), b = [...G.buf], g = [...goal]; let ok = 0; while (ok < b.length && b[ok] === g[ok]) ok++; const clean = ok === b.length; G.want = clean ? g[ok] || null : null;
  const good = b.slice(0, ok).join(''), off = b.slice(ok).join('');
  $('#line').innerHTML = `<small class="goal">${save.lang === 'th' ? 'เจ๊จะบอกว่า' : 'บอกไปว่า'} <b>${esc(goal)}</b></small><span class="draft">${esc(good)}${off ? `<span class="${save.aid ? 'oops' : ''}">${esc(off)}</span>` : ''}<i></i></span>`;
  hint(G.want); if (!G.want) $('#hint').textContent = clean ? 'ครบแล้ว กด Enter ส่งเลย' : save.aid ? 'มีตัวหลุดอยู่ จะลบ หรือส่งไปทั้งอย่างนั้นก็ได้' : '';
  $('#sAcc').textContent = `ข้อความ ${G.at + 1}/${G.msgs.length}`; $('#sSpd').textContent = `ส่งถูก ${G.good}`;
}
function chatKey(code, ch, alt) {
  if (G.busy || [...G.buf].length > 70) return true; const c = alt && alt === G.want ? alt : save.lang === 'en' ? ch.toLowerCase() : ch;
  clock(); G.typed++; if (G.want) { tally(G.want, c === G.want); } if (!G.buf && c === ' ') return true; G.buf += c; snd.ok(); flash('peck', 90); chatView(); return true;
}
function chatDel() { if (!G || G.busy || !G.buf) return; G.buf = [...G.buf].slice(0, -1).join(''); chatView(); }
/* the first word that is not what she meant, to throw back at her */
function oddWord(sent, goal) {
  const cut = (t) => (save.lang === 'th' && window.Intl?.Segmenter ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(t)].map((x) => x.segment) : t.split(/\s+/)).filter((x) => x.trim()), a = cut(sent), b = new Set(cut(goal)); return (a.find((w) => !b.has(w)) || sent).replace(/[,.]$/, '').slice(0, 24);
}
function chatReply(sent) {
  const [, goal, fine, slips] = G.msgs[G.at], s = tidy(sent), k = slips.findIndex((x) => tidy(x[0]) === s), th = save.lang === 'th';
  if (s === tidy(goal)) return { t: fine, ok: true }; if (k >= 0) return { t: slips[k][1], slip: `${G.id}${G.at}.${k}` };
  if (th && s === tidy(goal.replace(/ค่ะ$/, 'คะ'))) return { t: { boss: 'นี่บอกผม หรือถามผม', granny: 'บอกเล่าใช้ค่ะ มีไม้เอกนะลูก', goose: 'ถามผมทำไม ผมสิต้องถามคุณ' }[G.id] };
  if (th && s === tidy(goal.replace(/คะ$/, 'ค่ะ'))) return { t: { boss: 'ถามต้องใช้ คะ', granny: 'ถามต้องใช้ คะ ลูก', goose: 'ไม่มีไม้เอก แต่มีดอกเบี้ย' }[G.id] };
  if ([...s].length * 2 < [...goal].length) return { t: pick(th ? { boss: ['แค่นี้เหรอ', 'พิมพ์ให้จบก่อนส่ง'], granny: ['หลับไปแล้วเหรอลูก', 'ยายรออ่านต่ออยู่นะ'], goose: ['พิมพ์ไม่จบ หนี้ก็ไม่จบ', 'แล้วไงต่อ'] }[G.id] : { boss: ['That is it?', 'Finish typing, then send.'], granny: ['Did you fall asleep, dear?', 'I am waiting for the rest.'], goose: ['Unfinished message, unfinished debt.', 'And then?'] }[G.id]) };
  const w = oddWord(sent, goal); return { t: pick(th ? { boss: [`“${w}” คืออะไร ผมต้องรู้ไหม`, `ผมอ่าน “${w}” สามรอบแล้ว`, `“${w}” อยู่ในสัญญาจ้างด้วยเหรอ`], granny: [`“${w}” กินได้ไหมลูก`, `ยายถามข้างบ้านแล้ว ไม่มีใครรู้จัก “${w}”`, `แว่นยายอยู่ไหน ยายเห็นเป็น “${w}”`], goose: [`“${w}” ใช้แทนเงินไม่ได้`, `จดแล้ว “${w}” คิดดอกด้วย`, `อย่ามา “${w}” จ่ายก่อน`] }[G.id] : { boss: [`What is "${w}"? Do I need to know?`, `I read "${w}" three times.`, `Is "${w}" in your contract?`], granny: [`Can you eat "${w}", dear?`, `I asked next door. Nobody knows "${w}".`, `Where are my glasses? It says "${w}".`], goose: [`"${w}" is not money.`, `Noted. "${w}", plus interest.`, `Do not "${w}" me. Pay.`] }[G.id]) };
}
function chatSend() {
  if (!G || G.mode !== 'chat' || G.over || G.busy || !G.buf.trim()) return; const sent = G.buf.trim(), r = chatReply(sent), g0 = G; G.busy = true; G.buf = ''; bubbleIn('me', sent); G.want = null; hint(null);
  $('#line').innerHTML = '<small class="goal">ส่งแล้ว</small><span class="draft"></span>'; $('#hint').textContent = 'รอคำตอบ'; const later = (ms, f) => setTimeout(() => { if (G === g0) f(); }, ms);
  later(350, () => $('.chat').insertAdjacentHTML('beforeend', '<p class="them wait"><span><i></i><i></i><i></i></span></p>'));
  later(1050, () => {
    bubbleIn('them', r.t, r.slip ? 'slip' : ''); if (r.ok) { G.good++; snd.cluck(); flash('cheer', 420); } else { snd.splat(); flash('bad', 420); $('#stage').style.setProperty('--d', clamp((G.at + 1 - G.good) / 5, 0, 1).toFixed(2)); }
    if (r.slip) { G.got.push(r.slip); const S = save.chat[save.lang].slips; if (!S.includes(r.slip)) { S.push(r.slip); G.fresh++; store(); $('.chat .slip:last-child')?.insertAdjacentHTML('beforeend', '<b>เจอคำหลุดใหม่</b>'); } }
    later(1500 + r.t.length * 28, chatNext);
  });
}
const CHAT_END = {
  boss: [['หัวหน้าส่งสติกเกอร์นิ้วโป้ง', 'เป็นนิ้วโป้งแรกในรอบสามปี เจ๊แคปหน้าจอไว้แล้ว'], ['หัวหน้าขอคุยต่อหน้า', 'เขาบอกว่าอ่านแชตเจ๊แล้วต้องตีความ ขอประชุมแทน'], ['หัวหน้าส่งต่อแชตให้ทั้งแผนก', 'ตอนนี้ทุกคนใช้คำของเจ๊เป็นรหัสลับ ยกเว้นเจ๊ที่ไม่รู้ว่าแปลว่าอะไร']],
  granny: [['ยายอ่านออกทุกคำ', 'ยายพิมพ์แชตใส่กรอบ แขวนข้างรูปตอนเจ๊เป็นไข่'], ['ยายเดาเอาก็ได้', 'เลี้ยงมาตั้งแต่ฟัก อ่านไม่ออกก็รู้ว่าหิว'], ['ยายโทรมาเลย', 'ยายบอกว่าอ่านแล้วเหนื่อย คุยสายง่ายกว่า สายนี้ยาวสองชั่วโมง']],
  goose: [['ห่านยอมเลื่อนให้หนึ่งเดือน', 'เขาบอกว่าลูกหนี้ที่สะกดถูก หายากกว่าลูกหนี้ที่จ่ายตรง'], ['ห่านขอเก็บแชตเป็นหลักฐาน', 'ทนายอ่านแล้วถามว่าฝั่งไหนเป็นคนทวง'], ['ห่านคิดค่าอ่าน', 'เพิ่มในบิลแล้ว ข้อความละห้าบาท']],
};
function chatEnd() {
  const { id, good, e } = G, L = save.lang, C2 = save.chat[L], g = good >= 5 ? 0 : good >= 3 ? 1 : 2, [h, t] = CHAT_END[id][g], G0 = G; G.over = true; hint(null); $('#line').textContent = ''; $('.keys2')?.remove(); C2.end[id] = Math.min(g, C2.end[id] ?? 2); store();
  const left = slipIds(id).filter((x) => !C2.slips.includes(x)), clue = left.length ? pick(left) : null, [mi, ki] = clue ? clue.slice(id.length).split('.') : [], m = clue && CHATS[id][L][mi];
  const nx = CHAT_IDS[(CHAT_IDS.indexOf(id) + 1) % 3];
  setTimeout(() => { if (G !== G0) return; overlay(`<div class="thumb stage still" style="--wall:${e.wall};--d:${[0, 0.4, 0.9][g]};--p:.5;--r:0">${sceneSVG(e.scene)}</div><div class="in"><h2>${h}</h2><p>${t}</p><div class="nums"><div><b>${good}/6</b>ส่งถูกเป๊ะ</div><div><b>${foundIn(id)}/${slipIds(id).length}</b>คำหลุดที่เจอ</div></div>${clue ? `<p class="clue">ใบ้คำหลุดที่ยังไม่เจอ ข้อความ “${esc(m[1])}” ${esc(m[3][ki][2])}</p>` : '<p class="clue">เจอคำหลุดครบแล้ว เจ๊ไม่รู้จะอายหรือภูมิใจดี</p>'}<div class="acts"><button class="btn" id="nx" data-main="end">คุยกับ${{ boss: 'หัวหน้า', granny: 'ยาย', goose: 'ห่าน' }[nx]}ต่อ <kbd>Enter</kbd></button><button class="btn alt" id="again" data-key="KeyR">แชตใหม่ <kbd>R</kbd></button><button class="btn alt" id="hm">กลับหน้าแรก</button></div></div>`);
    $('#nx').onclick = () => openChat(nx); $('#again').onclick = () => openChat(id); $('#hm').onclick = renderHome; }, 500);
}
/* where the big button on the front page leads: the first thing not done yet */
function onward() {
  const L = save.lang, i = EPISODES.findIndex((_, k) => !save.done[L][k]), k = SEASON2.findIndex((_, n) => !save.s2[L][n]), c = CHAT_IDS.find((id) => save.chat[L].end[id] === undefined);
  if (isNew()) return ['เริ่มจาก 2 ปุ่ม', openWarm]; const u = i >= 0 && save.aid && nextUnit(i); if (u) return Object.assign([`เรียนปุ่ม ${unitTag(u)}`, () => openUnit(u)], { unit: u }); if (i >= 0) return [`${Object.keys(save.done[L]).length ? 'เล่นต่อ' : 'เริ่ม'}ตอนที่ ${i + 1}`, () => openEpisode(i)];
  const m = nextMore(); if (m >= 0) return [`เล่นต่อตอนที่ ${m + 1 + FIRST}`, () => openMore(m)];
  if (k >= 0) return [`ต่อซีซัน 2 ตอนที่ ${k + 1}`, () => openS2(k)]; if (c) return ['แชตแทนเจ๊', () => openChat(c)]; return ['ช่วยเจ๊วันนี้', openDaily];
}
