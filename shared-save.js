// Shared saving: every post file the team edits is saved to a Google Sheet (sheet-backend.gs), so everyone opens the
// same version. A file saves itself shortly after each change; an open file picks up other people's saves within a few
// seconds while you aren't editing. Uploaded photos and videos go to a Drive folder through the same script.
// ponytail: one row per file, last save wins. Two people editing the same file at once overwrite each other's
// changes; save per slide if that starts to happen.
// Loaded after social.html's script, whose top-level names (file, boards, snapshot, makeFile…) it uses; social.html
// calls it as self.Shared?.… because its own first render runs before this file loads.
// The Apps Script web app (sheet-backend.gs); empty keeps everything in this browser, as before
const SHARED_URL = 'https://script.google.com/macros/s/AKfycbzsUTrY7BeMEimtuMbZkNTuJ05-AKMSD8P5yVef5-HDaVAflK2QBOSn7WndTMzgcgeBRQ/exec';
self.Shared = (() => {
  const off = { on: false, rows: [], open: async () => null, track() {} };
  const url = new URLSearchParams(location.search).get('shared') || SHARED_URL; // ?shared=<url> to test another backend
  if (!url || REVIEW) return off;

  async function call(body) {
    const r = await fetch(url, { method: 'POST', body: JSON.stringify(body) }).then((x) => x.json());
    if (r.error) throw new Error(r.error);
    return r;
  }

  // Photos: a story's photo is its URL on the site; an uploaded one goes to Drive once and is "drive:<id>" after that.
  const MAX_UPLOAD = 35e6; // Apps Script takes 50 MB a request, and base64 adds a third
  const refs = new WeakMap(); // photo element -> Promise of its ref
  const b64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
  function photoRef(p) {
    if (!p) return null;
    if (/^https?:/.test(p.currentSrc || p.src)) return p.currentSrc || p.src;
    if (!refs.has(p)) refs.set(p, (async () => {
      const blob = await fetch(p.src).then((r) => r.blob());
      if (blob.size > MAX_UPLOAD) { say('That video is too large to share. It stays on this computer; others see the post without it.'); return null; }
      const { id } = await call({ action: 'upload', type: blob.type, data: await b64(blob) });
      return 'drive:' + id;
    })().catch((err) => { refs.delete(p); throw err; }));
    return refs.get(p);
  }
  async function media(ref) {
    if (!ref) return null;
    if (!ref.startsWith('drive:')) return loadImage(ref, true).catch(() => null);
    if (!fetched.has(ref)) fetched.set(ref, call({ action: 'media', id: ref.slice(6) }).catch((err) => { fetched.delete(ref); throw err; }));
    const { type, data } = await fetched.get(ref);
    const src = `data:${type};base64,${data}`, el = await (type.startsWith('video/') ? loadVideo(src) : loadImage(src));
    refs.set(el, Promise.resolve(ref));
    return el;
  }
  const fetched = new Map(); // drive ref -> its download, so a teammate's save doesn't fetch every photo again

  // A file as plain data. The selected slide's live settings are in the panels, not yet on its board.
  async function pack(f) {
    const live = f === file && boards === f.boards ? snapshot() : null;
    const out = await Promise.all(f.boards.map(async (board, i) => {
      const b = i === active && live ? { ...board, ...live } : board;
      return {
        // zoom and textW: a new board has 100 and no textW, a selected one "100" and null; pack them one way
        kind: b.kind, quote: b.quote, attr: b.attr, focus: b.focus, zoom: +b.zoom, title: b.title, para: b.para,
        state: { ...b.state, textW: b.state?.textW ?? null }, g0: b.g0, g1: b.g1, gDark: b.gDark, slug: b.slug, story: b.story, photo: (await photoRef(b.photo)) ?? b.photoSrc ?? null,
        // picks: -1 marks a freed place
        picks: b.picks?.map((p) => f.boards.indexOf(p)),
        tileFocus: b.tileFocus && [...b.tileFocus].map(([k, v]) => [f.boards.indexOf(k), v]),
      };
    }));
    return JSON.stringify({ title: f.title, story: f.story, marksTyped: true, boards: out });
  }
  // Saved text goes back into the page as HTML, and anyone with the web app's URL can write a row: keep only the
  // text and the tags the editors make (bold, italic, line breaks), with no attributes.
  const KEEP = new Set(['B', 'I', 'EM', 'STRONG', 'BR', 'DIV', 'P', 'SPAN']);
  function clean(html) {
    if (typeof html !== 'string') return '';
    const body = new DOMParser().parseFromString(html, 'text/html').body;
    const walk = (node) => [...node.childNodes].map((n) => {
      if (n.nodeType === Node.TEXT_NODE) return escapeHtml(n.textContent);
      if (n.nodeType !== Node.ELEMENT_NODE || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return '';
      const tag = n.tagName.toLowerCase(), inner = walk(n);
      return !KEEP.has(n.tagName) ? inner : tag === 'br' ? '<br>' : `<${tag}>${inner}</${tag}>`;
    }).join('');
    return walk(body);
  }
  async function unpack(row) {
    const d = JSON.parse(row.data);
    // A 2026 slide saved before its photo arrived has none; its story still says which photo it is.
    const refs = d.boards.map((b) => b.photo || (b.slug && recap.stories.get(b.slug)?.src) || null);
    const photos = await Promise.all(refs.map((ref) => media(ref).catch(() => null)));
    // Quote slides used to get their marks when drawn; older saves have none in the text.
    if (!d.marksTyped) for (const b of d.boards) if (b.kind === 'quote' && b.quote) {
      const t = b.quote.replace(/<[^>]*>/g, '').trim();
      b.quote = `${t.startsWith('“') ? '' : '“'}${b.quote}${t.endsWith('”') ? '' : '”'}`;
    }
    const posts = d.boards.map((b, i) => {
      const p = b.state?.preset;
      return { ...DEFAULT_POST, ...b, picks: undefined, tileFocus: undefined, photo: photos[i], photoSrc: refs[i],
        title: clean(b.title), para: clean(b.para), quote: clean(b.quote), attr: clean(b.attr),
        state: { ...DEFAULT_POST.state, ...b.state, preset: p ? layoutFor(p.v, p.h, p.w) : PRESETS[0] } };
    });
    const f = makeFile(String(d.title || ''), d.story, posts);
    f.boards.forEach((b, i) => {
      const s = d.boards[i];
      if (s.picks) b.picks = s.picks.map((n) => f.boards[n] || null);
      if (s.tileFocus) b.tileFocus = new Map(s.tileFocus.filter(([n]) => f.boards[n]).map(([n, v]) => [f.boards[n], v]));
    });
    Object.assign(f, { key: row.key, updated: row.updated });
    return f;
  }
  // The saved version of a file, built and ready to open, or null if nobody has saved it.
  async function open(key) {
    try {
      const { row } = await call({ action: 'get', key });
      return row ? await unpack(row) : null;
    } catch (err) {
      say(`Couldn’t load the shared version: ${err.message}. Showing a fresh copy.`);
      return null;
    }
  }
  // Called on a file's first render: what it looks like now is what's saved (or the untouched default).
  function track(f) { pack(f).then((json) => { f.saved ??= json; }); }

  function thumb(f) {
    const c = document.createElement('canvas'), src = f.boards[0].canvas;
    c.width = 216; c.height = Math.round(216 * src.height / src.width);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    try { return c.toDataURL('image/jpeg', 0.7); } catch { return ''; }
  }
  const plain = (html) => new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();

  let timer, busy = false, lastInput = 0;
  function schedule() { lastInput = Date.now(); clearTimeout(timer); timer = setTimeout(flush, 1200); }
  for (const type of ['input', 'click', 'pointerup', 'change', 'keyup']) addEventListener(type, schedule, true);
  async function flush() {
    if (busy) { schedule(); return; }
    busy = true;
    try {
      for (const f of files) {
        if (f.saved === undefined) continue; // not opened yet, or still being read
        const json = await pack(f);
        if (json === f.saved) continue;
        const first = JSON.parse(json).boards[0]; // the live headline, which the board itself may not hold yet
        const { updated } = await call({ action: 'put', key: f.key, story: f.story || '', data: json, thumb: thumb(f),
          title: f.story ? f.title : plain(first.kind === 'quote' ? first.quote : first.title) || 'Blank post' });
        Object.assign(f, { saved: json, updated });
        if (f === file && !$('saveMsg').textContent) say('Saved for everyone.');
      }
    } catch (err) {
      say(`Couldn’t save for everyone: ${err.message}. Your edits are still here; they’ll save with your next change.`);
    } finally { busy = false; }
  }
  addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

  // Someone else's save of the open file replaces it, unless you have edits of your own still to save.
  setInterval(async () => {
    const f = file;
    if (busy || !f || f.saved === undefined || document.hidden || document.body.dataset.view !== 'editor') return;
    if (Date.now() - lastInput < 4000) return; // mid-edit
    try {
      const { row } = await call({ action: 'get', key: f.key });
      if (!row || row.updated === f.updated || f !== file || busy || Date.now() - lastInput < 4000) return;
      if (await pack(f) !== f.saved) return; // your edits save next and win
      const g = await unpack(row);
      if (f !== file || Date.now() - lastInput < 4000) { files.splice(files.indexOf(g), 1); return; }
      files.splice(files.indexOf(g), 1); files.splice(files.indexOf(f), 1, g);
      g.active = Math.min(active, g.boards.length - 1);
      openFile(g);
      say('Updated with someone else’s changes.');
    } catch { /* offline: try again next time */ }
  }, 5000);

  // The gallery lists what's saved: stories marked Edited, blank posts as their own tiles.
  const api = { on: true, rows: [], open, track };
  async function refreshRows() {
    try { api.rows = (await call({ action: 'list' })).rows; } catch { return; }
    if (document.body.dataset.view === 'gallery') renderGallery();
  }
  addEventListener('studio:view', () => { if (document.body.dataset.view === 'gallery') refreshRows(); });
  refreshRows();
  for (const f of files) if (f.drawn) track(f); // the blank post social.html opened before this script ran
  return api;
})();
