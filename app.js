const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* a phone or tablet with nothing but a finger to type with */
const TOUCH = matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches;

/* ---------- save ---------- */
const KEY = 'pim-pid';
let save = { lang: 'th', sound: true, board: 'auto', done: { th: {}, en: {} }, chars: { th: {}, en: {} }, wpm: { th: 0, en: 0 }, egg: { th: 0, en: 0 } };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (!save.v) { save.v = 2; if (save.board === 'show') save.board = 'auto'; } // keys now fade as they are learnt
save.seen = save.seen || { th: {}, en: {} };
for (const k of ['s2', 'more', 'part', 'dance', 'unit']) save[k] = save[k] || { th: {}, en: {} };
for (const k of ['warm', 'goose', 'argue']) save[k] = save[k] || { th: 0, en: 0 };
save.chat = save.chat || {}; for (const l of ['th', 'en']) save.chat[l] = { slips: [], end: {}, ...save.chat[l] };
save.aid ??= Object.keys(save.done.th).length + Object.keys(save.done.en).length < 3; // people who already play keep the board they know
save.log = save.log || { th: {}, en: {} };
save.daily = save.daily || { last: 0, run: 0, best: 0, total: 0, res: {} };
for (const id in SPECIALS) save[id] = save[id] || {}; // chapter -> { g, acc, wpm }
let courseLang = null; // the chosen course while a special or a duel borrows the other board
const store = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...save, lang: courseLang || save.lang })); } catch {} };

/* ---------- keyboard model ---------- */
const KEYS = {}; // lang -> char -> {code, shift, finger}
for (const lang of ['th', 'en']) {
  KEYS[lang] = { ' ': { code: 'Space', shift: false, finger: 4 } };
  ROWS.forEach((row, r) => row.forEach((code, c) => {
    for (const s of ['shift', 'base']) KEYS[lang][[...CHARS[lang][s][r]][c]] = { code, shift: s === 'shift', finger: FINGER[r][c] };
  }));
}
const MARK = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;
const show = (ch) => (ch === ' ' ? 'เว้นวรรค' : MARK.test(ch) ? '◌' + ch : ch);
function charFrom(code, shift) {
  if (code === 'Space') return ' ';
  for (let r = 0; r < 4; r++) { const c = ROWS[r].indexOf(code); if (c >= 0) return [...CHARS[save.lang][shift ? 'shift' : 'base'][r]][c]; }
  return null;
}
const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('th', { granularity: 'grapheme' }) : null;
const clusters = (t) => (seg ? [...seg.segment(t)].map((x) => x.segment) : t.match(/[^\u0E31\u0E33-\u0E3A\u0E47-\u0E4E][\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]*/g) || []);

/* ---------- sound: correct keys play the hen's tune, so rhythm is audible ---------- */
let ac, step = 0;
const TUNE = [0, 2, 4, 7, 4, 2, 4, 0, 2, 4, 5, 9, 7, 5, 4, 2, 0, 4, 7, 12, 9, 7, 4, 7, 5, 4, 2, 5, 4, 2, 0, 0];
function tone(f, d, type = 'triangle', v = 0.12, to = f, at = 0) {
  if (!save.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
  } catch {}
}
const snd = {
  ok() { const n = TUNE[step % 32]; tone(392 * 2 ** (n / 12), 0.17); if (step % 4 === 0) tone(98 * 2 ** ([0, 0, 5, 7][(step >> 3) % 4] / 12), 0.22, 'sine', 0.2); step++; },
  bad() { tone(620, 0.09, 'sawtooth', 0.07, 1050); tone(1000, 0.2, 'sawtooth', 0.08, 260, 0.08); },
  cluck() { [0, 0.09, 0.18].forEach((t, i) => tone(420 + i * 40, 0.06, 'square', 0.05, 300, t)); tone(520, 0.24, 'square', 0.06, 860, 0.28); },
  splat() { tone(300, 0.25, 'sine', 0.2, 60); },
};

/* ---------- home ---------- */
const home = $('#home'), play = $('#play');
const stageStyle = (e, d = 0.15, p = 0.35, r = 0.5) => `--wall:${e.wall};--d:${d};--p:${p};--r:${r}`;
const GRADE = [['g', 'ชีวิตดี'], ['m', 'ชีวิตพอทน'], ['b', 'ชีวิตพัง']];
const nextEp = () => { const i = EPISODES.findIndex((_, i) => !save.done[save.lang][i]); return i < 0 ? 0 : i; };
const newChars = (e) => {
  const out = [];
  if (e.keys === 'SHIFT') return [...new Set([...(e[save.lang].drill.join(''))])].filter((c) => KEYS[save.lang][c]?.shift);
  e.keys.split(' ').filter(Boolean).forEach((k) => { const c = charFrom(k, false); if ([...e[save.lang].drill, ...e[save.lang].words, ...e[save.lang].lines].join('').includes(c)) out.push(c); });
  return out;
};
function heroArt() {
  const cols = [0, 1, 2, 3, 3, 5, 5, 6, 7, 8], home = [...CHARS[save.lang].base[2]];
  const keys = cols.map((f, i) => `<g class="hk ${i === 1 ? 'pk' : ''}" style="animation-delay:-${performance.now() % 2800}ms"><rect x="${-14 + i * 62}" y="372" width="56" height="60" rx="6" fill="${INK}"/><text x="${14 + i * 62}" y="412" text-anchor="middle" class="rd" font-size="30" fill="var(--f${f})">${esc(show(home[i]).toUpperCase())}</text></g>`).join('');
  return `<svg viewBox="0 0 600 444" aria-hidden="true">${keys}${hen({ x: 180, y: 372, h: 262, leg: 0.26, cls: 'star', mood: 'pecker' })}</svg>`;
}
function renderHome() {
  if (courseLang) { save.lang = courseLang; courseLang = null; }
  if (location.hash) try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  stop(); play.hidden = true; home.hidden = false; document.body.style.overflow = '';
  const L = save.lang, n = nextEp(), done = save.done[L], count = Object.keys(done).length;
  home.innerHTML = `<header class="hero stage" style="--d:0;--wall:#f4c60b"><div class="hero-in">
    <div><h1>พิมพ์<b>ผิด</b><br>ชีวิตเปลี่ยน</h1><p>เจ๊จิกเป็นไก่ ไม่มีนิ้ว ขอยืมสิบนิ้วของคุณมาพิมพ์สัมผัสแทนหน่อย พิมพ์ถูกชีวิตเจ๊รุ่ง พิมพ์ผิดก็รู้กัน</p>
    <div class="bar"><span id="lt">เลือกบทเรียน</span><div class="tog" role="group" aria-labelledby="lt"><button data-lang="th" aria-pressed="${L === 'th'}">พิมพ์ไทย</button><button data-lang="en" lang="en" aria-pressed="${L === 'en'}">English</button></div></div>
    <div class="start"><button class="btn" id="go">${onward()[0]}</button><span class="fj">หรือวางนิ้วชี้บนปุ่มที่มีขีดนูน แล้วกด <kbd id="kf">F</kbd> กับ <kbd id="kj">J</kbd> พร้อมกัน</span></div></div>
    <div class="hero-art">${heroArt()}</div></div></header>
  <main>${count || save.daily.total ? dailyHTML() + danceHTML() : ''}<h2${count || save.daily.total ? ' class="gap"' : ''}>ซีซัน 1 เจ๊จิกหัดพิมพ์${L === 'th' ? 'ไทย' : 'อังกฤษ'} ${((n) => (n ? `(ผ่านแล้ว ${n} จาก ${FIRST + MORE.length} ตอน)` : `${FIRST + MORE.length} ตอน`))(count + Object.keys(save.more[L]).length)}</h2><p class="sub">เริ่มตรงนี้ เรียนปุ่มใหม่ทีละคู่ แล้วเอาไปช่วยเจ๊ในแต่ละตอน ซึ่งจบได้สามแบบตามความแม่นของคุณ พิมพ์เป็นอยู่แล้วจะข้ามไปตอนไหนก็ได้ ${isNew() ? '' : '<button class="lk" id="wm">อุ่นเครื่อง 8 ปุ่มแรก</button>'}</p>
  ${unitsHTML()}<h3 class="half">ตอนที่ 1 ถึง 9 เอาปุ่มไปใช้จริง</h3>
  <div class="eps">${EPISODES.map((e, i) => { const r = done[i]; return `<button class="ep ${i === n && !r ? 'next' : ''}" data-ep="${i}"><div class="thumb stage" style="${stageStyle(e, r ? [0.05, 0.5, 0.95][r.g] : 0.25)}">${sceneSVG(e.scene)}<span class="tag ${r ? GRADE[r.g][0] : ''}">${r ? `${GRADE[r.g][1]} ${r.acc}%` : 'ตอนที่ ' + (i + 1)}</span></div>
    <div class="in"><h3>${e.title}</h3><p class="${r ? 'res' : ''}">${r ? e.end[r.g][0] : i === 8 ? 'ใช้ทุกปุ่มที่เรียนมา' : 'ปุ่มใหม่'}</p>${r || i === 8 ? '' : `<div class="keys">${newChars(e).slice(0, 12).map((c) => `<i>${esc(show(c))}</i>`).join('')}</div>`}</div></button>`; }).join('')}</div>
  ${moreHTML()}
  ${s2HTML()}
  ${chatHTML()}
  ${specialIds().map(specialHTML).join('')}
  ${mineHTML()}
  <div class="extra"><div><h2>ไข่หล่น</h2><p>ไข่ตกจากฟ้า พิมพ์คำบนไข่ให้ทันก่อนกลายเป็นไข่ดาว ใช้เฉพาะปุ่มที่เรียนแล้ว${save.egg[L] ? ` สถิติของคุณคือ ${save.egg[L]} ตัว` : ''}</p><button class="btn alt" id="egg">รับไข่</button></div>
  <div><h2>ห่านไล่กวด</h2><p>พิมพ์คำเพื่อวิ่งหนีเจ้าหนี้ พิมพ์ผิดคือสะดุด ใช้เฉพาะปุ่มที่เรียนแล้ว${save.goose[L] ? ` สถิติของคุณคือ ${save.goose[L]} คำ` : ''}</p><button class="btn alt" id="goose">วิ่งหนี</button></div>
  <div><h2>เถียงกับยาย</h2><p>พิมพ์คำตอบให้จบก่อนยายพูดจบ ใช้ปุ่มเกือบทั้งแป้น${save.argue[L] ? ` สถิติของคุณคือ ${save.argue[L]} ประโยค` : ''}</p><button class="btn alt" id="argue">เถียง</button></div>
  <div><h2>ห้องอบรมนิ้ว</h2><p>${weak().length ? `นิ้วพลาดบ่อยที่ ${weak().map((c) => `<b class="kc">${esc(show(c))}</b>`).join(' ')} เรียกมาอบรมก่อนประเมินโบนัส` : 'เล่นสักตอนก่อน แล้วเจ๊จะรู้ว่านิ้วไหนแอบอู้'}</p><button class="btn alt" id="weak" ${weak().length ? '' : 'disabled style="opacity:.5;cursor:default"'}>เรียกมาอบรม</button></div></div>
  ${count || save.daily.total ? '' : danceHTML() + dailyHTML()}${reportHTML()}${backupHTML()}
  <footer>ไม่ต้องเปลี่ยนภาษาแป้นพิมพ์ในเครื่อง เว็บอ่านจากตำแหน่งปุ่มเอง ภาษาไทยใช้ผังเกษมณี สถิติเก็บไว้ในเบราว์เซอร์นี้เท่านั้น</footer></main>`;
  wake(home);
  $$('[data-lang]').forEach((b) => (b.onclick = () => { save.lang = b.dataset.lang; store(); renderHome(); $(`[data-lang=${save.lang}]`).focus(); }));
  $$('[data-ep]').forEach((b) => (b.onclick = () => openEpisode(+b.dataset.ep)));
  $('#daily').onclick = openDaily; $$('[data-sp]').forEach((b) => (b.onclick = () => openSpecial(b.dataset.sp, +b.dataset.ch))); wireCharts(history30()); wireBackup();
  $('#go').onclick = beginNext; if ($('#wm')) $('#wm').onclick = openWarm; $$('[data-unit]').forEach((b) => (b.onclick = () => openUnit(units()[+b.dataset.unit]))); $$('[data-song]').forEach((b) => (b.onclick = () => openDance(+b.dataset.song))); $$('[data-more]').forEach((b) => (b.onclick = () => openMore(+b.dataset.more))); $$('[data-s2]').forEach((b) => (b.onclick = () => openS2(+b.dataset.s2))); $$('[data-chat]').forEach((b) => (b.onclick = () => openChat(b.dataset.chat))); $('#goose').onclick = openGoose; $('#argue').onclick = openArgue; wireMine(); $('#egg').onclick = openEggs; if (weak().length) $('#weak').onclick = openWeak;
}
function weak() {
  return Object.entries(save.chars[save.lang]).filter(([c, [ok, no]]) => c !== ' ' && no >= 2 && no / (ok + no) > 0.08)
    .sort((a, b) => b[1][1] / (b[1][0] + b[1][1]) - a[1][1] / (a[1][0] + a[1][1])).slice(0, 5).map((x) => x[0]);
}

/* ---------- play shell ---------- */
let G = null; // current game
function stop() { if (G) { clearInterval(G.timer); cancelAnimationFrame(G.raf); clearTimeout(G.sayT); if (!G.over) G.quiet?.(); } G = null; }
const face = '<svg viewBox="0 0 40 34"><g fill="none" stroke="#17130f" stroke-width="3.4" stroke-linecap="round"><g class="cl"><path d="M9 14Q13 18 17 14M23 14Q27 18 31 14"/></g><g class="op"><circle cx="13" cy="14" r="7" fill="#fffdf4" stroke="none"/><circle cx="27" cy="14" r="7" fill="#fffdf4" stroke="none"/><circle cx="13" cy="12" r="1.4" fill="#17130f"/><circle cx="27" cy="12" r="1.4" fill="#17130f"/></g><g class="xx"><path d="M9 10L17 18M17 10L9 18M23 10L31 18M31 10L23 18"/></g></g></svg>';
function shell(title, ep, scene) {
  stop(); home.hidden = true; play.hidden = false; scrollTo(0, 0); document.activeElement?.blur();
  const L = save.lang;
  const key = (code, r, c) => { const b = [...CHARS[L].base[r]][c], s = [...CHARS[L].shift[r]][c]; const up = L === 'en' && /[a-z]/.test(b);
    return `<button tabindex="-1" class="k ${code === 'KeyF' || code === 'KeyJ' ? 'home' : ''}" data-code="${code}" style="--c:var(--f${FINGER[r][c]})"><span class="${MARK.test(b) ? 'mk' : ''}">${esc(up ? s : show(b))}</span>${up ? '' : `<small>${esc(show(s))}</small>`}</button>`; };
  const sh = (side, f) => `<button tabindex="-1" class="k wide" data-code="Shift${side}" style="--c:var(--f${f})">Shift</button>`;
  play.classList.remove('coding', 'blind'); play.classList.toggle('tap', TOUCH);
  play.innerHTML = `<div class="top"><button class="s" id="back">กลับ</button><div class="name">${title}</div><div class="stat" id="sAcc"></div><div class="stat spd" id="sSpd"></div><button class="s" id="skipl" hidden>ข้าม</button><button class="s" id="aid"></button><button class="s" id="bm"></button><button class="s" id="snd"></button></div>
  <div class="stage" id="stage" style="${stageStyle(ep, 0, 0, 0)}" data-scene="${scene}">${scene ? sceneSVG(scene) : ''}<div class="prog"><i></i></div></div>
  <div class="type"><div class="line" id="line"></div><div class="hint" id="hint"></div></div>
  <div class="board" data-mode="${save.board}" aria-hidden="true">${ROWS.map((row, r) => `<div class="kr">${r === 3 ? sh('Left', 0) : ''}${row.map((k, c) => key(k, r, c)).join('')}${r === 3 ? sh('Right', 8) : ''}</div>`).join('')}<div class="kr"><button tabindex="-1" class="k space" data-code="Space" style="--c:var(--f4)"></button></div>
  <div class="crew">${[0, 1, 2, 3, 4, 4, 5, 6, 7, 8].map((f, i) => `<div class="fg ${i === 4 ? 'gap' : ''}" data-f="${f}" data-i="${i}" style="--c:var(--f${f});--h:${[52, 62, 68, 63, 46, 46, 63, 68, 62, 52][i]}px">${face}</div>`).join('')}</div></div>`;
  wake(play); $('#back').onclick = renderHome;
  const lab = () => { $('#bm').textContent = (innerWidth < 600 ? { auto: 'แป้นอัตโนมัติ', show: 'แป้นโชว์', blank: 'แป้นซ่อน' } : { auto: 'แป้น: ซ่อนตัวที่จำได้', show: 'แป้น: โชว์หมด', blank: 'แป้น: ซ่อนหมด' })[save.board]; fade(); $('#snd').textContent = save.sound ? 'ปิดเสียง' : 'เปิดเสียง'; $('.board').dataset.mode = save.board; };
  $('#bm').onclick = (e) => { save.board = { auto: 'show', show: 'blank', blank: 'auto' }[save.board]; store(); lab(); hint(G?.want); e.target.blur(); };
  $('#snd').onclick = (e) => { save.sound = !save.sound; store(); lab(); e.target.blur(); };
  const aidLab = () => { $('#aid').textContent = `ตัวช่วย ${save.aid ? 'เปิด' : 'ปิด'}`; $('#aid').setAttribute('aria-pressed', save.aid); dimKeys(); };
  $('#aid').onclick = (e) => { save.aid = !save.aid; store(); aidLab(); hint(G?.want); e.target.blur(); }; aidLab();
  $('#skipl').onclick = (e) => { e.target.blur(); skipLine(); };
  lab();
  let tapShift = false;
  $('.board').onpointerdown = (e) => {
    const k = e.target.closest('.k') || nearKey(e.clientX, e.clientY); if (!k) return; e.preventDefault(); play.classList.add('tap');
    if (k.dataset.code.startsWith('Shift')) { tapShift = !tapShift; $$('.k.wide').forEach((x) => x.classList.toggle('hit', tapShift)); $('.board').classList.toggle('sh', tapShift); return; }
    if (G) G.taps = (G.taps || 0) + 1;
    press(k.dataset.code, tapShift); tapShift = false; $('.board')?.classList.remove('sh'); $$('.k.wide').forEach((x) => x.classList.remove('hit'));
  };
}
/* a finger that lands between keys means the closest one */
function nearKey(x, y) {
  let best = null, d = 26;
  $$('.board .k').forEach((k) => { const r = k.getBoundingClientRect(), q = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (q < d) { d = q; best = k; } });
  return best;
}
function hint(ch) {
  $$('.k.next').forEach((k) => k.classList.remove('next')); $$('.fg.up').forEach((k) => k.classList.remove('up'));
  const h = $('#hint'); if (!h) return;
  const k = ch && KEYS[save.lang][ch]; if (!k) { h.textContent = ''; return; }
  const cap = $(`.k[data-code="${k.code}"]`), tease = !save.aid && save.board === 'auto' && learnt(ch) === 2;
  clearTimeout(hint.t); $$('.k.peek').forEach((x) => x.classList.remove('peek'));
  const point = () => !play.classList.contains('blind') && cap?.classList.add('next', ...(tease ? ['peek'] : []));
  if (tease) hint.t = setTimeout(() => { if (G?.want === ch) point(); }, 2200); else point(); // learnt keys: remember first, help later
  $$(`.fg[data-f="${k.finger}"]`).forEach((f) => f.classList.add('up'));
  const side = k.finger < 4 ? 'Right' : 'Left';
  if (k.shift) { $(`.k[data-code=Shift${side}]`).classList.add('next'); $(`.fg[data-f="${side === 'Right' ? 8 : 0}"]`).classList.add('up'); }
  h.innerHTML = `${k.shift ? `ก้อย${side === 'Right' ? 'ขวา' : 'ซ้าย'}กด Shift ค้าง แล้ว` : ''}ใช้นิ้ว${FINGER_NAMES[k.finger]}กด <b style="background:var(--f${k.finger})">${esc(show(ch))}</b>`;
}
function flash(cls, ms) { const s = $('#stage'); if (!s) return; s.classList.remove(cls); void s.offsetWidth; s.classList.add(cls); setTimeout(() => s.classList.remove(cls), ms); }
function say(t, ms = 2600) { if (!G) return; $('.say')?.remove(); const d = document.createElement('div'); d.className = 'say'; d.textContent = t; $('#stage').append(d); clearTimeout(G.sayT); G.sayT = setTimeout(() => d.remove(), ms); }
function litter(ch) {
  const s = $('#stage'); if (!ch || ch === ' ') return; const old = $$('.junk', s); if (old.length > 34) old[0].remove();
  const j = document.createElement('div'); j.className = 'junk'; j.textContent = show(ch);
  const h = s.clientHeight; j.style.left = 3 + Math.random() * 92 + '%'; j.style.top = '10%'; s.append(j); void j.offsetWidth;
  j.style.top = h - 44 - Math.random() * h * 0.1 + 'px'; j.style.transform = `rotate(${Math.random() * 540 - 270}deg)`;
}
function tally(ch, ok) {
  const c = (save.chars[save.lang][ch] ||= [0, 0]); c[ok ? 0 : 1]++; if (c[0] + c[1] > 60) { c[0] *= 0.5; c[1] *= 0.5; }
  const f = (G.fing[KEYS[save.lang][ch].finger] ||= [0, 0]); f[ok ? 0 : 1]++; G[ok ? 'ok' : 'no']++;
  if (G.per && G.steps[G.si][2]) (G.per[ch] ||= [0, 0])[ok ? 0 : 1]++; // key lessons grade the exam lines only
}
function clock() {
  const n = performance.now(), d = G.last ? Math.min(n - G.last, 3000) : 0; G.ms += d; G.last = n;
  if (G.steps?.[G.si]?.[2]) { if (G.real.on) G.real.ms += d; G.real.on = true; } // the real lines are timed on their own
}
const realTally = (k) => { if (G.steps[G.si][2]) G.real[k]++; };
const wpm = () => (G.ms > 1500 ? Math.round((G.typed / 5) / (G.ms / 60000)) : 0);
const acc = () => (G.ok + G.no ? Math.round((G.ok / (G.ok + G.no)) * 100) : 100);
function stats() { $('#sAcc').textContent = `แม่น ${acc()}%`; $('#sSpd').textContent = `${wpm()} คำ/นาที`; }
function badKey(code, ch) {
  const w = G.want && KEYS[save.lang][G.want]; if (w && (save.board !== 'blank' || play.classList.contains('blind'))) $(`.k[data-code="${w.code}"]`)?.classList.add('next', 'peek');
  snd.bad(); flash('bad', 420); litter(ch);
  const k = $(`.k[data-code="${code}"]`); if (k) { k.classList.add('bad'); setTimeout(() => k.classList.remove('bad'), 260); }
  const l = $('#line'); l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake');
}
const fresh = (o) => ({ ok: 0, no: 0, ms: 0, last: 0, typed: 0, fing: {}, real: { ok: 0, no: 0, typed: 0, ms: 0, on: false }, streak: 0, danger: 0, ...o });

/* ---------- lesson builder ---------- */
const wordsUpTo = (i) => { const L = save.lang; return [...new Set(EPISODES.slice(0, i + 1).flatMap((x, k) => [...x[L].words, ...x[L].lines, POOL[k][L].w, ...POOL[k][L].l]).join(' ').split(' '))].filter((w) => w.length > 1 && w.length < 13); };
const need = (t, W) => { const c = [...t]; return c.filter((x) => W.includes(x)).length / c.length; };
/* words that lean on the keys this player keeps missing */
function repairWords(i, n) {
  const W = weak(); if (!W.length) return [];
  return shuffle(wordsUpTo(i)).map((w) => [need(w, W), w]).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
}
/* first visit: the hand-ordered lines. Later visits: unseen lines first, then the ones that use weak keys */
function lessonLines(i) {
  const L = save.lang, own = EPISODES[i][L], seen = save.seen[L][i] || [], W = weak();
  let words = own.words, lines = own.lines;
  if (seen.length) {
    const all = [...own.lines, ...POOL[i][L].l];
    lines = shuffle(all).sort((a, b) => (seen.lastIndexOf(a) - seen.lastIndexOf(b)) || need(b, W) - need(a, W)).slice(0, own.lines.length);
    const bag = shuffle([...new Set([...own.words.join(' ').split(' ').filter((w) => w !== 'ๆ'), ...POOL[i][L].w.split(' ')])]);
    words = own.words.map((_, k) => bag.slice(k * 5, k * 5 + 5).join(' '));
  }
  const fix = repairWords(i, 5);
  return { lines, steps: [...(fix.length > 1 ? [['ซ่อมนิ้ว', shuffle(fix).join(' ')]] : []), ...words.map((t) => ['ซ้อมคำ', t]), ...lines.map((t) => ['ของจริง', t, true])] };
}
/* a key is learnt after enough clean presses; its label then leaves the board */
const learnt = (ch) => { const c = save.chars[save.lang][ch]; if (!c || ch === ' ') return 0; const a = c[0] / (c[0] + c[1]); return c[0] >= 20 && a >= 0.95 ? 2 : c[0] >= 10 && a >= 0.9 ? 1 : 0; };
const learntAll = () => Object.keys(save.chars[save.lang]).filter((c) => learnt(c) === 2);
function fade() { $$('.board .k[data-code]').forEach((k) => { const ch = charFrom(k.dataset.code, false); if (ch && ch !== ' ') k.dataset.learnt = save.board === 'auto' ? learnt(ch) : 0; }); }

/* ---------- specials ---------- */
/* the special for the chosen course comes first */
const specialIds = () => Object.keys(SPECIALS).sort((a, b) => (SPECIALS[b].lang === save.lang) - (SPECIALS[a].lang === save.lang));
const specialHTML = (id) => {
  const S = SPECIALS[id], got = save[id], r = Object.values(got), e = S.chapters[0];
  return `<section class="special"><div class="thumb stage" style="${stageStyle(e, r.length ? Math.max(...r.map((x) => [0, 0.5, 1][x.g])) : 0.45, 0.6)}">${sceneSVG(e.scene)}</div>
    <div class="in"><h2>ตอนพิเศษ ${S.name}</h2><p>${S.blurb}</p>
    <div class="chs">${S.chapters.map((c, k) => { const d = got[k]; return `<button data-sp="${id}" data-ch="${k}"><b>${k + 1}. ${c.title}</b>${d ? `<span>${GRADE[d.g][1]} ${d.acc}% ${d.wpm} คำต่อนาที</span>` : `<span class="sy ${S.mono ? '' : 'th'}">${esc(c.keys.split(' ').map(show).join(' '))}</span>`}</button>`; }).join('')}</div></div></section>`;
};
/* play in another language without changing the course the player picked */
function borrow(lang) { if (!courseLang) courseLang = save.lang; save.lang = lang; }
function openSpecial(id, k) {
  const S = SPECIALS[id], e = S.chapters[k]; borrow(S.lang);
  shell(`ตอนพิเศษ ${e.title}`, e, e.scene); play.classList.toggle('coding', !!S.mono);
  overlay(`<div class="in"><p class="sub" style="margin:0">${S.name} ตอนที่ ${k + 1} จาก ${S.chapters.length}</p><h2>${e.title}</h2><p>${e.intro}</p>
    <div class="nk">${e.keys.split(' ').map((x) => `<span class="k" style="--c:var(--f${KEYS[S.lang][x].finger})"><span>${esc(show(x))}</span></span>`).join('')}</div><p class="sub" style="margin-bottom:0">${e.note}</p>
    <div class="acts"><button class="btn" data-main>${S.go} <kbd>Enter</kbd></button><button class="btn alt" id="skip" data-key="KeyS">ข้ามอุ่นนิ้ว <kbd>S</kbd></button></div></div>`);
  const rest = [...e.words.map((t) => ['ซ้อม', t]), ...e.lines.map((t) => [S.real, t, true])];
  const go = (steps) => () => { closeOverlay(); run({ i: -3, e, steps, sp: { id, k }, quips: S.quips }); };
  $('[data-main]').onclick = go([...e.drill.map((t) => ['อุ่นนิ้ว', t]), ...rest]); $('#skip').onclick = go(rest);
}
/* pieces of a played special that use its keys the player keeps missing */
function specialRepair(n) {
  const S = Object.entries(SPECIALS).filter(([id, s]) => s.lang === save.lang && Object.keys(save[id]).length).flatMap(([, s]) => s.chapters);
  const keys = S.flatMap((c) => c.keys.split(' ')), W = weak().filter((c) => keys.includes(c)); if (!W.length) return [];
  return shuffle([...new Set(S.flatMap((c) => [...c.words, ...c.lines]).join(' ').split(' '))].filter((w) => w.length > 1 && w.length < 13)).map((w) => [need(w, W), w]).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
}

/* ---------- story mode ---------- */
function openEpisode(i) {
  const e = EPISODES[i], c = e[save.lang];
  shell(`ตอนที่ ${i + 1} ${e.title}`, e, e.scene);
  const drill = c.drill.map((t) => ['อุ่นนิ้ว', t]), lesson = lessonLines(i), rest = lesson.steps;
  const parts = save.aid && !save.done[save.lang][i] ? episodeParts(i, drill, rest) : [[...drill, ...rest]], at = Math.min(save.part[save.lang][i] || 0, parts.length - 1);
  const nk = newChars(e);
  overlay(`<div class="in"><h2>${e.title}</h2><p>${e.intro}</p>
    ${nk.length ? `<div class="nk">${nk.map((x) => `<span class="k" style="--c:var(--f${KEYS[save.lang][x].finger})"><span>${esc(show(x))}</span></span>`).join('')}</div>` : ''}<p class="sub" style="margin-bottom:0">${e.note}</p>
    ${nextUnit(i) ? `<p class="warn">ปุ่มของตอนนี้ยังไม่ได้เรียนพื้นฐาน ถ้ายังไม่คล่อง <button class="lk" id="learn" data-key="KeyL">เรียนทีละปุ่มก่อน <kbd>L</kbd></button></p>` : ''}
    ${TOUCH ? '<p class="warn">บนมือถือแตะแป้นบนจอเล่นได้ แต่ถ้าอยากพิมพ์สัมผัสเป็นจริง ๆ ต้องใช้คีย์บอร์ดจริงนะ</p>' : ''}
    <div class="acts"><button class="btn" data-main>${at ? `เล่นต่อช่วงที่ ${at + 1} จาก ${parts.length}` : 'ช่วยเจ๊เลย'} <kbd>Enter</kbd></button>${at ? '<button class="btn alt" id="over" data-key="KeyR">เริ่มใหม่ตั้งแต่ต้น <kbd>R</kbd></button>' : ''}${drill.length ? `<button class="btn alt" id="skip" data-key="KeyS">${parts.length > 1 ? 'ไปบรรทัดจริงเลย' : 'ข้ามอุ่นนิ้ว'} <kbd>S</kbd></button>` : ''}</div>${parts.length > 1 && !at ? `<p class="sub" style="margin:10px 0 0">แบ่งเป็น ${parts.length} ช่วงสั้น ๆ พักระหว่างทางได้ แล้วกลับมาเล่นต่อ</p>` : ''}</div>`);
  if ($('#learn')) $('#learn').onclick = () => openUnit(nextUnit(i));
  const go = (o) => () => { closeOverlay(); run({ i, e, race: e.race, lines: lesson.lines, ...o }); };
  $('[data-main]').onclick = go(joinParts(parts, at)); if ($('#over')) $('#over').onclick = go(joinParts(parts, 0)); if ($('#skip')) $('#skip').onclick = go({ steps: rest });
}
function openWeak() {
  const W = weak(), e = { ...EPISODES[0], title: 'ห้องอบรมนิ้ว' };
  const best = [...new Set([...specialRepair(10), ...repairWords(reach(), 20)])].slice(0, 20);
  if (!best.length) return;
  shell(e.title, e, 'meeting');
  const mix = shuffle(best), steps = []; for (let k = 0; k < mix.length; k += 4) steps.push(['อบรม', mix.slice(k, k + 4).join(' ')]);
  overlay(`<div class="in"><h2>ห้องอบรมนิ้ว</h2><p>วันนี้เน้น ${W.map((c) => `<b class="kc">${esc(show(c))}</b>`).join(' ')} โดยเฉพาะ เจ๊เป็นวิทยากร ซึ่งแปลว่าเจ๊จะหลับ</p><div class="acts"><button class="btn" data-main>เริ่มอบรม <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => { closeOverlay(); run({ i: -1, e, steps }); };
}
const reach = () => { const d = Object.keys(save.done[save.lang]).map(Number); return Math.min(8, Math.max(-1, ...d) + 1); };
function run(o) {
  G = fresh({ mode: 'story', ...o, si: 0, pos: 0, total: o.steps.reduce((n, s) => n + s[1].length, 0) });
  G.rival = 0; G.rivalCps = (G.duel ? G.duel.wpm : clamp((save.wpm[save.lang] || 14) * 0.9, 8, 90)) * 5 / 60;
  $('#skipl').hidden = !!(G.duel || G.daily);
  G.timer = setInterval(() => {
    if (!G || G.over || document.hidden || $('.over')) return;
    const idle = G.last ? performance.now() - G.last : 0;
    if (idle > 2500) { setDanger(G.danger + 0.008); if (idle > 6000 && !G.nagged) { G.nagged = true; say(pick(SAY.idle), 3500); } }
    if (G.race && G.last) { G.rival = Math.min(1, G.rival + (G.rivalCps * 0.1) / G.total); $('#stage').style.setProperty('--r', G.rival); if (G.rival >= 1 && !G.lost) { G.lost = true; say(G.duel ? `${G.duel.name} เข้าเส้นแล้ว แต่ถ้าแม่นกว่ายังพลิกได้` : 'เฮียเข้าเส้นแล้ว แต่พิมพ์ต่อให้จบ มีศักดิ์ศรีหน่อย', 4000); } }
  }, 100);
  G.knew = learntAll(); loadLine(); stats();
}
function setDanger(v) { G.danger = clamp(v, 0, 1); const s = $('#stage'); s.style.setProperty('--d', G.danger.toFixed(3)); s.classList.toggle('woke', G.danger > 0.5); }
function loadLine() {
  const [, t, , note] = G.steps[G.si]; G.text = [...t]; G.pos = 0; G.missed = false; glide(); dimKeys(); if (note) { say(note, 6000); $('.say').classList.add('note'); }
  let n = 0; G.cl = clusters(t).map((c) => { const s = n; n += [...c].length; return [s, n]; });
  $('#line').innerHTML = clusters(t).map((c) => (c === ' ' ? '<span class="sp"></span>' : `<span>${esc(c)}</span>`)).join('');
  G.els = $$('#line span'); paint();
}
/* pasted text can hold letters this board lacks: step over them */
const glide = () => { while (G.pos < G.text.length && !KEYS[save.lang][G.text[G.pos]]) G.pos++; };
function paint() {
  G.want = G.text[G.pos];
  G.cl.forEach(([a, b], i) => { G.els[i].classList.toggle('done', G.pos >= b); G.els[i].classList.toggle('cur', G.pos >= a && G.pos < b); });
  hint(G.want);
  const before = G.steps.slice(0, G.si).reduce((n, s) => n + s[1].length, 0);
  $('#stage').style.setProperty('--p', ((before + G.pos) / G.total).toFixed(4));
}
function storyKey(code, ch, alt) {
  clock(); G.nagged = false;
  const want = G.want;
  if (ch === want || alt === want) {
    if (!G.missed) { tally(want, true); realTally('ok'); G.streak++; }
    G.missed = false; G.typed++; realTally('typed'); G.pos++; glide(); snd.ok(); flash('peck', 90); nudge(G.text[G.pos - 1] === ' '); setDanger(G.danger - 0.012);
    if (G.streak && G.streak % 30 === 0) { say(pick(SAY.streak)); flash('cheer', 420); }
    if (G.pos >= G.text.length) { if (nextLine()) return; } else paint();
  } else {
    if (!G.missed) { tally(want, false); realTally('no'); G.missed = true; const i = G.cl.findIndex(([a, b]) => G.pos >= a && G.pos < b); G.els[i].classList.add('oops'); }
    G.streak = 0; setDanger(G.danger + 0.11); badKey(code, ch);
    const f = KEYS[save.lang][want].finger; $$(`.fg[data-f="${f}"]`).forEach((x) => { x.classList.add('dz'); setTimeout(() => x.classList.remove('dz'), 380); });
    if (Math.random() < 0.55 || G.no === 1) say(pick(G.quips || SAY.miss).replace('{f}', FINGER_NAMES[f]));
  }
  stats();
}
/* true when the run is over */
function nextLine(skipped) {
  G.si++; if (!skipped) { snd.cluck(); flash('cheer', 420); }
  if (G.si >= G.steps.length) { (G.duel ? duelEnd : G.unit ? unitEnd : paintEnd)(); return true; }
  if (G.breaks?.[G.si] && !skipped) { restCard(); return false; }
  if (!skipped && G.streak % 30) say(G.steps[G.si][0] !== G.steps[G.si - 1][0] ? `${G.steps[G.si][0]}แล้วนะ ตั้งใจ` : pick(SAY.line), 1800);
  loadLine(); return false;
}
function reviewRows() {
  const used = {};
  const line = (band) => { const left = REVIEW[band].filter((x) => !used[x]); const x = pick(left.length ? left : REVIEW[band]); used[x] = 1; return x; };
  return Object.entries(G.fing).filter(([, [a, b]]) => a + b >= 3).map(([f, [a, b]]) => [+f, Math.round((a / (a + b)) * 100)]).sort((a, b) => a[1] - b[1]).slice(0, 5)
    .map(([f, v]) => `<tr><td style="white-space:nowrap"><i class="dot" style="--c:var(--f${f})"></i>${FINGER_NAMES[f]}</td><td>${v}%</td><td>${line(v >= 96 ? 'top' : v >= 85 ? 'mid' : 'low')}</td></tr>`).join('');
}
/* danger, progress, rival for the picture on a result card */
const endLook = (e, g) => [[0, 0.45, 1][g], g === 2 && e.scene === 'lice' ? 0 : e.scene === 'race' ? (g === 2 ? 0.55 : 0.96) : 0.9, g === 2 ? 0.96 : 0.7];
function paintEnd() {
  G.over = true; clearInterval(G.timer); hint(null); $('#line').textContent = ''; $('.say')?.remove(); stats(); fade();
  $('#stage').style.setProperty('--p', 1);
  const story0 = G.i >= 0, a = acc(), w = wpm(), L = save.lang, special = G.sp, s2 = G.s2 >= 0, mo = G.mo >= 0, told = story0 || special || s2 || mo; if (w && !special && !mo && !G.warm && !G.cut) save.wpm[L] = w; // symbols are slower, so they do not set the rival's pace
  let g = a >= 95 ? 0 : a >= 85 ? 1 : 2;
  if (G.race) g = G.lost ? 2 : a >= 90 ? 0 : 1;
  if (s2 && g === 0 && w < G.goal) g = 1;
  if (G.warm) save.warm[L] = 1;
  if (G.daily) g = G.lost || a < 90 ? 2 : 0; // two endings only
  const G0k = G.knew, { i, e } = G, story = i >= 0, old = story && save.done[L][i];
  if (story) delete save.part[L][i];
  if (story && G.lines && !G.cut) save.seen[L][i] = [...(save.seen[L][i] || []).filter((x) => !G.lines.includes(x)), ...G.lines];
  if (s2 && !G.cut) { const o = save.s2[L][G.s2]; if (!o || g < o.g || (g === o.g && a > o.acc)) save.s2[L][G.s2] = { g, acc: a, wpm: w }; }
  if (mo && !G.cut) { const o = save.more[L][G.mo]; if (!o || g < o.g || (g === o.g && a > o.acc)) save.more[L][G.mo] = { g, acc: a, wpm: w }; }
  if (story && !G.cut && (!old || g < old.g || (g === old.g && a > old.acc))) save.done[L][i] = { g, acc: a, wpm: w };
  if (special && !G.cut) { const got = save[special.id], o = got[special.k]; if (!o || g < o.g || (g === o.g && a > o.acc)) got[special.k] = { g, acc: a, wpm: w }; } else if (!special) logRun(G);
  const eggSay = G.daily ? finishDaily(G, g, a, w) : '';
  store();
  const day = G.daily, [h, t] = day ? [e.end[g][0], eggSay] : told ? e.end[g] : G.ends ? G.ends[g] : [['นิ้วสอบผ่าน', 'นิ้วสอบซ่อม', 'นิ้วขอลาออก'][g], 'เจ๊ตื่นมาทันแจกประกาศนียบัตรพอดี ปุ่มที่ยังพลาดบ่อยจะอยู่ในห้องอบรมจนกว่าจะแม่น'];
  const tip = G.race ? (G.lost ? 'รอบหน้าเฮียจะวิ่งตามความเร็วล่าสุดของคุณ' : '') : g === 0 || G.ends ? '' : s2 && a >= 95 ? `แม่นแล้ว แต่ตอนจบที่ดีที่สุดต้องเร็ว ${G.goal} คำต่อนาทีด้วย` : day ? 'ข่าวดีต้องแม่น 90% พิมพ์ช้าลงได้ นักข่าวรอไหว' : `ตอนจบ${g === 1 ? 'ดีที่สุดต้องแม่น 95%' : 'ที่ดีขึ้นต้องแม่น 85%'} พิมพ์ช้าลงได้ เจ๊ไม่รีบ`;
  const news = learntAll().filter((c) => !G0k.includes(c)).slice(0, 12);
  const G0 = G, dare = realScore(G), rows = reviewRows(), left = Object.keys(save.done[L]).length < 9;
  const mine = specialIds()[0], S = special && SPECIALS[special.id]; // after the last episode: the special for this course
  /* what Enter does next: [label, action] */
  const s2Next = !save.s2[L][nextS2()] ? ['ขึ้นซีซัน 2', () => openS2(nextS2())] : !save[mine][0] ? [`ตอนพิเศษ ${SPECIALS[mine].name}`, () => openSpecial(mine, 0)] : null;
  const next = special ? (special.k < S.chapters.length - 1 ? ['ตอนต่อไป', () => openSpecial(special.id, special.k + 1)] : null)
    : s2 ? (G.s2 < SEASON2.length - 1 ? ((k) => ['ตอนต่อไป', () => openS2(k)])(G.s2 + 1) : null)
    : story ? (i < 8 ? (save.aid && nextUnit(i + 1) && !save.done[L][i + 1] ? ['ปุ่มใหม่ของตอนต่อไป', () => openUnit(nextUnit(i + 1))] : ['ตอนต่อไป', () => openEpisode(i + 1)]) : nextMore() >= 0 ? ((k) => [`ไปตอนที่ ${k + 1 + FIRST}`, () => openMore(k)])(nextMore()) : s2Next)
    : mo ? (G.mo < MORE.length - 1 ? ((k) => ['ตอนต่อไป', () => openMore(k)])(G.mo + 1) : s2Next)
      : left && !courseLang ? onward() : null; // after a drill, carry on with the course
  const replay = () => (G0.again ? G0.again() : s2 ? openS2(G0.s2) : mo ? openMore(G0.mo) : special ? openSpecial(special.id, special.k) : day ? openDaily() : story ? openEpisode(i) : weak().length ? openWeak() : renderHome());
  if (G.cut) return cutEnd(next, replay);
  setTimeout(() => {
    if (G !== G0) return;
    overlay(`<div class="thumb stage still ${g === 2 ? 'bad wreck woke' : ''}" style="${stageStyle(e, ...endLook(e, g))}">${sceneSVG(e.scene)}</div><div class="in"><h2>${h}</h2><p>${t}</p>
      <div class="nums"><div><b>${a}%</b>ถูกตั้งแต่ครั้งแรก</div><div><b>${w}</b>คำต่อนาที</div><div><b>${G.no}</b>ปุ่มที่พลาด</div></div>
      ${news.length ? `<p class="warn yes">จำได้แล้ว ${news.map((c) => `<b class="kc">${esc(show(c))}</b>`).join(' ')} ${save.board === 'auto' ? 'เจ๊เลยเอาตัวอักษรออกจากแป้นให้' : ''}</p>` : ''}${tip ? `<p class="warn">${tip}</p>` : ''}<h3 style="margin-top:12px">ใบประเมินพนักงานนิ้ว</h3><table class="rev">${rows}</table>
      <div class="acts">${next ? `<button class="btn" id="nx" data-main="end">${next[0]} <kbd>Enter</kbd></button>` : '<button class="btn" id="hm" data-main="end">กลับหน้าแรก <kbd>Enter</kbd></button>'}<button class="btn alt" id="again" data-key="KeyR">เล่นอีกรอบ <kbd>R</kbd></button>${weak().length && (told || day) ? '<button class="btn alt" id="wk" data-key="KeyT">อบรมนิ้วที่พลาด <kbd>T</kbd></button>' : ''}${told || day ? '<button class="btn alt" id="pic" data-key="KeyS">เซฟรูปไปอวด <kbd>S</kbd></button>' : ''}${dare ? '<button class="btn alt" id="ch" data-key="KeyC">ท้าเพื่อน <kbd>C</kbd></button>' : ''}</div></div>`);
    if ($('#ch')) $('#ch').onclick = (ev) => challengePanel(dare, ev.currentTarget);
    if ($('#nx')) $('#nx').onclick = next[1]; if ($('#hm')) $('#hm').onclick = renderHome;
    $('#again').onclick = replay; if ($('#wk')) $('#wk').onclick = openWeak;
    if ($('#pic')) $('#pic').onclick = (ev) => shareCard({ label: special ? `${S.name} ตอนที่ ${special.k + 1}` : day ? `ข่าวเจ๊ ${dayName(day.day)}${day.full ? '' : ' ฉบับมือใหม่'}` : s2 ? `ซีซัน 2 ตอนที่ ${G0.s2 + 1}` : mo ? `ตอนที่ ${G0.mo + 1 + FIRST} ${e.title}` : `ตอนที่ ${i + 1} ${e.title}`, name: s2 ? `s2-${G0.s2 + 1}` : mo ? G0.mo + 1 + FIRST : special ? `${special.id}-${special.k + 1}` : day ? 'daily' : i + 1, e, g, acc: a, wpm: w, miss: G0.no }, ev.currentTarget);
  }, 750);
}

/* ---------- egg drop ---------- */
function openEggs() {
  const L = save.lang, r = reach(), e = { wall: '#83d8f0' };
  const pool = [...new Set(EPISODES.slice(0, r + 1).flatMap((x, k) => [...x[L].words, POOL[k][L].w, ...(L === 'en' ? [] : x[L].lines)]).join(' ').split(' '))].filter((w) => w.length > 1 && w.length < 11);
  shell('ไข่หล่น', e, null); $('#stage').classList.add('yard');
  overlay(`<div class="in"><h2>ไข่หล่น</h2><p>พิมพ์คำบนไข่ให้จบก่อนถึงพื้น ไข่จะฟักเป็นลูกเจี๊ยบ ถึงพื้นเมื่อไรเป็นไข่ดาว ครบสามฟองปิดครัว</p><p class="sub" style="margin:0">พิมพ์ตัวแรกเพื่อเล็งไข่ กด Esc เพื่อเปลี่ยนฟอง</p><div class="acts"><button class="btn" data-main>รับไข่ <kbd>Enter</kbd></button></div></div>`);
  $('[data-main]').onclick = () => {
    closeOverlay(); G = fresh({ mode: 'egg', pool, eggs: [], score: 0, lost: 0, spawn: 0, t: 0, aim: null });
    let prev = performance.now();
    const loop = (now) => { if (!G || G.over) return; const dt = Math.min(0.05, (now - prev) / 1000); prev = now; eggTick(dt); if (G && !G.over) G.raf = requestAnimationFrame(loop); };
    G.raf = requestAnimationFrame(loop); stats();
  };
}
function eggTick(dt) {
  const s = $('#stage'), H = s.clientHeight; G.t += dt; G.spawn -= dt;
  const level = G.score / 8;
  if ((G.spawn <= 0 && G.eggs.length < 6) || !G.eggs.length) {
    const taken = new Set(G.eggs.map((x) => x.w[0])), opts = G.pool.filter((w) => !taken.has(w[0]));
    if (opts.length) {
      const w = pick(opts), el = document.createElement('div'); el.className = 'egg'; el.textContent = w; s.append(el);
      const W = Math.max(0, s.clientWidth - el.offsetWidth - 16); let x = 8;
      for (let k = 0; k < 12; k++) { x = 8 + Math.random() * W; if (G.eggs.every((q) => q.y > 90 || Math.abs(q.x - x) > 130)) break; }
      G.eggs.push({ w, chars: [...w], n: 0, el, x, y: -70, v: (H / (13 - Math.min(8, level * 0.9))) * (0.9 + Math.random() * 0.25) * (w.length > 6 ? 0.75 : 1) });
      G.spawn = Math.max(1.3, 4 - level * 0.4);
    }
  }
  for (const q of [...G.eggs]) {
    q.y += q.v * dt; q.el.style.transform = `translate(${q.x}px,${q.y}px) rotate(${Math.sin(G.t * 2 + q.x) * 5}deg)`;
    if (q.y > H - 78) {
      G.eggs.splice(G.eggs.indexOf(q), 1); q.el.remove(); if (G.aim === q) G.aim = null; G.lost++; snd.splat();
      const p = document.createElement('div'); p.className = 'splat'; p.style.left = q.x + 'px'; s.append(p); say(['ไข่ดาวหนึ่ง ใครสั่ง', 'ไข่ดาวสอง ขอข้าวด้วย', 'ปิดครัว'][G.lost - 1] || '');
      if (G.lost >= 3) return eggEnd();
    }
  }
  eggView();
}
function eggView() {
  const q = G.aim || [...G.eggs].sort((a, b) => b.y - a.y)[0]; const want = q ? q.chars[q.n] : null, id = q ? q.w + q.n + !!G.aim : '';
  if (id === G.view) return; G.view = id; G.want = want;
  G.eggs.forEach((x) => x.el.classList.toggle('aim', x === G.aim));
  $('#line').innerHTML = q ? clusterMark(q) : ''; hint(want);
  $('#sAcc').textContent = `ลูกเจี๊ยบ ${G.score}`; $('#sSpd').textContent = `ไข่ดาว ${G.lost}/3`;
}
function clusterMark(q) { let n = 0; return clusters(q.w).map((c) => { const a = n; n += [...c].length; return `<span class="${q.n >= n ? 'done' : q.n >= a ? 'cur' : ''}">${esc(c)}</span>`; }).join(''); }
function eggKey(code, ch, alt) {
  const hit = (q) => q.chars[q.n] === ch || q.chars[q.n] === alt;
  if (!G.aim) G.aim = [...G.eggs].sort((a, b) => b.y - a.y).find(hit) || null;
  const q = G.aim; if (!q) { snd.bad(); return; }
  if (hit(q)) {
    if (!q.miss) tally(q.chars[q.n], true); q.miss = false; q.n++; snd.ok();
    if (q.n >= q.chars.length) {
      G.eggs.splice(G.eggs.indexOf(q), 1); q.el.remove(); G.aim = null; G.score++; snd.cluck();
      const c = document.createElement('div'); c.className = 'chick'; c.innerHTML = chickSVG(); setTimeout(() => wake()); c.style.left = clamp(q.x, 4, $('#stage').clientWidth - 48) + 'px'; c.style.animationDelay = -Math.random() + 's'; $('#stage').append(c);
      const all = $$('.chick'); if (all.length > 24) all[0].remove();
      if (G.score % 10 === 0) say(`${G.score} ตัวแล้ว ใครจะเลี้ยงล่ะเนี่ย`);
    }
  } else { if (!q.miss) tally(q.chars[q.n], false); q.miss = true; badKey(code, ch); }
  eggView();
}
function eggEnd() {
  G.over = true; hint(null); const L = save.lang, best = G.score > save.egg[L]; if (best) save.egg[L] = G.score; store();
  overlay(`<div class="in"><h2>${best ? 'สถิติใหม่ ' : ''}${G.score ? `ลูกเจี๊ยบ ${G.score} ตัว` : 'ไม่มีลูกเจี๊ยบ มีแต่ไข่ดาว'}</h2><p>${G.score ? 'ทุกตัวคิดว่าคุณเป็นแม่ และทุกตัวหิว' : 'ร้านตามสั่งของเจ๊ขอบคุณสำหรับวัตถุดิบ'}</p><div class="nums"><div><b>${acc()}%</b>ถูกตั้งแต่ครั้งแรก</div><div><b>${save.egg[L]}</b>สถิติสูงสุด</div></div><div class="acts"><button class="btn" id="again" data-main="end">รับไข่อีกรอบ <kbd>Enter</kbd></button><button class="btn alt" id="hm">กลับหน้าแรก</button></div></div>`);
  $('#again').onclick = openEggs; $('#hm').onclick = renderHome;
}

/* ---------- overlay + input ---------- */
let shownAt = 0;
function overlay(html) { closeOverlay(); const d = document.createElement('div'); d.className = 'over'; d.innerHTML = `<div class="card" role="dialog" aria-modal="true">${html}</div>`; play.style.position = 'relative'; play.append(d); wake(d); shownAt = performance.now(); }
function closeOverlay() { $('.over')?.remove(); document.activeElement?.blur(); }
function press(code, shift, alt) {
  const ch = charFrom(code, shift); if (!G || G.over || $('.over') || ch === null) return;
  const k = $(`.k[data-code="${code}"]`); if (k) { k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), 90); }
  ({ egg: eggKey, goose: gooseKey, argue: argueKey, dance: danceKey, chat: chatKey })[G.mode]?.(code, ch, alt) ?? (G?.mode === 'story' && storyKey(code, ch, alt));
}
const held = new Set(), CHORD = { KeyF: '#kf', KeyJ: '#kj', KeyD: '#kd', KeyK: '#kk' }; // two keys together on the home page
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest?.('input,textarea')) { if (e.key === 'Escape') e.target.blur(); return; } // typing a name for a challenge
  if (!home.hidden) {
    const id = CHORD[e.code]; if (!id) return;
    held.add(e.code); $(id)?.classList.add('on');
    if (held.has('KeyF') && held.has('KeyJ')) { held.clear(); beginNext(); } else if (held.has('KeyD') && held.has('KeyK')) { held.clear(); openDaily(); }
    return;
  }
  if (e.key === 'Escape') { if (G?.mode === 'egg' && !G.over && G.aim) { G.aim.n = 0; G.aim = null; eggView(); } else renderHome(); return; }
  const o = $('.over');
  if (o) { // start cards take Enter or Space, result cards Enter only, plus the letter shown on each button
    const main = e.code === 'Space' || /Enter$/.test(e.code), b = main ? $('[data-main]', o) : $(`[data-key="${e.code}"]`, o);
    if (!b || (main && o.contains(document.activeElement))) return; // a focused button handles its own press
    e.preventDefault();
    if (e.code === 'Space' && b.dataset.main === 'end') return; // easy to hit by accident after the last word
    if (!e.repeat && performance.now() - shownAt > 600) b.click(); // swallow keys still being typed when the card appears
    return;
  }
  if (document.activeElement?.closest?.('.top') && (e.code === 'Space' || e.code === 'Enter')) return;
  if (G?.mode === 'chat' && !G.over && (e.code === 'Backspace' || /Enter$/.test(e.code))) { e.preventDefault(); if (e.code === 'Backspace') chatDel(); else if (!e.repeat) chatSend(); return; }
  if (charFrom(e.code, e.shiftKey) !== null) { e.preventDefault(); if (!e.repeat) { play.classList.remove('tap'); press(e.code, e.shiftKey, e.key); } }
});
addEventListener('keyup', (e) => { if (held.delete(e.code)) $(CHORD[e.code])?.classList.remove('on'); });
addEventListener('blur', () => { held.clear(); $$('kbd.on').forEach((k) => k.classList.remove('on')); });
/* letters are measured for the cast, so wait for the display font (or give up after 3 s) */
Promise.race([document.fonts.load('700 100px Mitr', 'กขab').catch(() => {}), new Promise((r) => setTimeout(r, 3000))]).then(() => { start(); addEventListener('hashchange', start); });
function start() {
  const d = readDuel(location.hash); if (d === null && !play.hidden) return; // some other hash while playing
  renderHome(); if (d) openDuel(d); else if (d === false) home.insertAdjacentHTML('afterbegin', '<p class="warn" style="border-radius:0">ลิงก์ท้านี้อ่านไม่ออก น่าจะคัดลอกมาไม่ครบ ขอเพื่อนส่งใหม่อีกที</p>');
}
