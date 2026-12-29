/* Result card: one 1080x1080 PNG, built as an SVG so it reuses the real scene.
   An SVG used as an image cannot see the page's fonts or styles, so both are
   inlined. Nothing is uploaded: the picture is made in the browser. */
const SITE = 'thiraphat-ps-dev.github.io/pim-pid';
let kit; // { css, fonts }, fetched once
const dataURL = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
async function loadKit() {
  const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); return r; };
  const [css, face] = await Promise.all([get('style.css').then((r) => r.text()), get('https://fonts.googleapis.com/css2?family=Mitr:wght@500;700&display=swap').then((r) => r.text())]);
  const want = face.split('/*').filter((b) => /^ (thai|latin) \*\//.test(b)).map((b) => '/*' + b); // two scripts, two weights
  const fonts = await Promise.all(want.map(async (b) => { const u = b.match(/url\(([^)]+)\)/)[1]; return b.replace(u, await dataURL(await (await get(u)).blob())); }));
  return { css, fonts: fonts.join('\n') };
}
function fitLines(t, max, big) {
  const width = (s) => { pen.font = '700 100px Mitr, Thonburi, sans-serif'; return pen.measureText(s).width / 100; };
  const one = max / width(t); if (one >= 84) return { size: Math.min(big, one), lines: [t] };
  const at = [...t.matchAll(/ /g)].map((m) => [t.slice(0, m.index), t.slice(m.index + 1)]).sort((a, b) => Math.max(...a.map(width)) - Math.max(...b.map(width)))[0];
  if (at && max / Math.max(...at.map(width)) >= 54) return { size: Math.min(92, max / Math.max(...at.map(width))), lines: at }; // break at a space before cutting between Thai words
  const parts = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(t)].map((x) => x.segment) : t.split(/(?= )/);
  let best = [t], wide = Infinity;
  for (let k = 1; k < parts.length; k++) { const l = [parts.slice(0, k).join('').trim(), parts.slice(k).join('').trim()], w = Math.max(...l.map(width)); if (w < wide) { wide = w; best = l; } }
  return { size: Math.min(92, max / wide), lines: best }; // two lines must clear the picture
}
function cardSVG({ label, e, g, acc, wpm, miss }, { css, fonts }) {
  const { size, lines } = fitLines(e.end[g][0], 940, 124), top = 176 + size * 0.82;
  const text = (t, x, y, s, fill, w = 700, a = 'start') => `<text x="${x}" y="${y}" font-family="Mitr" font-weight="${w}" font-size="${s}" fill="${fill}" text-anchor="${a}">${esc(String(t))}</text>`;
  const scene = sceneSVG(e.scene, ((q) => ({ d: q[0], p: q[1], r: q[2] ?? 0.5, bad: g === 2, woke: g === 2 }))(endLook(e, g))).replace('class="set set-', 'x="0" y="412" width="1080" height="360" overflow="visible" class="set-').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  const stat = (n, label, x) => text(n, x, 890, 84, PAPER) + text(label, x, 934, 30, '#b9ae98', 500);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><style><![CDATA[${fonts}\n${css}]]></style>
    <rect width="1080" height="1080" fill="${e.wall}"/><rect y="702" width="1080" height="378" fill="${INK}"/>
    <g class="stage still ${g === 2 ? 'bad wreck woke' : ''}" style="${stageStyle(e, ...endLook(e, g))}"><g class="set">${scene}</g></g>
    ${text(label, 70, 112, 38, INK, 500)}${lines.map((l, k) => text(l, 66, top + k * size * 1.2, size, INK)).join('')}
    ${stat(acc + '%', 'แม่น', 70)}${stat(wpm, 'คำต่อนาที', 400)}${stat(miss, 'ปุ่มที่พลาด', 730)}
    ${text('พิมพ์ผิดชีวิตเปลี่ยน', 70, 1024, 40, YOLK)}${text(SITE, 1010, 1024, 28, PAPER, 500, 'end')}</svg>`;
}
async function cardBlob(r) {
  kit = kit || await loadKit();
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cardSVG(r, kit)); await img.decode();
  const c = document.createElement('canvas'); c.width = c.height = 1080; const x = c.getContext('2d');
  x.drawImage(img, 0, 0); await new Promise((ok) => setTimeout(ok, 120)); x.drawImage(img, 0, 0); // Safari paints embedded fonts on the second draw
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('no image'))), 'image/png'));
}
async function shareCard(r, btn) {
  if (btn.disabled) return; const label = btn.innerHTML; btn.disabled = true; btn.textContent = 'กำลังวาดรูป';
  let said = 'เซฟรูปแล้ว';
  try {
    const blob = await cardBlob(r), name = `pim-pid-${r.name}.png`, file = new File([blob], name, { type: 'image/png' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
      said = 'ส่งแล้ว'; await navigator.share({ files: [file], text: `${r.e.end[r.g][0]} แม่น ${r.acc}% https://${SITE}/` });
    } else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  } catch (err) { said = err.name === 'AbortError' ? '' : 'วาดรูปไม่สำเร็จ ลองอีกที'; }
  btn.textContent = said; setTimeout(() => { btn.innerHTML = label; btn.disabled = false; }, said ? 1800 : 0);
}
