/* Dance battle: finish typing the word, then hit Space when the ball reaches the
   gate on the fourth beat. The closer the hit, the better: PERFECT, GREAT, COOL,
   BAD, MISS. Time comes from the audio clock, so what you hear is what is judged.
   Words get longer or shorter to suit the player's own speed.
   The three songs are original and played live by the little band below. */
const SONGS = [
  /* lead, bass: one character per 16th note, scale degrees 0-9 (. = rest); chords: semitones above the root, one a bar */
  { id: 'molam', name: 'ลำเพลินเล้าแตก', by: 'หมอลำ', bpm: 100, bars: 32, root: 57, scale: [0, 3, 5, 7, 10], chords: [0, 0, 5, 0, 0, 0, 7, 0], voice: 'pluck', wall: '#ff8f3f',
    kick: 'x..x..x.x..x..x.', snare: '....x.......x..x', hat: 'x.xxx.xxx.xxx.xx', bass: '0..0..2.0..0..3.', stab: '..x...x...x...x.',
    lead: ['5.53..5.3.21..2.', '3.35..3.2.10....', '5.57..5.3.5.3.2.', '3.2.1.2.0.0.....', '7.75..7.5.35..5.', '5.35..3.2.35....', '3.3.2.2.1.1.2.3.', '2.10..1.0.0.....'] },
  { id: 'disco', name: 'ดิสโก้ไข่ดาว', by: 'ดิสโก้', bpm: 118, bars: 36, root: 55, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 8, 3, 10, 0, 8, 5, 7], voice: 'brass', wall: '#a77bff',
    kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...xx', bass: '0.7.0.7.0.7.0.7.', stab: '...x..x....x..x.',
    lead: ['4.4...4.5.4.2...', '2.2...2.4.2.0...', '4.4...4.7.6.4...', '6.5.4.2.4.......', '7.7...6.7.6.4...', '4.4...2.4.2.0...', '3.4.5.3.5.7.5.3.', '4.6.8.6.4.......'] },
  { id: 'chacha', name: 'สามช่าทวงหนี้', by: 'สามช่า', bpm: 132, bars: 40, root: 60, scale: [0, 2, 4, 7, 9], chords: [0, 9, 5, 7, 0, 9, 5, 7], voice: 'organ', wall: '#2fc4b2',
    kick: 'x...x...x.x.x...', snare: '....x..x....x.x.', hat: 'x.x.x.x.x.x.x.x.', bass: '0...4...0.2.4...', stab: 'x..x..x...x.x...',
    lead: ['5.5.6.5.3.3.2...', '3.3.5.3.2.2.0...', '2.3.5...6.5.3...', '5.3.2.3.2.......', '7.7.8.7.5.5.3...', '5.5.6.5.3.3.2...', '2.2.3.3.5.5.6.6.', '7...5...7.......'] },
];
/* room: beats from a new word to its last gate; fill: share of that time the typing should take */
const DLEVEL = { easy: { name: 'สบาย', room: 7.4, fill: 0.5, win: 1.45, goose: 0.62 }, fun: { name: 'สนุก', room: 7.4, fill: 0.78, win: 1.15, goose: 0.85 }, pro: { name: 'เซียน', room: 3.4, fill: 0.85, win: 0.9, goose: 1.05 } };
const JUDGE = [['PERFECT', 0.05, 1.5], ['GREAT', 0.09, 1.2], ['COOL', 0.14, 1], ['BAD', 0.21, 0.5], ['MISS', 9, 0]]; // name, seconds either side, points
const JSAY = [['เป๊ะจนห่านหยุดมอง', 'หงอนสะบัดตรงจังหวะเป๊ะ', 'ฟลอร์นี้ของเจ๊'], ['สวย เกือบเป๊ะแล้ว'], ['พอได้ ขายังไม่พัน'], ['เหยียบเท้าตัวเอง'], ['ก้าวพลาด ทำเป็นท่าใหม่ไปก่อน']];
const DANCE = { b: 0, move: 0, fall: -9, goose: 0, on: false };

/* ---------- moves ---------- */
const PI = Math.PI, beatSin = (k = 1, o = 0) => Math.sin((DANCE.b * k + o) * PI);
const STEPS = [
  () => [{ wing: 30, beak: 0.3 }, { st: -Math.cos(DANCE.b * 2 * PI) * 0.07, wing: beatSin(2) * 26, comb: beatSin(2, -0.2) * 12, tilt: beatSin() * 5 }], // bounce
  () => [{ wing: 70, reach: 1.7, beak: 0.5 }, { lean: beatSin() * 0.2, dx: beatSin() * 26, wing: beatSin(2) * 34, st: Math.abs(beatSin()) * 0.06, comb: beatSin(1, -0.3) * 22 }], // big sway
  () => [{ wing: 85, reach: 1.8, beak: 0.8, eye: 1.1 }, { air: Math.abs(beatSin()) * 62, st: Math.abs(beatSin()) * 0.12 - 0.08, tilt: beatSin(0.5) * 10, wing: beatSin(4) * 24 }], // jumps
  () => [{ lid: 0.35, lean: -0.1, wing: 20 }, { ph: (((-DANCE.b / 2) % 1) + 1) % 1, stride: 36, lift: 12, dx: beatSin(0.25) * 70, comb: 8 }], // moonwalk
  () => [{ wing: 60, reach: 1.5 }, { wave: DANCE.b * PI * 1.5 + 0.01, tilt: beatSin() * 8, bulge: beatSin(2) * 0.04, comb: beatSin(2) * 14 }], // jelly
  () => [{ beak: 0.6, wing: -15 }, { droop: Math.abs(beatSin()) * 0.26, tilt: Math.abs(beatSin()) * 9, comb: Math.abs(beatSin()) * 26, ph: (DANCE.b / 2) % 1, stride: 14, lift: 34 }], // head bang
  () => [{ tilt: -16, wing: 95, reach: 2, lx: 0.9, beak: 0.7, st: 1.12 }, { ph: (DANCE.b % 1), stride: 8, lift: 46, wing: beatSin(2) * 16 }], // disco point
];
addMoods({
  dancer: () => (DANCE.b - DANCE.fall < 1.6 ? [{ tilt: 26, st: 0.8, beak: 1.1, pup: 0.5, wing: 95, droop: 0.12 }, { ph: DANCE.b % 1, stride: 20 }] : STEPS[DANCE.move % STEPS.length]()),
  rivaldance: () => { const [t, o] = STEPS[DANCE.goose % STEPS.length](); return [{ ...t, ax: 40, ay: -34 }, { ...o, ay: beatSin(2) * 22, hat: Math.abs(beatSin()) * 14 }]; },
  chorus: (s) => [{ wing: 40, beak: 0.3 }, { air: Math.abs(beatSin(1, 0)) * 20, tilt: beatSin(1, Math.round(s.seed)) * 9, wing: beatSin(2) * 30 }],
  dj: () => [{ lean: 0.08, beak: 0.2, ax: 52, ay: -8 }, { tilt: beatSin() * 6, droop: Math.abs(beatSin()) * 0.08, ay: beatSin(2) * 16 }],
});
const TILE = [RED, YOLK, PAPER, '#2f7fd6', '#6fd0a0'];
SCENES.dance = () => `${skyline([[tr('เ', 'D'), -190, 210], [tr('ต', 'A'), -60, 200], [tr('้', ''), 0, 0], [tr('น', 'N'), 780, 200], [tr('!', 'C'), 1000, 200]].filter((x) => x[0] && x[2]))}
  <g class="beams"><path d="M480 20L-40 330H190Z" fill="${YOLK}" opacity=".34"/><path d="M480 20L770 330H1000Z" fill="${PAPER}" opacity=".34"/></g>
  <path d="M480-40V26" stroke="${INK}" stroke-width="6"/><circle cx="480" cy="62" r="36" fill="${PAPER}"/><g class="glint">${[[-20, -14], [2, -16], [22, -12], [-26, 6], [-4, 4], [18, 6], [-14, 22], [8, 22]].map(([x, y], i) => rect(472 + x, 56 + y, 15, 13, [INK, YOLK, '#cfc7b2'][i % 3], 2)).join('')}</g>
  ${[[332, 0], [560, 1]].map(([x]) => `${rect(x, 146, 68, 114, INK, 6)}<g class="woof"><circle cx="${x + 34}" cy="176" r="17" fill="${RED}"/><circle cx="${x + 34}" cy="224" r="25" fill="${RED}"/></g><circle cx="${x + 34}" cy="224" r="9" fill="${INK}"/>`).join('')}
  ${actor(C.granny(), { x: 440, y: 226, h: 106, fill: PAPER, hat: 'bun', specs: true, leg: 0, mood: 'dj', hold: 'finger' })}${rect(400, 206, 160, 54, INK, 5)}<circle cx="440" cy="206" r="17" fill="${YOLK}"/><circle cx="520" cy="206" r="17" fill="${YOLK}"/>${words(tr('ดีเจยาย', 'DJ NAN'), 480, 246, 23, PAPER)}
  <g class="tiles">${Array.from({ length: 22 }, (_, i) => `<path class="tl${i % 2}" d="M${480 + (i - 11) * 88} 262h84l${(i - 10.5) * 9} 62h-88Z" fill="${TILE[i % 5]}"/>`).join('')}</g>
  ${actor(C.chick(), { x: 26, y: 280, h: 62, fill: YOLK, leg: 0.3, legs: ORANGE, beak: RED, mood: 'chorus' })}${actor(C.chick(), { x: 880, y: 280, h: 62, fill: YOLK, leg: 0.3, legs: ORANGE, beak: RED, mood: 'chorus' })}
  <g class="gspin">${actor(C.goose(), { x: 130, y: 300, h: 160, fill: PAPER, legs: RED, hat: 'bowler', brow: 'mad', mood: 'rivaldance', hold: 'bill', leg: 0.28 })}</g>
  <g class="hspin">${hen({ x: 680, y: 302, h: 168, leg: 0.3, mood: 'dancer' })}</g>`;

/* ---------- band ---------- */
function band(song) {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  if (ac.state === 'suspended') ac.resume();
  const out = ac.createGain(), press = ac.createDynamicsCompressor(); out.gain.value = save.sound ? 0.55 : 0; out.connect(press).connect(ac.destination);
  const len = ac.sampleRate * 0.4, noise = ac.createBuffer(1, len, ac.sampleRate), nd = noise.getChannelData(0); for (let i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;
  const hz = (m) => 440 * 2 ** ((m - 69) / 12), spb = 60 / song.bpm, t0 = ac.currentTime + 0.25; let next = 0;
  const env = (t, v, d, to = out) => { const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d); g.connect(to); return g; };
  const osc = (type, f, t, d, to, bend) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend[0], t + bend[1]); o.connect(to); o.start(t); o.stop(t + d + 0.03); return o; };
  const low = (f, q, to) => { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const hiss = (t, d, v, type, f) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = noise; b.type = type; b.frequency.value = f; s.connect(b).connect(env(t, v, d)); s.start(t); s.stop(t + d + 0.02); };
  const kick = (t) => osc('sine', 150, t, 0.26, env(t, 0.72, 0.24), [46, 0.12]), snare = (t) => { hiss(t, 0.16, 0.42, 'highpass', 1500); osc('triangle', 210, t, 0.1, env(t, 0.3, 0.1), [140, 0.08]); };
  const bass = (t, m) => osc('sawtooth', hz(m), t, 0.22, low(620, 5, env(t, 0.5, 0.24)));
  const stab = (t, ms) => ms.forEach((m) => osc(song.voice === 'organ' ? 'square' : 'sawtooth', hz(m), t, 0.15, low(1700, 1, env(t, 0.13, 0.17))));
  const lead = (t, m) => {
    if (song.voice === 'pluck') { osc('sawtooth', hz(m), t, 0.3, low(2600, 4, env(t, 0.62, 0.34)), [hz(m) * 0.995, 0.2]); osc('square', hz(m + 12), t, 0.06, env(t, 0.1, 0.07)); }
    else if (song.voice === 'brass') { const l = low(900, 2, env(t, 0.42, 0.32)); l.frequency.linearRampToValueAtTime(3200, t + 0.06); osc('sawtooth', hz(m), t, 0.28, l); osc('sawtooth', hz(m) * 1.007, t, 0.28, l); }
    else { const e = env(t, 0.34, 0.26); osc('square', hz(m), t, 0.22, low(2200, 1, e)); osc('sine', hz(m + 12), t, 0.22, e); }
  };
  const deg = (n) => song.root + song.scale[n % song.scale.length] + 12 * Math.floor(n / song.scale.length);
  function play(n, t) {
    const bar = Math.floor(n / 16), k = n % 16, c = song.chords[bar % 8], part = Math.floor(bar / 4), rest = part % 4 === 2, last = bar === song.bars - 1; // every third block drops to drums and bass
    if (last && k > 0) return; if (last) { kick(t); hiss(t, 1.2, 0.3, 'highpass', 5000); stab(t, [0, 7, 12, 16].map((x) => song.root - 12 + x)); return; }
    if (song.kick[k] === 'x') kick(t); if (bar && song.snare[k] === 'x') snare(t); if (song.hat[k] === 'x') hiss(t, 0.045, k % 4 === 2 ? 0.2 : 0.11, 'highpass', 7500);
    if (bar % 4 === 3 && k > 11) snare(t); if (bar && k === 0 && bar % 4 === 0) hiss(t, 0.9, 0.2, 'highpass', 5500);
    if (k === 12) { osc('sine', 1976, t, 0.16, env(t, 0.13, 0.18)); osc('sine', 2960, t, 0.1, env(t, 0.05, 0.12)); } // the bell on the beat you hit
    else if (!bar && k % 4 === 0) osc('sine', 988, t, 0.1, env(t, 0.13, 0.12));
    if (!bar) return;
    const b = song.bass[k]; if (b !== '.') { const v = +b, top = song.id === 'disco' ? (v ? 12 : 0) : [0, 0, 7, 10, 7][v]; bass(t, song.root - 24 + c + top); }
    const minor = song.id === 'molam' ? true : song.id === 'disco' ? [0, 5].includes(c) : c === 9; if (!rest && song.stab[k] === 'x') stab(t, [0, minor ? 3 : 4, 7].map((x) => song.root + (c > 6 ? c - 12 : c) + x));
    const m = song.lead[(bar + (part % 2 ? 4 : 0)) % 8][k]; if (!rest && m !== '.') lead(t, deg(+m) + 12);
  }
  return { spb, beat: () => (ac.currentTime - t0 - Math.min(0.25, ac.outputLatency || 0)) / spb, tick() { out.gain.value = save.sound ? 0.55 : 0; while (t0 + (next * spb) / 4 < ac.currentTime + 0.3 && next < song.bars * 16) { const t = t0 + (next * spb) / 4; if (t > ac.currentTime - 0.05) play(next, Math.max(t, ac.currentTime)); next++; } }, stop() { const n = ac.currentTime; out.gain.cancelScheduledValues(n); out.gain.setTargetAtTime(0, n, 0.03); setTimeout(() => out.disconnect(), 400); ac.resume(); } };
}

/* ---------- play ---------- */
const bestDance = (id) => save.dance[save.lang][id] || 0;
const danceHTML = () => { const n = SONGS.filter((s) => bestDance(s.id)).length; return `<section class="special floor"><div class="thumb stage" style="--wall:#a77bff;--d:0;--p:.5;--r:0">${sceneSVG('dance')}</div><div class="in"><h2>ฟลอร์เจ๊จิก</h2><p>พิมพ์คำให้ครบ แล้วเคาะ Space ให้ตรงจังหวะ ยิ่งตรงยิ่งได้ PERFECT เต้นให้ชนะห่าน ใช้เฉพาะปุ่มที่เรียนแล้ว</p>
  <div class="chs">${SONGS.map((s, i) => `<button data-song="${i}"><b>${s.name}</b><span class="${bestDance(s.id) ? '' : 'sy th'}">${bestDance(s.id) ? `สถิติ ${bestDance(s.id).toLocaleString('th-TH')}` : `${s.by} ${s.bpm} BPM`}</span></button>`).join('')}</div></div></section>`; };
function openDance(n = 0) {
  const e = { wall: SONGS[n].wall, title: 'ฟลอร์เจ๊จิก' }; Object.assign(DANCE, { b: 0, move: 0, fall: -9, goose: 0 });
  shell(`ฟลอร์เจ๊จิก ${SONGS[n].name}`, e, 'dance'); $('#aid').hidden = true;
  let lv = DLEVEL[save.dlv] ? save.dlv : 'easy';
  overlay(`<div class="in"><h2>เลือกเพลง</h2><div class="pick" id="ds">${SONGS.map((s, i) => `<button data-key="Digit${i + 1}" data-n="${i}"><kbd>${i + 1}</kbd><b>${s.name}</b><span>${s.by} ${s.bpm} BPM${bestDance(s.id) ? ` สถิติ ${bestDance(s.id).toLocaleString('th-TH')}` : ''}</span></button>`).join('')}</div>
    <div class="pick lv" id="dl">${Object.entries(DLEVEL).map(([id, x], i) => `<button data-key="Digit${i + 4}" data-l="${id}"><kbd>${i + 4}</kbd><b>${x.name}</b></button>`).join('')}</div>
    <ol class="how"><li>พิมพ์คำให้ครบก่อน</li><li>รอลูกบอลวิ่งเข้าช่องแดง จะมีเสียงกระดิ่งดังพอดี</li><li>เคาะ <kbd>Space</kbd> ให้ตรง ตรงมากได้ PERFECT</li></ol>
    <div class="acts"><button class="btn" data-main>เปิดเพลง <kbd>Enter</kbd></button></div></div>`);
  const mark = () => { $$('#ds button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.n === n)); $$('#dl button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === lv)); $('#stage').style.setProperty('--wall', SONGS[n].wall); $('.top .name').textContent = `ฟลอร์เจ๊จิก ${SONGS[n].name}`; };
  $$('#ds button').forEach((b) => (b.onclick = () => { n = +b.dataset.n; b.blur(); mark(); })); $$('#dl button').forEach((b) => (b.onclick = () => { lv = save.dlv = b.dataset.l; store(); b.blur(); mark(); })); mark();
  $('[data-main]').onclick = () => { closeOverlay(); startDance(n, lv); };
}
function startDance(n, lv) {
  const song = SONGS[n], music = band(song); if (!music) { say('เบราว์เซอร์นี้เปิดเพลงไม่ได้'); return; }
  const pool = wordsUpTo(Math.max(0, reach())).filter((w) => !/^[^\p{L}]+$/u.test(w));
  G = fresh({ mode: 'dance', n, lv, song, music, pool, score: 0, goose: 0, combo: 0, top: 0, hits: [0, 0, 0, 0, 0], used: [], cps: clamp(save.wpm[save.lang] || 14, 9, 100) / 12, word: null, nextW: null, end: song.bars * 4, quiet: () => { music.stop(); DANCE.on = false; } });
  const s = $('#stage'); s.style.setProperty('--spb', music.spb + 's'); s.classList.add('dancing'); DANCE.on = true;
  s.insertAdjacentHTML('beforeend', '<div class="dui"><div class="tug"><b id="dg">0</b><i><u></u></i><b id="dh">0</b></div><div class="judge" aria-live="off"></div><div class="track"><i style="left:0"></i><i style="left:25%"></i><i style="left:50%"></i><em></em><s></s></div></div>');
  G.timer = setInterval(() => music.tick(), 50); music.tick(); $('#line').innerHTML = '<span class="wait3">ฟังจังหวะก่อน</span>'; danceStat();
  const me = G, loop = () => { if (G !== me || G.over) return; danceTick(); G.raf = requestAnimationFrame(loop); }; loop();
}
const lastGate = (from, room) => { let m = 3 + 4 * Math.ceil((from - 3) / 4); while (m < from + room) m += 4; return m; };
function pickWord() {
  const { room, fill } = DLEVEL[G.lv], want = clamp(G.cps * (room + 0.5) * G.music.spb * fill, 2, 12), bag = G.pool.filter((w) => !G.used.includes(w));
  const w = shuffle(bag.length ? bag : G.pool).sort((a, b) => Math.max(0, Math.abs([...a].length - want) - 1) - Math.max(0, Math.abs([...b].length - want) - 1))[0];
  G.used = [...G.used, w].slice(-Math.min(14, Math.floor(G.pool.length / 2))); return w;
}
function newWord() {
  const b = G.music.beat(); G.word = G.nextW || pickWord(); G.nextW = pickWord(); G.text = [...G.word]; G.pos = 0; G.missed = false; G.slip = 0; G.from = b; G.ready = 0; G.gate = lastGate(b, DLEVEL[G.lv].room);
  if (G.gate > G.end - 3) { G.word = null; G.want = null; G.fin = true; hint(null); $('#line').innerHTML = '<span class="wait3">ท่าจบ!</span>'; DANCE.move = 6; return; }
  let n = 0; G.cl = clusters(G.word).map((c) => { const s = n; n += [...c].length; return [s, n]; });
  $('#line').innerHTML = `<span class="steps">${clusters(G.word).map((c) => `<span style="--c:var(--f${KEYS[save.lang][[...c][0]].finger})">${esc(c)}</span>`).join('')}<span class="hitme">Space</span></span><span class="later">${esc(G.nextW)}</span>`;
  G.els = $$('#line .steps>span'); danceLine();
}
function danceLine() {
  const full = G.pos >= G.text.length; G.want = full ? ' ' : G.text[G.pos];
  G.cl.forEach(([a, b], i) => { G.els[i].classList.toggle('done', G.pos >= b); G.els[i].classList.toggle('cur', G.pos >= a && G.pos < b); }); $('#line .hitme').classList.toggle('ready', full);
  hint(G.want); if (full) $('#hint').innerHTML = 'ครบแล้ว รอลูกบอลเข้าช่องแดง แล้วเคาะ <b style="background:var(--go)">Space</b>';
}
function danceStat() {
  $('#sAcc').textContent = `คอมโบ ${G.combo}`; $('#sSpd').textContent = `${G.song.bpm} BPM`; $('#dg').textContent = Math.round(G.goose).toLocaleString('th-TH'); $('#dh').textContent = Math.round(G.score).toLocaleString('th-TH');
  $('.tug u').style.width = `${clamp(((G.goose + 200) / (G.goose + G.score + 400)) * 100, 6, 94)}%`;
}
function danceTick() {
  const b = G.music.beat(), s = $('#stage'); DANCE.b = Math.max(0, b); DANCE.goose = Math.floor(DANCE.b / 8 + 1);
  $('.track s').style.left = `${((((b / 4) % 1) + 1) % 1) * 100}%`; s.style.setProperty('--p', clamp(b / G.end, 0, 1).toFixed(4)); $('.track').classList.toggle('on', Math.abs(((b % 4) + 4) % 4 - 3) < 0.35);
  if (!G.word && !G.fin && b >= 3.6) newWord();
  else if (G.word && (b - G.gate) * G.music.spb > JUDGE[3][1] * DLEVEL[G.lv].win) judge(4, G.pos < G.text.length ? 'late' : 'slept');
  if (b >= G.end) danceEnd();
}
/* lag: how far this player tends to be from the beat (slow speakers, slow screens); taken off slowly, never more than 80 ms */
function hitBeat() {
  const b = G.music.beat(), gate = 3 + 4 * Math.round((b - 3) / 4), off = (b - gate) * G.music.spb, err = off - (G.lag || 0), j = JUDGE.findIndex((x) => Math.abs(err) <= x[1] * DLEVEL[G.lv].win);
  if (j < 4) G.lag = clamp((G.lag || 0) + err * 0.08, -0.08, 0.08); G.err = err; judge(j, j === 4 ? (err < 0 ? 'early' : 'slow') : '');
}
function judge(j, why) {
  const n = G.text.length, room = (G.ready || G.gate) - G.from; G.hits[j]++; G.combo = j === 0 ? G.combo + 1 : j < 3 ? G.combo : 0; G.top = Math.max(G.top, G.combo);
  const pts = Math.round((n * 20 * JUDGE[j][2] * (G.slip ? 0.8 : 1) * (1 + Math.min(10, Math.max(0, G.combo - 1)) * 0.1)) / 5) * 5; G.score += pts;
  G.goose += Math.round((n * 20 * DLEVEL[G.lv].goose * (0.75 + Math.random() * 0.7)) / 5) * 5;
  if (why === 'late') G.cps *= 0.86; else if (G.ready && room < DLEVEL[G.lv].room * 0.6) G.cps *= 1.06; // words follow the player's pace
  const jd = $('.judge'); jd.className = 'judge'; void jd.offsetWidth; jd.className = `judge on j${j}`; jd.innerHTML = `<b>${JUDGE[j][0]}${j === 0 && G.combo > 1 ? ` x${G.combo}` : ''}</b><span>${pts ? `+${pts}` : { late: 'พิมพ์ไม่ทัน', slept: 'ลืมเคาะ Space', early: 'เคาะเร็วไป', slow: 'เคาะช้าไป' }[why]}</span>`;
  if (j < 3) { let m = DANCE.move; while (m === DANCE.move) m = 1 + Math.floor(Math.random() * (STEPS.length - 1)); DANCE.move = m; flash('cheer', 300); G.streak += 3; if (j === 0) { flash('boom', 500); const h = $('.hspin'); h.classList.remove('go'); void h.getBoundingClientRect(); if (G.combo % 2 === 0) h.classList.add('go'); } }
  else { DANCE.move = 0; DANCE.fall = j === 4 ? DANCE.b : -9; G.streak = 0; if (j === 4) flash('bad', 420); }
  setDanger(G.danger + [-0.15, -0.1, -0.05, 0.08, 0.2][j]); if (j === 0 ? G.combo % 3 === 0 : Math.random() < 0.3) say(pick(JSAY[j]), 1500);
  danceStat(); newWord();
}
function danceKey(code, ch, alt) {
  if (!G.word) return true;
  if (G.pos >= G.text.length) { if (code === 'Space') hitBeat(); return true; }
  const want = G.want;
  if (ch === want || alt === want) { if (!G.missed) tally(want, true); G.missed = false; G.pos++; G.typed++; tapTick(); nudge(false); if (G.pos >= G.text.length) G.ready = G.music.beat(); danceLine(); }
  else { if (!G.missed) tally(want, false); G.missed = true; G.slip++; badKey(code, ch); G.els[G.cl.findIndex(([a, b]) => G.pos >= a && G.pos < b)].classList.add('oops'); }
  return true;
}
const tapTick = () => tone(1500, 0.03, 'square', 0.025, 900); // a small tap that stays out of the song's way
const DEND = [['เจ๊ครองฟลอร์', 'ห่านถอดหมวกให้ แล้วยกหนี้ให้หนึ่งงวด บอกว่าค่าเรียนเต้น'], ['ห่านชนะไปนิดเดียว', 'เขาซ้อมหน้ากระจกทุกคืนระหว่างรอเจ๊จ่ายหนี้'], ['ฟลอร์เป็นของห่าน', 'เจ๊บอกว่าพื้นลื่น ดีเจยายบอกว่าพื้นปกติดี']];
function danceEnd() {
  const me = G, L = save.lang, { song, score, goose, hits, n } = G, g = score >= goose ? 0 : score >= goose * 0.8 ? 1 : 2, best = score > bestDance(song.id); G.over = true; clearInterval(G.timer); G.quiet(); hint(null); $('#line').textContent = ''; $('.say')?.remove(); if (best) save.dance[L][song.id] = score; store(); snd.cluck();
  const nx = (n + 1) % SONGS.length;
  setTimeout(() => { if (G !== me) return; overlay(`<div class="in"><h2>${DEND[g][0]}</h2><p>${DEND[g][1]}</p><div class="nums"><div><b>${score.toLocaleString('th-TH')}</b>${best ? 'สถิติใหม่ของเจ๊' : `เจ๊ (สถิติ ${bestDance(song.id).toLocaleString('th-TH')})`}</div><div><b>${goose.toLocaleString('th-TH')}</b>ห่าน</div><div><b>${me.top}</b>PERFECT ติดกัน</div></div>
    <div class="tallyj">${JUDGE.map((x, i) => `<span class="j${i}"><b>${hits[i]}</b>${x[0]}</span>`).join('')}</div>
    <div class="acts"><button class="btn" id="nx" data-main="end">เพลงต่อไป <kbd>Enter</kbd></button><button class="btn alt" id="again" data-key="KeyR">เต้นเพลงเดิม <kbd>R</kbd></button><button class="btn alt" id="hm">กลับหน้าแรก</button></div></div>`);
    $('#nx').onclick = () => openDance(nx); $('#again').onclick = () => { openDance(n); closeOverlay(); startDance(n, me.lv); }; $('#hm').onclick = renderHome; }, 700);
}
/* a hidden tab stops the clock and the song together */
document.addEventListener('visibilitychange', () => { if (G?.mode !== 'dance' || G.over || !ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
if (typeof module !== 'undefined') module.exports = { SONGS };
