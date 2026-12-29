// Fails when a lesson line needs a key that its episode has not taught yet.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const m = { exports: {} };
new Function('module', readFileSync(new URL('./content.js', import.meta.url), 'utf8'))(m);
const { ROWS, CHARS, FINGER, EPISODES, POOL } = m.exports;
let bad = 0;
ROWS.forEach((r, i) => {
  if (FINGER[i].length !== r.length) { bad++; console.log('finger row', i); }
  for (const l of ['th', 'en']) for (const s of ['base', 'shift'])
    if ([...CHARS[l][s][i]].length !== r.length) { bad++; console.log(l, s, i, [...CHARS[l][s][i]].length, r.length); }
});
for (const l of ['th', 'en']) {
  const ok = new Set([' ']);
  EPISODES.forEach((e, n) => {
    const fresh = new Set();
    ROWS.forEach((r, i) => r.forEach((c, j) => {
      if (e.keys.split(' ').includes(c)) fresh.add([...CHARS[l].base[i]][j]);
      if (e.keys === 'SHIFT') { ok.add([...CHARS[l].shift[i]][j]); ok.add([...CHARS[l].base[i]][j]); }
    }));
    fresh.forEach((c) => ok.add(c));
    const all = [...e[l].drill, ...e[l].words, ...e[l].lines, ...POOL[n][l].w.split(' '), ...POOL[n][l].l];
    for (const t of all) { const x = [...t].filter((c) => !ok.has(c)); if (x.length) { bad++; console.log(l, n + 1, t, '->', x.join(' ')); } }
    const unused = [...fresh].filter((c) => !all.join('').includes(c));
    if (unused.length) console.log('note:', l, n + 1, 'never practised:', unused.join(' '));
  });
}
const d = { exports: {} };
new Function('module', readFileSync(new URL('./daily.js', import.meta.url), 'utf8'))(d);
d.exports.DAILY.forEach((x, n) => {
  if (x.length !== 7 || x[3].length !== 3 || x[4].length !== 3 || !EPISODES.some((e) => e.scene === x[0])) { bad++; console.log('daily shape', n); }
  [['th', x[3]], ['en', x[4]]].forEach(([l, t]) => { const all = new Set([' ', ...EPISODES.flatMap((e) => [...e[l].drill, ...e[l].words, ...e[l].lines]).join('')]); const y = [...t.join('')].filter((c) => !all.has(c)); if (y.length) { bad++; console.log('daily', n, l, y.join(' ')); } });
  if (d.exports.DAILY[(n + 1) % d.exports.DAILY.length][0] === x[0]) console.log('note: same scene two days running', n);
});
const sp = { exports: {} };
new Function('module', readFileSync(new URL('./specials.js', import.meta.url), 'utf8'))(sp);
const { SPECIALS } = sp.exports;
for (const [id, S] of Object.entries(SPECIALS)) {
  const board = [...CHARS[S.lang].base.join('') + CHARS[S.lang].shift.join('')], typed = new Set(EPISODES.flatMap((e) => [...e[S.lang].drill, ...e[S.lang].words, ...e[S.lang].lines]).join(''));
  S.chapters.forEach((x, n) => {
    const t = [...x.drill, ...x.words, ...x.lines].join('');
    [...t].forEach((k) => { typed.add(k); if (k !== ' ' && !board.includes(k)) { bad++; console.log(id, n + 1, 'not on the board:', k); } });
    x.keys.split(' ').filter((k) => !t.includes(k)).forEach((k) => { bad++; console.log(id, n + 1, 'listed but never typed:', k); });
  });
  const missing = board.filter((k) => !/[a-z0-9]/i.test(k) && !typed.has(k));
  if (missing.length) console.log('note:', S.lang, 'still never taught:', missing.join(' '));
}
/* season 2, warm-ups and granny may use the whole board */
const load = (f, names, pre = '') => new Function(pre + readFileSync(new URL(f, import.meta.url), 'utf8').split(/\/\* -{10} (?:scenes|parts) -{10}/)[0].replace(/^const isNew[\s\S]*/m, '') + `; return { ${names} }`)();
const { MORE } = load('./more.js', 'MORE'), { SEASON2 } = load('./season2.js', 'SEASON2'), { WARMUP } = load('./start.js', 'WARMUP'), { NAG } = new Function(readFileSync(new URL('./games.js', import.meta.url), 'utf8').split('function startLoop')[0] + '; return { NAG }')();
for (const l of ['th', 'en']) {
  const board = new Set([' ', ...CHARS[l].base.join(''), ...CHARS[l].shift.join('')]), test = (t, w, ok = board) => { const x = [...t].filter((k) => !ok.has(k)); if (x.length) { bad++; console.log(w, l, t, '->', x.join(' ')); } };
  SEASON2.forEach((e, n) => { [...e[l].words, ...e[l].lines].forEach((t) => test(t, 'season 2.' + (n + 1))); if (e.end.length !== 3) { bad++; console.log('season 2 endings', n); } });
  MORE.forEach((e, n) => {
    const t = e[l]; [...t.drill, ...t.words, ...t.lines].forEach((x) => test(x, 'episode ' + (n + 10))); if (e.end.length !== 3 || !e.skill[l]) { bad++; console.log('episode shape', n + 10); }
    if (e.hands) [t.drill, t.words].forEach((rows) => rows.forEach((x, side) => { const odd = [...x].filter((c) => { for (const s of ['base', 'shift']) for (let r = 0; r < 4; r++) { const i = [...CHARS[l][s][r]].indexOf(c); if (i >= 0) return (FINGER[r][i] < 4 ? 0 : 1) !== side; } return false; }); if (odd.length) { bad++; console.log('wrong hand', l, x, '->', odd.join(' ')); } }));
  });
  NAG[l].forEach((x) => test(x[1], 'granny'));
  const home = [...CHARS[l].base[2]], order = [3, 6, 2, 7, 1, 8, 0, 9]; WARMUP[l].forEach(([t], k) => test(t, 'warm-up ' + (k + 1), new Set([' ', ...order.slice(0, Math.min(8, (k + 1) * 2)).map((j) => home[j])])));
}
/* challenge links name lines by hash, so two lines may not share one */
const lineHash = new Function(readFileSync(new URL('./duel.js', import.meta.url), 'utf8').match(/const lineHash = .*/)[0] + '; return lineHash')();
for (const l of ['th', 'en']) {
  const seen = {};
  [...EPISODES.flatMap((e, i) => [...e[l].lines, ...POOL[i][l].l]), ...[...SEASON2, ...MORE].flatMap((e) => e[l].lines), ...d.exports.DAILY.flatMap((x) => x[l === 'th' ? 3 : 4]), ...Object.values(SPECIALS).filter((S) => S.lang === l).flatMap((S) => S.chapters.flatMap((x) => x.lines))].forEach((t) => { const h = lineHash(t); if (seen[h] && seen[h] !== t) { bad++; console.log('hash clash', t, '/', seen[h]); } seen[h] = t; });
}
/* chat: every message and every hidden slip must be typable, short of a rewrite, and different from the rest */
const h = { exports: {} };
new Function('module', readFileSync(new URL('./chat.js', import.meta.url), 'utf8'))(h);
const far = (a, b) => { a = [...a]; b = [...b]; let p = b.map((_, i) => i + 1); p.unshift(0); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; };
for (const [id, c] of Object.entries(h.exports.CHATS)) for (const l of ['th', 'en']) {
  const keys = new Set([' ', ...CHARS[l].base.join(''), ...CHARS[l].shift.join('')]); if (c[l].length !== 6) { bad++; console.log(id, l, 'needs 6'); }
  c[l].forEach(([, goal, , slips], i) => { const seen = new Set([goal]); for (const t of [goal, ...slips.map((s) => s[0])]) { const x = [...t].filter((k) => !keys.has(k)); if (x.length || t !== t.toLowerCase()) { bad++; console.log(id, l, i, t, 'untypable', x); } }
    for (const s of slips) { if (seen.has(s[0]) || s.length !== 3) { bad++; console.log(id, l, i, s[0], 'same or incomplete'); } seen.add(s[0]); const d = far(goal, s[0]); if (d > 5) console.log('note: far slip', id, l, i, d, s[0]); } });
}
/* key lessons: every character on the board has a unit, once, in an order that matches the episodes */
const K = new Function(readFileSync(new URL('./keys.js', import.meta.url), 'utf8').split('/* ---------- material')[0].replace('L = save.lang', 'L') + '; return { units, NOT_YET }');
globalThis.ROWS = ROWS; globalThis.CHARS = CHARS; globalThis.EPISODES = EPISODES; const { units } = K();
for (const l of ['th', 'en']) { const got = units(l).flatMap((u) => u.chars), board = [...new Set([...CHARS[l].base.join(''), ...CHARS[l].shift.join('')])]; if (new Set(got).size !== got.length || new Set(units(l).map((u) => u.id)).size !== units(l).length) { bad++; console.log(l, 'a key is taught twice', got.filter((c, i) => got.indexOf(c) !== i).join(' ')); } const x = got.filter((c) => !board.includes(c)); if (x.length) { bad++; console.log(l, 'not on the board', x.join(' ')); } console.log(l, units(l).length, 'units, no unit for:', board.filter((c) => !got.includes(c)).join(' ')); }
/* songs: every pattern is one bar of 16th notes */
const { SONGS } = new Function(readFileSync(new URL('./dance.js', import.meta.url), 'utf8').split('/* room:')[0] + '; return { SONGS }')();
for (const s of SONGS) { if (s.lead.length !== 8 || s.chords.length !== 8 || s.bars % 4) { bad++; console.log(s.id, 'shape'); } [s.kick, s.snare, s.hat, s.bass, s.stab, ...s.lead].forEach((x, i) => { if (x.length !== 16) { bad++; console.log(s.id, 'pattern', i, x.length); } }); }
console.log(bad ? bad + ' problems' : 'content ok');
process.exit(bad ? 1 : 0);
