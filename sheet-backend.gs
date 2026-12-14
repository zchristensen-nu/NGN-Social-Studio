// Shared saving for Social Studio: one Google Sheet row per post file, uploaded photos and videos in a Drive folder.
// Setup (once): a standalone Apps Script project (script.new) with this file; SHEET_ID is the sheet's ID from its URL.
// Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone.
// ponytail: no passcode. Anyone who finds the URL in the studio's public code can write posts and upload to the
// media folder; add a passcode check here if that ever happens.
// Paste the web app URL into SHARED_URL in shared-save.js.
// Every request is a POST of JSON text: { action, ...args }. Answers are JSON; { error } on failure.
const SHEET_ID = '1oLqLRnfSF8a4bx95eUt71XBAigK0zpRpQV2U-s2rUro'; // "Social Studio shared saves", in Zach Christensen's Drive
const CHUNK = 45000; // a cell holds 50,000 characters; a file's data spills into the next columns

function doPost(e) {
  let out;
  try {
    const p = JSON.parse(e.postData.contents);
    out = ACTIONS[p.action](p);
  } catch (err) { out = { error: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// Columns: key | title | story | updated | thumb | data, data, …
function sheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName('Posts');
  if (!sh) {
    sh = ss.insertSheet('Posts');
    sh.getRange('A:Z').setNumberFormat('@'); // plain text: nothing typed in a post turns into a formula or a date
    sh.appendRow(['key', 'title', 'story', 'updated', 'thumb', 'data']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function rows() {
  const sh = sheet(), n = sh.getLastRow() - 1;
  return n > 0 ? sh.getRange(2, 1, n, sh.getLastColumn()).getValues() : [];
}
const meta = (r) => ({ key: r[0], title: r[1], story: r[2], updated: r[3], thumb: r[4] });
// A safe cell value for text people typed: a leading = + - @ would otherwise start a formula.
const text = (s) => (/^[=+\-@]/.test(s = String(s || '')) ? "'" + s : s);

function folder() {
  const props = PropertiesService.getScriptProperties(), id = props.getProperty('FOLDER');
  if (id) return DriveApp.getFolderById(id);
  const f = DriveApp.createFolder('NGN Social Studio media');
  props.setProperty('FOLDER', f.getId());
  return f;
}

const ACTIONS = {
  list() { return { rows: rows().map(meta) }; },
  get(p) {
    const r = rows().find((x) => x[0] === p.key);
    return { row: r ? Object.assign(meta(r), { data: r.slice(5).join('') }) : null };
  },
  put(p) {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sh = sheet(), all = rows(), at = all.findIndex((x) => x[0] === p.key);
      const parts = [];
      for (let i = 0; i < p.data.length; i += CHUNK) parts.push(p.data.slice(i, i + CHUNK));
      const updated = new Date().toISOString();
      const row = [p.key, text(p.title), p.story || '', updated, p.thumb || ''].concat(parts);
      const line = at < 0 ? sh.getLastRow() + 1 : at + 2;
      if (at >= 0) sh.getRange(line, 6, 1, Math.max(1, sh.getLastColumn() - 5)).clearContent(); // drop an older, longer data tail
      sh.getRange(line, 1, 1, row.length).setNumberFormat('@').setValues([row]);
      return { updated };
    } finally { lock.releaseLock(); }
  },
  upload(p) {
    const blob = Utilities.newBlob(Utilities.base64Decode(p.data), p.type, p.name || 'media');
    return { id: folder().createFile(blob).getId() };
  },
  // Only files in the studio's own folder: the web app must not open the rest of the owner's Drive.
  media(p) {
    const file = DriveApp.getFileById(p.id), home = folder().getId();
    let inside = false;
    for (const it = file.getParents(); it.hasNext();) if (it.next().getId() === home) inside = true;
    if (!inside) return { error: 'not a studio file' };
    const b = file.getBlob();
    return { type: b.getContentType(), data: Utilities.base64Encode(b.getBytes()) };
  },
};
