/**
 * Simojoyo — penampung lead dari form "Minta penawaran" di website.
 *
 * Cara pakai: lihat google-sheet/PANDUAN.md.
 * Setiap kiriman form menjadi satu baris baru di tab "Leads".
 */

const SHEET_NAME = 'Leads';
const HEADERS = ['Waktu', 'Nama', 'Nomor WhatsApp', 'Chat WhatsApp', 'Perusahaan', 'Jenis karoseri', 'Sumber', 'Status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const nama = clean_(p.nama, 120);
    const whatsapp = clean_(p.whatsapp, 40);
    if (!nama || !whatsapp) return json_({ ok: false, error: 'nama dan nomor WhatsApp wajib diisi' });

    const sheet = getSheet_();
    const wa = toWa_(whatsapp);
    sheet.appendRow([
      new Date(),
      nama,
      whatsapp.startsWith("'") ? whatsapp : "'" + whatsapp,   // stored as text, so the leading 0 stays
      wa ? 'https://wa.me/' + wa : '',
      clean_(p.perusahaan, 160),
      clean_(p.produk, 60),
      clean_(p.sumber, 120) || 'website',
      'Baru',
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web app URL in a browser shows this, so you can see the deploy works. */
function doGet() {
  return json_({ ok: true, info: 'Simojoyo lead form is running. Kirim lewat form di website.' });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

/** 0812-3456-7890, +62 812..., 62812... -> 6281234567890 (for a wa.me link). */
function toWa_(raw) {
  let d = String(raw).replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  else if (d.startsWith('8')) d = '62' + d;
  return /^62\d{8,13}$/.test(d) ? d : '';
}

/** Trims, caps the length, and stops a value being read as a spreadsheet formula. */
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
