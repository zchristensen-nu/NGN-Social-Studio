// "2026 at Northeastern" on social: the recap brand's cover slides. Ink, grays, red, the NGN arrow and the noise maths
// are the newsletter header's (dark, title left, arrows streaming to the top right), on the studio's 1080x1350 frame.
// Arrows always point northeast, sit on one 54px grid (20 x 25 cells, so none is cut by an edge) and stay off the type.
const R26 = (() => {
  const W = 1080, H = 1350, M = 80, C = 54;
  const INK = '#1b1b1b', RED = '#d41b2c', GREYS = ['#2e2e2e', '#3d3d3d', '#565656', '#7a7a7a'];
  const HEAD = '"kepler-std-condensed-display", "kepler-std-condensed-subhead", Georgia, serif';
  const TITLE = '"kepler-std-condensed-subhead", Georgia, serif';
  const TEXT = 'Lato, "Helvetica Neue", Arial, sans-serif';   // paragraphs: the site's body face
  const WORDMARK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1284 75.66"><polygon fill="#d41b2c" points="1212.05 2.59 1212.05 16.97 1259.1 16.97 1217.15 58.92 1227.32 69.09 1269.62 26.79 1269.62 74.55 1284 74.55 1284 2.59 1212.05 2.59"/><path fill="#fff" d="M0,74.55V2.65H12.97L52.73,51.99V2.65h14.29V74.55h-13.18L14.29,25.73v48.82H0Z M74.54,49.13c0-14.98,11.6-26.47,27.16-26.47s27.16,11.49,27.16,26.47-11.54,26.47-27.16,26.47-27.16-11.44-27.16-26.47Zm27.16,14.19c7.99,0,13.66-6.04,13.66-14.19s-5.67-14.14-13.66-14.14-13.66,6.04-13.66,14.14,5.72,14.19,13.66,14.19Z M135.09,23.72h13.13l.26,6.94c2.59-5.29,7.52-7.99,13.24-7.99,3.02,0,5.56,.79,6.62,1.16l-1.06,12.12c-1.38-.48-3.6-1.16-6.3-1.16-5.98,0-12.28,3.23-12.28,13.71v26.05h-13.61V23.72Z M166.21,35v-11.28h8.63V7.41h13.18V23.72h15.25v11.28h-14.93v20.91c0,5.29,2.96,7.62,7.52,7.62,2.54,0,5.77-.58,8.63-1.75l1.27,11.28c-3.12,1.54-8.15,2.54-12.28,2.54-11.17,0-18.69-5.77-18.69-17.74v-22.87h-8.58Z M209.55,74.55V0h13.61V29.12c2.65-3.23,7.94-6.46,15.25-6.46,11.65,0,19.96,7.73,19.96,19.96v31.93h-13.61v-28.43c0-7.04-4.5-10.85-10.38-10.85s-11.22,3.81-11.22,10.85v28.43h-13.61Z M263.97,49.08c.05-15.51,11.07-26.42,26.16-26.42,13.98,0,24.62,9.37,24.62,24.78,0,1.85-.16,3.76-.48,5.77h-36.74c1.01,5.98,7.1,10.17,13.55,10.17,5.03,0,9.37-2.33,12.65-7.15l9.64,7.2c-4.77,7.94-13.66,12.23-22.61,12.23-16.31,0-26.79-11.75-26.79-26.58Zm38.12-4.98c-.69-5.67-5.35-10.01-11.81-10.01s-11.81,4.24-12.55,10.01h24.35Z M317.69,59.99c0-9.58,8.79-16.25,22.29-16.25,3.49,0,7.41,.58,10.69,1.75v-1.16c0-5.61-4.55-9.69-11.01-9.69-5.88,0-10.11,2.86-13.45,6.41l-7.78-7.78c3.44-4.45,10.96-10.59,21.65-10.59,14.88,0,24.14,7.89,24.14,20.6v31.29h-12.92v-5.67c-2.75,4.13-7.99,6.72-14.4,6.72-11.54,0-19.22-6.19-19.22-15.62Zm12.87-.74c0,3.81,3.28,6.25,8.47,6.25,6.51,0,11.65-4.34,11.65-10.75-2.49-1.11-5.72-1.96-9.74-1.96-6.19,0-10.38,2.59-10.38,6.46Z M378.72,56.44c3.07,4.77,8.26,7.84,13.4,7.84,4.08,0,7.25-1.59,7.25-4.45,0-2.7-2.7-3.65-8.89-5.03-11.12-2.49-18.95-6.04-18.95-16.47,0-9.53,8.79-15.67,19.85-15.67,10.32,0,16.73,5.08,20.38,10.59l-8.68,7.15c-2.22-3.55-5.98-6.3-11.38-6.3-4.39,0-7.41,1.54-7.41,4.08,0,2.75,3.23,3.65,9.53,5.19,11.33,2.75,18.53,6.41,18.53,16.47s-9.21,15.78-20.07,15.78c-10.01,0-18.05-4.61-22.66-11.81l9.11-7.36Z M412.49,35v-11.28h8.63V7.41h13.18V23.72h15.25v11.28h-14.93v20.91c0,5.29,2.96,7.62,7.52,7.62,2.54,0,5.77-.58,8.63-1.75l1.27,11.28c-3.12,1.54-8.15,2.54-12.28,2.54-11.17,0-18.69-5.77-18.69-17.74v-22.87h-8.58Z M450.91,49.08c.05-15.51,11.07-26.42,26.16-26.42,13.98,0,24.62,9.37,24.62,24.78,0,1.85-.16,3.76-.48,5.77h-36.74c1.01,5.98,7.1,10.17,13.55,10.17,5.03,0,9.37-2.33,12.65-7.15l9.64,7.2c-4.77,7.94-13.66,12.23-22.61,12.23-16.31,0-26.79-11.75-26.79-26.58Zm38.12-4.98c-.69-5.67-5.35-10.01-11.81-10.01s-11.81,4.24-12.55,10.01h24.35Z M508.02,23.72h13.13l.26,6.94c2.59-5.29,7.52-7.99,13.24-7.99,3.02,0,5.56,.79,6.62,1.16l-1.06,12.12c-1.38-.48-3.6-1.16-6.3-1.16-5.98,0-12.28,3.23-12.28,13.71v26.05h-13.61V23.72Z M545.12,74.55V23.72h12.92l.26,5.88c2.65-3.55,8.1-6.94,15.67-6.94,11.75,0,20.07,7.73,20.07,19.96v31.93h-13.55v-28.43c0-7.04-4.55-10.85-10.54-10.85s-11.28,3.81-11.28,10.85v28.43h-13.55Z M620.91,38.6c0-21.02,15.88-37.01,36.9-37.01,12.44,0,23.93,5.93,31.5,16.89l-11.28,8.05c-5.61-8.47-12.92-11.7-20.22-11.7-13.08,0-22.24,9.85-22.24,23.77s9.53,23.77,22.61,23.77c11.97,0,18.69-7.04,20.33-14.67h-21.76v-12.34h36.21c.21,1.85,.26,3.97,.26,5.77,0,18.48-13.02,34.47-35.05,34.47s-37.27-15.99-37.27-37.01Z M712.81,74.55h-13.55V0h13.55V74.55Z M719.04,49.13c0-14.98,11.6-26.47,27.16-26.47s27.16,11.49,27.16,26.47-11.54,26.47-27.16,26.47-27.16-11.44-27.16-26.47Zm27.16,14.19c7.99,0,13.66-6.04,13.66-14.19s-5.67-14.14-13.66-14.14-13.66,6.04-13.66,14.14,5.72,14.19,13.66,14.19Z M779.6,74.55V0h13.34V29.86c3.34-4.24,8.58-7.2,16.73-7.2,14.4,0,24.62,10.96,24.62,26.42s-10.22,26.53-24.62,26.53c-7.47,0-13.24-2.59-16.52-6.46l-.27,5.4h-13.29Zm27.32-11.12c8.05,0,13.77-6.35,13.77-14.4s-5.67-14.19-13.77-14.19-13.82,6.09-13.82,14.19,5.77,14.4,13.82,14.4Z M837.24,59.99c0-9.58,8.79-16.25,22.29-16.25,3.49,0,7.41,.58,10.69,1.75v-1.16c0-5.61-4.55-9.69-11.01-9.69-5.88,0-10.11,2.86-13.45,6.41l-7.78-7.78c3.44-4.45,10.96-10.59,21.65-10.59,14.88,0,24.14,7.89,24.14,20.6v31.29h-12.92v-5.67c-2.75,4.13-7.99,6.72-14.4,6.72-11.54,0-19.22-6.19-19.22-15.62Zm12.87-.74c0,3.81,3.28,6.25,8.47,6.25,6.51,0,11.65-4.34,11.65-10.75-2.49-1.11-5.72-1.96-9.74-1.96-6.19,0-10.38,2.59-10.38,6.46Z M906.64,74.55h-13.55V0h13.55V74.55Z M938.9,74.55V2.65h12.97l39.76,49.34V2.65h14.29V74.55h-13.18l-39.55-48.82v48.82h-14.29Z M1013.49,49.08c.05-15.51,11.07-26.42,26.16-26.42,13.98,0,24.62,9.37,24.62,24.78,0,1.85-.16,3.76-.48,5.77h-36.74c1.01,5.98,7.1,10.17,13.55,10.17,5.03,0,9.37-2.33,12.65-7.15l9.64,7.2c-4.77,7.94-13.66,12.23-22.61,12.23-16.31,0-26.79-11.75-26.79-26.58Zm38.12-4.98c-.69-5.67-5.35-10.01-11.81-10.01s-11.81,4.24-12.55,10.01h24.35Z M1064.62,23.72h14.03l10.01,37.01,10.91-36.21h12.07l10.85,36.21,10.06-37.01h14.03l-14.98,50.83h-16.89l-9.11-30.81-9.11,30.81h-16.89l-14.98-50.83Z M1155.35,56.44c3.07,4.77,8.26,7.84,13.4,7.84,4.08,0,7.25-1.59,7.25-4.45,0-2.7-2.7-3.65-8.89-5.03-11.12-2.49-18.95-6.04-18.95-16.47,0-9.53,8.79-15.67,19.85-15.67,10.32,0,16.73,5.08,20.38,10.59l-8.68,7.15c-2.22-3.55-5.98-6.3-11.38-6.3-4.39,0-7.41,1.54-7.41,4.08,0,2.75,3.23,3.65,9.53,5.19,11.33,2.75,18.53,6.41,18.53,16.47s-9.21,15.78-20.07,15.78c-10.01,0-18.05-4.61-22.66-11.81l9.11-7.36Z"/></svg>';

  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = t => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t;
  function hash(x, y, s) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s | 0, 144665); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
  function h3(x, y, z, s) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(s | 0, 144665); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
  function n3(x, y, z, s) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
    const a = lerp(lerp(h3(xi, yi, zi, s), h3(xi + 1, yi, zi, s), xf), lerp(h3(xi, yi + 1, zi, s), h3(xi + 1, yi + 1, zi, s), xf), yf);
    const b = lerp(lerp(h3(xi, yi, zi + 1, s), h3(xi + 1, yi, zi + 1, s), xf), lerp(h3(xi, yi + 1, zi + 1, s), h3(xi + 1, yi + 1, zi + 1, s), xf), yf);
    return lerp(a, b, zf);
  }
  const fbm = (x, y, z, s, r) => n3(x, y, z, s) * (1 - r) + n3(x * 2.1, y * 2.1, z, s + 7) * r * .67 + n3(x * 4.3, y * 4.3, z, s + 13) * r * .33;
  // -1..1, stretched along the northeast diagonal like the header's
  const noise = (i, j, seed, grain = 2.4) => (fbm((i + j) * .7071 / grain, (i - j) * .7071 / grain, 1.6, seed, .35) - .5) * 2;

  const ARROW = '0 0 0 14.37 47.02 14.37 5.1 56.3 15.26 66.46 57.54 24.18 57.54 71.91 71.91 71.91 71.91 0'.split(' ').map(Number)
    .reduce((a, v, i, r) => i % 2 ? a : [...a, [v / 71.91 - .5, r[i + 1] / 71.91 - .5]], []);
  function arrowPath(g, px, py, s) { ARROW.forEach((p, n) => g[n ? 'lineTo' : 'moveTo'](px + p[0] * s, py + p[1] * s)); g.closePath(); }
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const TONES = GREYS.map(rgb), POS = [.25, .54, .79, 1];
  function gray(d) { d = clamp(d); if (d <= POS[0]) return TONES[0]; let a = 0; while (a < 2 && d > POS[a + 1]) a++; const u = clamp((d - POS[a]) / (POS[a + 1] - POS[a])); return TONES[a].map((v, c) => v + (TONES[a + 1][c] - v) * u); }
  // 0 inside any rect to keep clear, rising to 1 a cell and a half away
  function clear(px, py, rects) {
    let k = 1;
    for (const q of rects) k = Math.min(k, sm(clamp((Math.max(q.x - px, 0, px - q.x - q.w, q.y - py, 0, py - q.y - q.h) - C * .3) / (C * 1.5))));
    return k;
  }
  // The gray field. bias(px, py) says where the pattern lives (above 0 = arrows); paint(d, red) returns a fill.
  // Returns the arrows as [px, py, size, depth 0..1, red?]: size and depth both follow the noise, so clusters swell and thin.
  // gain: how much noise it takes to reach full size (lower = bolder cores).
  // flow: the review site's pattern instead. Small arrows of one size on every cell of a broad, soft-edged shape,
  // shrinking to specks over the last few cells before its edge; size follows the shape alone, nothing random.
  function cells({ seed, bias, avoid = [], red = .08, gain = .8, flow = false }) {
    const out = [];
    for (let j = 0; j < H / C; j++) for (let i = 0; i < W / C; i++) {
      const px = (i + .5) * C, py = (j + .5) * C, e = noise(i, j, seed, flow ? 5 : 2.4) + bias(px, py); if (e <= 0) continue;
      if (flow) { const t = sm(clamp(e / .55)) * clear(px, py, avoid); if (t > .1) out.push([px, py, C * .42 * t, t, t > .5 && hash(i, j, seed + 2) < red]); continue; }
      const m = clamp(e / gain), d = .15 + .7 * m + (hash(i, j, seed + 9) - .5) * .1;
      const s = C * lerp(.3, .75, m) * sm(clamp(e / .3)) * clear(px, py, avoid); if (s < C * .2) continue;
      out.push([px, py, s, d, hash(i, j, seed + 2) < red]);
    }
    return out;
  }
  function field(g, { paint, ...opts }) {
    for (const [px, py, s, d, red] of cells(opts)) { g.fillStyle = paint(d, red); g.beginPath(); arrowPath(g, px, py, s); g.fill(); }
  }
  const onInk = (d, red) => red ? RED : 'rgb(' + gray(d).map(Math.round).join() + ')';

  // type
  let wordmark; const ready = new Promise(res => { wordmark = new Image(); wordmark.onload = res; wordmark.src = 'data:image/svg+xml,' + encodeURIComponent(WORDMARK_SVG); });
  function fonts() { return Promise.all([ready, document.fonts.load('500 200px ' + HEAD), document.fonts.load('500 64px ' + TITLE), document.fonts.load('400 40px ' + TEXT)]); }
  function track(g, em, size) { if ('letterSpacing' in g) g.letterSpacing = (em * size).toFixed(2) + 'px'; }
  // The short NGN lettermark (the studio badge's pieces, in a row): white letters, red arrow. Returns its width.
  const MARK = [['M0,73.07V1.06H12.99L52.81,50.48V1.06h14.32V73.07h-13.2L14.32,24.18v48.89H0Z', '#fff'],
    ['M78.46,37.06C78.46,16.01,94.36,0,115.41,0c12.46,0,23.97,5.94,31.55,16.91l-11.29,8.06c-5.62-8.48-12.94-11.72-20.26-11.72-13.1,0-22.27,9.86-22.27,23.81s9.54,23.81,22.64,23.81c11.98,0,18.72-7.05,20.36-14.69h-21.79v-12.35h36.27c.21,1.86,.26,3.98,.26,5.78,0,18.51-13.04,34.52-35.1,34.52s-37.33-16.01-37.33-37.06Z', '#fff'],
    ['M162.22,73.07V1.06h12.99l39.82,49.42V1.06h14.32V73.07h-13.2l-39.61-48.89v48.89h-14.32Z', '#fff'],
    ['M240.67 1.01L240.67 8.21L264.23 8.21L243.23 29.21L248.32 34.31L269.5 13.12L269.5 37.04L276.7 37.04L276.7 1.01Z', RED]];
  const MARK_H = 52, MARK_W = MARK_H * 276.7 / 74.13;
  function mark(g, x, y, letters = '#fff') {
    g.save(); g.translate(x, y); g.scale(MARK_H / 74.13, MARK_H / 74.13);
    for (const [d, fill] of MARK) { g.fillStyle = fill === RED ? RED : letters; g.fill(new Path2D(d)); }
    g.restore();
  }
  // The series title and the NGN mark. Called twice: draw = false lays the ink shades it needs over the photo and
  // returns the boxes arrows must stay out of; draw = true sets the type.
  //   banner: the title on one line across the full measure, mark above it
  //   spine:  the title turned 90 degrees up the left edge, mark top right
  //   stack:  "2026" at poster size over "at Northeastern" set to its width, mark top right
  //   line:   the newsletter header's own lockup (long wordmark, 64px title); too small on a feed, kept for comparison
  const NAME = '2026 at Northeastern';
  function lockup(g, style, draw) {
    g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    const title = (size, text = NAME) => { g.font = '500 ' + size + 'px ' + TITLE; track(g, -.01, size); return g.measureText(text); };
    const right = { x: W - M - MARK_W, y: M, w: MARK_W, h: MARK_H };
    let boxes, top = 380;
    if (style === 'line') {
      const wh = 22, ww = wh * 1284 / 75.66; boxes = [{ x: M, y: M, w: 520, h: 106 }];
      if (draw) { g.drawImage(wordmark, M, M, ww, wh); title(64); g.fillStyle = '#fff'; g.fillText(NAME, M, M + wh + 70); }
    } else if (style === 'mark') {   // the mark alone, for covers whose headline already carries the year
      boxes = [right]; top = 300; if (draw) mark(g, right.x, M);
    } else if (style === 'banner') {
      const size = Math.floor((W - 2 * M) / (title(100).width / 100)), base = M + MARK_H + 32 + size * .67;
      boxes = [{ x: M, y: M, w: W - 2 * M, h: base + 16 - M }]; top = base + 240;
      if (draw) { mark(g, M, M); title(size); g.fillStyle = '#fff'; g.fillText(NAME, M, base); }
    } else if (style === 'spine') {
      const size = 88, len = title(size).width, cap = size * .67;
      boxes = [{ x: M, y: M, w: cap, h: len }, right];
      if (draw) { mark(g, right.x, M); g.save(); g.translate(M + cap, M); g.rotate(-Math.PI / 2); g.textAlign = 'right'; title(size); g.fillStyle = '#fff'; g.fillText(NAME, 0, 0); g.restore(); }
      else { const lg = g.createLinearGradient(0, 0, M + cap + 200, 0); lg.addColorStop(0, 'rgba(27,27,27,.7)'); lg.addColorStop(1, 'rgba(27,27,27,0)'); g.fillStyle = lg; g.fillRect(0, 0, M + cap + 200, H); }   // to the bottom: it ends under the ink, so it has no lower edge
    } else {
      const big = 250; g.font = '500 ' + big + 'px ' + HEAD; track(g, -.015, big);
      const w = g.measureText('2026').width, small = Math.floor(w / (title(100, 'at Northeastern').width / 100)), b1 = M + big * .66, b2 = b1 + 24 + small * .67;
      boxes = [{ x: M, y: M, w, h: b2 + 12 - M }, right]; top = b2 + 240;
      if (draw) { mark(g, right.x, M); g.fillStyle = '#fff'; g.font = '500 ' + big + 'px ' + HEAD; track(g, -.015, big); g.fillText('2026', M - big * .02, b1); title(small, 'at Northeastern'); g.fillText('at Northeastern', M, b2); }
    }
    if (!draw) shade(g, 0, top, .72);
    track(g, 0, 1); g.textAlign = 'left'; return boxes;
  }
  function wrap(g, text, maxW) {
    const lines = []; let line = '';
    for (const word of text.split(/\s+/)) { const t = line ? line + ' ' + word : word; if (line && g.measureText(t).width > maxW) { lines.push(line); line = word; } else line = t; }
    if (line) lines.push(line); return lines;
  }
  // Covers with a photo set every category name at this one size, so the six read as a set: the largest at which
  // "Entrepreneurship" holds the measure (189) and "Global University" fits a line (197).
  const SET = 184;
  const TITLE_STYLE = 'stack';   // which lockup the covers carry unless told otherwise
  // A category name at maxSize where it fits: every way of breaking its words into consecutive lines is tried; the
  // biggest setting inside maxW x maxH wins, then the fewest lines, then the narrowest block.
  function fitHeading(g, text, maxW, maxSize, maxH, lead = .86) {
    const words = text.split(' '); let best = null;
    for (let mask = 0; mask < 1 << (words.length - 1); mask++) {
      const lines = [words[0]]; for (let k = 1; k < words.length; k++) mask >> (k - 1) & 1 ? lines.push(words[k]) : lines[lines.length - 1] += ' ' + words[k];
      g.font = '500 100px ' + HEAD; track(g, -.015, 100);
      const unit = Math.max(...lines.map(l => g.measureText(l).width)) / 100;
      const size = Math.floor(Math.min(maxSize, maxW / unit, maxH / (lines.length * lead)));
      if (!best || size > best.size || (size === best.size && (lines.length < best.lines.length || (lines.length === best.lines.length && unit < best.unit)))) best = { size, lines, unit, lead: size * lead };
    }
    track(g, 0, 1); return best;
  }
  // Heading with the paragraph under it, anchored to the bottom margin. para may be '' (the studio's default: off).
  function block(g, { heading, para, maxSize, maxH, paraW = 800, measure }) {
    g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.font = '400 40px ' + TEXT; const pl = para ? wrap(g, para, paraW) : [];
    const pBase = H - M - 12 - (pl.length - 1) * 52;                 // first paragraph baseline
    const f = fitHeading(g, heading, W - 2 * M, maxSize, maxH);
    g.font = '500 ' + f.size + 'px ' + HEAD; track(g, -.015, f.size);
    const desc = g.measureText('p').actualBoundingBoxDescent;   // room for a descender whether or not the name has one, so every cover shares a baseline
    const hBase = pl.length ? pBase - 40 - Math.max(40, f.size * .17, desc + 28) : H - M - Math.max(f.size * .04, desc - 12);   // last heading baseline
    const top = hBase - (f.lines.length - 1) * f.lead - f.size * .7;
    const hw = Math.max(...f.lines.map(l => g.measureText(l).width));
    const box = { x: 0, y: top, w: M + Math.max(hw, pl.length ? paraW : 0), h: H - top };   // out to the left and bottom edges, so no arrow strays into the margins beside the type
    // The same ground as separate keep-outs, for arrows that run beside the heading: each line out to its own end (to
    // the right edge when under four cells would be left beside it), and everything from the paragraph down.
    box.parts = f.lines.map((l, n) => { const b = hBase - (f.lines.length - 1 - n) * f.lead, w = M + g.measureText(l).width; return { x: 0, y: b - f.size * .7, w: W - w < 4 * C ? W : w, h: f.size * .7 + desc }; });
    box.parts.push({ x: 0, y: pl.length ? pBase - 52 : H - M, w: W, h: H });
    if (!measure) {
      g.fillStyle = '#fff'; f.lines.forEach((l, n) => g.fillText(l, M - f.size * .02, hBase - (f.lines.length - 1 - n) * f.lead));
      track(g, 0, 1); g.font = '400 40px ' + TEXT; g.fillStyle = 'rgba(255,255,255,.86)';
      pl.forEach((l, n) => g.fillText(l, M, pBase + n * 52));
    }
    track(g, 0, 1); return box;
  }
  // img: an image, or a function (g, x, y, w, h) that paints the photo itself (the studio's, which honors focus and zoom)
  function cover(g, img, x, y, w, h, fx = .5, fy = .5) {
    if (!img) return;
    if (typeof img === 'function') { img(g, x, y, w, h); return; }
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = img.naturalWidth * s, ih = img.naturalHeight * s;
    g.drawImage(img, x - (iw - w) * fx, y - (ih - h) * fy, iw, ih);
  }
  // Eased ink shade between two y positions, the studio gradient's curve: (1 + cos pi t) / 2.
  function shade(g, y0, y1, a) {
    const lg = g.createLinearGradient(0, y0, 0, y1);
    for (let n = 0; n <= 16; n++) lg.addColorStop(n / 16, 'rgba(27,27,27,' + (a * (1 + Math.cos(Math.PI * n / 16)) / 2).toFixed(3) + ')');
    g.fillStyle = lg; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0));
  }

  // A. Field: no photo. The header at poster size: the stream of arrows climbs from the heading to the top right.
  function coverField(g, { heading, para, seed = 23, title = TITLE_STYLE }) {
    g.fillStyle = INK; g.fillRect(0, 0, W, H);
    const text = block(g, { heading, para, maxSize: 400, maxH: 560, measure: true });
    field(g, { seed, avoid: [text, ...lockup(g, title, false)], red: .09, paint: onInk,
      bias: (px, py) => { const far = 1 - sm(clamp(Math.abs(px / W + py / H - 1.08) / .72)); return lerp(-.6, .4, far) + .5 * far; } });
    lockup(g, title, true); block(g, { heading, para, maxSize: 400, maxH: 560 });
  }
  // B. Photo: the story photo full bleed under an ink gradient, type on the gradient, a corner of arrows in white.
  function coverPhoto(g, { heading, para, photo, focus = [.5, .5], seed = 31, title = TITLE_STYLE }) {
    g.fillStyle = INK; g.fillRect(0, 0, W, H);
    cover(g, photo, 0, 0, W, H, focus[0], focus[1]);
    const text = block(g, { heading, para, maxSize: SET, maxH: 420, measure: true });
    const lock = lockup(g, title, false); shade(g, H, text.y - 330, .94);
    field(g, { seed, avoid: [...lock, text], red: .1,
      paint: (d, red) => red ? RED : 'rgba(255,255,255,' + (.16 + .5 * d).toFixed(2) + ')',
      bias: (px, py) => lerp(-.75, .8, sm(clamp((px / W - .36) / .64)) * sm(clamp((.46 - py / H) / .46))) });
    lockup(g, title, true); block(g, { heading, para, maxSize: SET, maxH: 420 });
  }
  // C. Dissolve: the photo sinks into the ink over a short fade, and the arrows fill a wedge that opens to the right:
  // a narrow band over the fade on the left, widening up into the photo and down into the ink beside the heading.
  // On the ink the arrows are cut from the photo, all that is left of it; up in the photo they thin to a light glaze.
  const FADE = { len: 3.5, ink: 1.5 };   // in cells: the fade's length, and the ink above the type
  function coverDissolve(g, { heading, para, photo, focus = [.5, .5], seed = 12, title = TITLE_STYLE, size = SET }) {   // size: the heading's largest setting; headline covers pass the one size all six fit
    g.fillStyle = INK; g.fillRect(0, 0, W, H);
    const text = block(g, { heading, para, maxSize: size, maxH: 420, measure: true });
    const end = Math.round(text.y - C * .4), y1 = Math.round(end - C * FADE.ink), y0 = Math.round(y1 - C * FADE.len);   // the photo runs to end; solid ink from y1
    const paint = () => cover(g, photo, 0, 0, W, end, focus[0], focus[1]);
    paint(); const lock = lockup(g, title, false); shade(g, y1, y0, 1); g.fillStyle = INK; g.fillRect(0, y1, W, H - y1);
    const inked = py => py <= y0 ? 0 : py >= y1 ? 1 : (1 + Math.cos(Math.PI * (y1 - py) / (y1 - y0))) / 2;   // shade()'s curve
    // The wedge's upper and lower edges at u across. Upper: from the top of the fade it dips, then rises through the
    // photo to about a third of the way down the right edge. Lower: level with the type, then down beside the heading.
    const up = u => end - C * (u < .5 ? lerp(FADE.len + FADE.ink, 3.5, sm(u / .5)) : 3.5 + (end * .64 / C - 3.5) * ((u - .5) / .5) ** 2);
    const low = u => end + (text.parts.at(-1).y - 20 - end) * sm(clamp((u - .28) / .72));   // to just above the paragraph at the right edge
    const bias = (px, py) => {
      const u = px / W, a = up(u), t = (py - a) / (low(u) - a); if (t < 0 || t > 1) return -9;
      return lerp(-.7, .28, sm(clamp(Math.min(t, 1 - t) / .3))) + lerp(-.04, .1, u);   // thin at the wedge's edges, loose clusters along its middle
    };
    // Of 24 patterns the cover takes the most typical: the one whose arrow area in each fifth of the width is nearest
    // the average of them all. So no cover gets a bare stretch or a solid one by chance, and the six read as a set.
    const tries = Array.from({ length: 24 }, (_, n) => {
      const list = cells({ seed: seed + n * 31, avoid: [...text.parts, ...lock], red: .07, gain: .55, bias }), area = [0, 0, 0, 0, 0];
      for (const a of list) area[Math.min(4, a[0] / W * 5 | 0)] += (a[2] / C) ** 2;
      return { list, area };
    });
    const mean = tries[0].area.map((_, q) => tries.reduce((sum, t) => sum + t.area[q], 0) / tries.length);
    const off = t => t.area.reduce((sum, v, q) => sum + ((v - mean[q]) / (mean[q] + 1)) ** 2, 0);
    const arrows = tries.reduce((best, t) => off(t) < off(best) ? t : best).list;
    g.save(); g.beginPath(); arrows.forEach(a => a[4] || arrowPath(g, a[0], a[1], a[2])); g.clip(); paint();
    // below the photo's end the arrows show its reflection, so they stay cut from the photo all the way down
    g.beginPath(); g.rect(0, end, W, H - end); g.clip(); g.translate(0, 2 * end); g.scale(1, -1); paint(); g.restore();
    for (const [px, py, s, d, red] of arrows) {
      const k = inked(py);
      g.fillStyle = red ? RED : 'rgba(255,255,255,' + lerp(.14 + .26 * d, .12, k).toFixed(2) + ')';
      g.beginPath(); arrowPath(g, px, py, s); g.fill();
      if (!red) { g.fillStyle = 'rgba(27,27,27,' + (.3 * (1 - d) * k).toFixed(2) + ')'; g.fill(); }
    }
    lockup(g, title, true); block(g, { heading, para, maxSize: size, maxH: 420 });
  }
  // D. Grid: the category's photos with the headline on a plain ground.
  //   center: four photos edge to edge, the headline on a label where they meet, clusters of white arrows on the photos
  //   mosaic: the headline top left on the ground, six square photos stepping up to the right, and
  //           the review site's arrows behind them: small, evenly spaced, tapering to specks at the edge of the shape
  // light: paper ground and ink type in place of ink ground and white type.
  const PAPER = '#fff';
  function coverGrid(g, { heading, photos = [], seed = 12, size, layout = 'center', light = false }) {
    const ground = light ? PAPER : INK, type = light ? INK : '#fff';
    g.fillStyle = ground; g.fillRect(0, 0, W, H); g.textBaseline = 'alphabetic';
    const tile = (ph, x, y, w, h) => { if (!ph) return; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); cover(g, ph, x, y, w, h, .5, .3); g.restore(); };
    const set = (f, x, base, align) => { g.textAlign = align; g.fillStyle = type; g.font = '500 ' + f.size + 'px ' + HEAD; track(g, -.015, f.size);
      f.lines.forEach((l, n) => g.fillText(l, x, base + n * f.lead)); track(g, 0, 1); g.textAlign = 'left'; };
    const gap = 8, near = (v, reach) => 1 - sm(clamp(v / reach));   // 1 at v = 0, 0 from reach out
    if (layout === 'mosaic') {
      const T = W / 3, f = fitHeading(g, heading, 2 * T - M - 40, size || 100, 330, .9), base = M + MARK_H + 56 + f.size * .7;
      // top-left corners, in cells: three steps up to the right, the first photo alone at the top; the bottom-left one is last, so five photos leave that corner to the arrows
      const spots = [[2, 0], [1, 1], [2, 1], [1, 2], [2, 2], [0, 2]].map(([c, r]) => [c * T / C, (H - (3 - r) * T) / C]);
      // the review site's arrows: one broad shape up the diagonal, running on behind the photos as it does there
      field(g, { seed, flow: true, red: .05, paint: (d, red) => red ? RED : light ? '#d6d6d6' : '#4a4a4a',   // one flat grey a step off the ground
        avoid: [{ x: 0, y: 0, w: 2 * T, h: base + (f.lines.length - 1) * f.lead + 48 }],
        bias: (px, py) => lerp(-.5, .75, near(Math.abs(px / W + py / H - .8), .5)) });
      spots.forEach(([cx, cy], n) => tile(photos[n], cx * C + 4, cy * C + 4, T - 8, T - 8));
      mark(g, M, M, type); set(f, M - f.size * .02, base, 'left'); return;
    }
    const w = (W - gap) / 2, h = (H - gap) / 2;
    photos.slice(0, 4).forEach((ph, n) => tile(ph, (n % 2) * (w + gap), (n >> 1) * (h + gap), w, h));
    const f = fitHeading(g, heading, 700, size || 112, 330, .98), pad = 56, bw = Math.ceil((f.unit * f.size + 2 * pad) / C) * C, bh = Math.ceil((MARK_H * .7 + 44 + f.lines.length * f.lead + 2 * pad - f.size * .2) / C) * C;
    const label = { x: (W - bw) / 2, y: (H - bh) / 2, w: bw, h: bh };
    // clusters run up the northeast diagonal through the label's two free corners
    field(g, { seed, avoid: [label], red: .08, gain: .55, paint: (d, red) => red ? RED : 'rgba(255,255,255,' + (.5 + .42 * d).toFixed(2) + ')',
      bias: (px, py) => lerp(-.6, .6, near(Math.abs(px / W + py / H - 1), .3)) });
    g.fillStyle = ground; g.fillRect(label.x, label.y, bw, bh);
    g.save(); g.translate(W / 2 - MARK_W * .35, label.y + pad); g.scale(.7, .7); mark(g, 0, 0, type); g.restore();
    set(f, W / 2, label.y + pad + MARK_H * .7 + 44 + f.size * .7, 'center');
  }
  return { W, H, fonts, fit: fitHeading, covers: { field: coverField, photo: coverPhoto, dissolve: coverDissolve, grid: coverGrid,
    mosaic: (g, o) => coverGrid(g, { ...o, layout: 'mosaic' }), center: (g, o) => coverGrid(g, { ...o, layout: 'center' }) } };
})();
