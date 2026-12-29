/* Two more arcade games. Both share the egg game's loop: G.raf, a tick with dt, a key handler. */
const NAG = {
  th: [
    ['ล้างจานหรือยัง', 'จานยังไม่อยากอาบน้ำค่ะ'], ['แล้วเงินไปไหนหมด', 'อยู่ที่ห่านค่ะ'], ['กลับดึกทุกวัน ไปไหนมา', 'ไปทำงานค่ะยาย'],
    ['วัน ๆ นั่งจิ้มแต่จอ ได้อะไร', 'จิ้มแล้วได้เงินค่ะ'], ['ผอมลงนะ กินข้าวบ้างหรือเปล่า', 'กินทั้งวันค่ะยาย'], ['อ้วนขึ้นนะ กินอะไรเข้าไป', 'กินกับข้าวยายนั่นแหละ'],
    ['ตัดผมทรงอะไรมา เหมือนโดนไฟดูด', 'นี่หงอนค่ะ ไม่ใช่ผม'], ['เปิดแอร์ทั้งคืน ค่าไฟใครจ่าย', 'ยายจ่ายค่ะ ขอบคุณค่ะ'], ['เมื่อไรจะแต่งงาน ยายอยากอุ้มเหลน', 'อุ้มไข่ไปก่อนนะยาย'],
    ['ลูกข้างบ้านเขาได้เป็นหมอแล้ว', 'หนูก็ได้เป็นหนี้แล้วค่ะ'], ['ทำไมไม่รับโทรศัพท์ยาย', 'ยายโทรเข้ารีโมตทีวีค่ะ'], ['ตื่นสายแบบนี้จะทันใครเขา', 'ทันมื้อเที่ยงพอดีค่ะ'],
    ['เสื้อขาดแบบนี้ ไม่มีเงินซื้อใหม่เหรอ', 'ตัวนี้แพงเพราะขาดค่ะ'], ['สมัยยายเดินไปโรงเรียนสิบกิโล', 'สมัยหนูรถติดสิบกิโลค่ะ'], ['เล่นแต่มือถือ เดี๋ยวตาก็เสีย', 'ยายส่งสวัสดีวันจันทร์มาเองนะ'], ['ยายพูดคำเดียว เถียงสิบคำ', 'ไม่ได้เถียงค่ะ แค่พิมพ์ตอบ'],
  ],
  en: [
    ['Did you wash the dishes?', 'they like it dirty'], ['Where did the money go?', 'ask the goose'], ['Why are you home so late?', 'i was at work, granny'],
    ['You tap that screen all day. For what?', 'for money, mostly'], ['You look thin. Do you eat?', 'i never stopped eating'], ['You got bigger. What did you eat?', 'your cooking, granny'],
    ['What happened to your hair?', 'it is a comb, not hair'], ['The fan ran all night. Who pays?', 'you do, and thank you'], ['When will you get married?', 'hold this egg for now'],
    ['The boy next door is a doctor now.', 'and i am in debt now'], ['Why did you not pick up my call?', 'you called the tv remote'], ['You woke up at noon!', 'just in time for lunch'],
    ['I walked ten miles to school.', 'i sat in traffic for ten'], ['One word from me, ten words from you.', 'i am not arguing, i am typing'],
  ],
};
function startLoop(o, tick) {
  G = fresh({ t: 0, ...o }); let prev = performance.now();
  const loop = (now) => { if (!G || G.over) return; const dt = Math.min(0.05, (now - prev) / 1000); prev = now; G.t += dt; tick(dt); if (G && !G.over) G.raf = requestAnimationFrame(loop); };
  G.raf = requestAnimationFrame(loop);
}
const pace = () => (clamp(save.wpm[save.lang] || 12, 8, 90) * 5) / 60; // the player's own letters per second
function gameEnd({ id, score, unit, heads, texts, again, e, d }) {
  G.over = true; hint(null); $('#line').textContent = ''; $('.say')?.remove(); const L = save.lang, best = score > (save[id][L] || 0); if (best) save[id][L] = score; store();
  const k = score >= 15 ? 0 : score >= 5 ? 1 : 2, G0 = G;
  setTimeout(() => { if (G !== G0) return; overlay(`<div class="thumb stage still" style="${stageStyle(e, d, 0.5)}">${sceneSVG(e.scene)}</div><div class="in"><h2>${heads[k]}</h2><p>${texts[k]}</p><div class="nums"><div><b>${score}</b>${unit}${best && score ? ' สถิติใหม่' : ''}</div><div><b>${save[id][L] || 0}</b>สถิติสูงสุด</div><div><b>${acc()}%</b>ถูกตั้งแต่ครั้งแรก</div></div><div class="acts"><button class="btn" id="again" data-main="end">เล่นอีกรอบ <kbd>Enter</kbd></button><button class="btn alt" id="hm">กลับหน้าแรก</button></div></div>`); $('#again').onclick = again; $('#hm').onclick = renderHome; }, 700);
}

/* ---------- goose chase: every letter is a step away, every second he gains ---------- */
const GAP = 24; // letters between the hen and the beak
function openGoose() {
  const e = { scene: 'debt', wall: '#ff7a55' }, pool = wordsUpTo(reach()).filter((w) => w.length < 11);
  shell('ห่านไล่กวด', e, 'debt');
  overlay(`<div class="in"><h2>ห่านไล่กวด</h2><p>พิมพ์คำเพื่อวิ่งหนี ทุกตัวอักษรคือหนึ่งก้าว พิมพ์ผิดคือสะดุด ห่านเร็วขึ้นเรื่อย ๆ</p><p class="sub" style="margin:0">ทุกคำที่แปดเป็นคำทอง พิมพ์จบแล้วห่านจะลื่นล้มถอยไปไกล</p><div class="acts"><button class="btn" data-main>วิ่ง <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); startLoop({ mode: 'goose', pool, e, gap: 0.35, score: 0, n: 0, list: [], go: false, sp: pace() * (save.aid ? 0.5 : 0.65) }, gooseTick); while (G.list.length < 4) gooseWord(); gooseView(); };
}
function gooseWord() { const near = G.list.slice(-3), opts = G.pool.filter((w) => !near.includes(w)), gold = (G.score + G.list.length + 1) % 8 === 0; G.list.push(gold ? pick([...opts].sort((a, b) => b.length - a.length).slice(0, 12)) : pick(opts.length ? opts : G.pool)); }
function gooseTick(dt) {
  if (!G.go) return; G.gap = clamp(G.gap + (G.sp * (1 + G.score * 0.03) * dt) / GAP, 0, 1); $('#stage').style.setProperty('--d', G.gap.toFixed(3));
  if (G.gap >= 1) { snd.bad(); flash('bad', 600); gameEnd({ id: 'goose', score: G.score, unit: 'คำ', e: G.e, d: 1, again: openGoose, heads: ['ห่านขอจับมือ', 'หนีได้ถึงปากซอย', 'โดนจับตั้งแต่หน้าบ้าน'], texts: ['เขาบอกว่าทวงมาสามสิบปี ไม่เคยเจอใครวิ่งไวขนาดนี้ แต่ดอกเบี้ยยังเท่าเดิม', 'ห่านนั่งพักข้าง ๆ แล้วแบ่งน้ำให้ จากนั้นคิดค่าน้ำ', 'ห่านไม่ได้วิ่งด้วยซ้ำ เขายืนรออยู่แล้ว'] }); }
}
function gooseView() {
  const w = G.list[0], gold = (G.score + 1) % 8 === 0; G.want = [...w][G.n];
  $('#line').innerHTML = `<span class="${gold ? 'gold' : ''} now">${clusterMark({ w, n: G.n })}</span>${G.list.slice(1, 4).map((x) => `<span class="later">${esc(x)}</span>`).join('')}`; hint(G.want);
  $('#sAcc').textContent = `หนีได้ ${G.score} คำ`; $('#sSpd').textContent = save.goose[save.lang] ? `สถิติ ${save.goose[save.lang]}` : '';
}
function gooseKey(code, ch, alt) {
  G.go = true;
  if (ch === G.want || alt === G.want) {
    if (!G.miss) tally(G.want, true); G.miss = false; G.n++; G.gap = Math.max(0, G.gap - 1 / GAP); snd.ok(); flash('peck', 90); nudge(false);
    if (G.n >= [...G.list[0]].length) { const gold = (G.score + 1) % 8 === 0; G.score++; G.n = 0; G.list.shift(); gooseWord(); if (gold) { G.gap = Math.max(0, G.gap - 0.35); snd.cluck(); flash('cheer', 420); say(pick(['ห่านลื่นใบเสร็จ', 'ห่านหยุดนับเงินทอน', 'ห่านสะดุดดอกเบี้ยตัวเอง']), 1800); } }
  } else { if (!G.miss) tally(G.want, false); G.miss = true; G.gap = Math.min(1, G.gap + 0.05); badKey(code, ch); }
  gooseView();
}

/* ---------- arguing with granny: answer before she finishes the sentence ---------- */
function openArgue() {
  const e = { scene: 'argue', wall: '#8fd6b0' };
  shell('เถียงกับยาย', e, 'argue');
  overlay(`<div class="in"><h2>เถียงกับยาย</h2><p>ยายเริ่มบ่นแล้ว พิมพ์คำตอบให้จบก่อนยายพูดจบ ตอบไม่ทันสามครั้งคือแพ้</p><p class="sub" style="margin:0">ใช้ปุ่มเกือบทั้งแป้น เหมาะกับคนที่ผ่านตอนที่ 8 แล้ว แต่จะลองเลยก็ได้ ยายไม่ถือ</p><div class="acts"><button class="btn" data-main>เถียง <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); startLoop({ mode: 'argue', e, score: 0, lost: 0, bag: [], sp: pace() * (save.aid ? 0.6 : 0.8) }, argueTick); $('#stage').insertAdjacentHTML('beforeend', '<div class="nag"><span></span></div>'); argueNext(); };
}
function argueNext() {
  if (!G.bag.length) G.bag = G.score + G.lost ? shuffle(NAG[save.lang]) : [...NAG[save.lang]].map((x, i) => [i + Math.random() * 4, x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); // short answers first
  [G.ask, G.ans] = G.bag.shift(); G.n = 0; G.miss = false; G.parts2 = clusters(G.ask); G.left = G.full = 2.4 + [...G.ans].length / (G.sp * (1 + G.score * 0.04)); G.shown = -1; $('#line').classList.remove('hush'); argueView();
}
function argueTick(dt) {
  if (G.pause > 0) { G.pause -= dt; if (G.pause <= 0) argueNext(); return; }
  G.left -= dt; const f = clamp(1 - G.left / G.full, 0, 1), n = Math.ceil(f * G.parts2.length); $('#stage').style.setProperty('--p', f.toFixed(3));
  if (n !== G.shown) { G.shown = n; $('.nag span').innerHTML = `${esc(G.parts2.slice(0, n).join(''))}<i>${esc(G.parts2.slice(n).join(''))}</i>`; }
  if (G.left <= 0) {
    G.lost++; $('#stage').style.setProperty('--d', (G.lost / 3).toFixed(2)); snd.splat(); flash('bad', 500);
    if (G.lost >= 3) return gameEnd({ id: 'argue', score: G.score, unit: 'ประโยค', e: G.e, d: 0.9, again: openArgue, heads: ['ยายยอมแพ้ครั้งแรกในชีวิต', 'เถียงได้สูสี', 'ยายชนะตามเคย'], texts: ['ยายนิ่งไปสิบวินาที แล้วบอกว่าไปกินข้าว ซึ่งแปลว่ายายแพ้แต่ไม่พูด', 'ยายบอกว่าปากเก่งเหมือนใคร เจ๊บอกว่าเหมือนยาย ยายเลยเงียบ', 'ยายเถียงชนะมาแล้วสามรุ่น ไม่ต้องเสียใจ ไปกินข้าว'] });
    say(pick(['ยายพูดจบแล้ว เถียงไม่ทัน', 'ไม่ตอบแปลว่ายอมรับ ยายว่าอย่างนั้น']), 1500); G.pause = 1.5; G.want = null; hint(null); $('#line').classList.add('hush'); argueStat();
  }
}
const argueStat = () => { $('#sAcc').textContent = `เถียงได้ ${G.score}`; $('#sSpd').textContent = `แพ้ ${G.lost}/3`; };
function argueView() { G.want = [...G.ans][G.n]; $('#line').innerHTML = clusterMark({ w: G.ans, n: G.n }).replace(/<span class="([^"]*)"> <\/span>/g, '<span class="sp $1"></span>'); hint(G.want); argueStat(); }
function argueKey(code, ch, alt) {
  if (G.pause > 0 || !G.want) return;
  if (ch === G.want || alt === G.want) {
    if (!G.miss) tally(G.want, true); G.miss = false; G.n++; snd.ok(); flash('peck', 90); nudge(false);
    if (G.n >= [...G.ans].length) { G.score++; snd.cluck(); flash('cheer', 420); G.pause = 0.9; G.want = null; hint(null); $('.nag span').innerHTML = pick(['...', 'หืม', 'เดี๋ยวนะ', 'ใครสอนให้พูดแบบนี้']); if (G.score % 5 === 0 && G.lost) { G.lost--; $('#stage').style.setProperty('--d', (G.lost / 3).toFixed(2)); say('ยายใจอ่อน คืนให้หนึ่งแต้ม', 1600); } $('#line').classList.add('hush'); return argueStat(); }
  } else { if (!G.miss) tally(G.want, false); G.miss = true; badKey(code, ch); }
  argueView();
}
if (typeof module !== 'undefined') module.exports = { NAG };
