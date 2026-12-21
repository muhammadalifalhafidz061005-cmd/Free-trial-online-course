/**
 * KONFIGURASI UTAMA HALAMAN PENDAFTARAN CEKSKILL (CEKJASA)
 * --------------------------------------------------------------------------
 * 1. Tempelkan URL Web App Google Apps Script kamu di APPS_SCRIPT_URL.
 * 2. Jika sudah mengunggah file logo resmi (misal di folder /public/logo.png),
 *    isi LOGO_URL dengan "/logo.png" atau link gambar logo kamu.
 */

export const APPS_SCRIPT_URL: string =
  'https://script.google.com/macros/s/AKfycbzFyipCC0r_WKt3_EU9NLnkFwHyV1stj7uOSxlx02FsTh8vQtUEHWXJxspks1vu6uJK/exec';

export const LOGO_URL: string = '/assets/aistudio/logo-cekskill-light_9166d706.png';

export const HERO_IMAGE_URL = '/src/assets/images/hero_workshop_desk_1797831866845.jpg';

export interface ClassInfoItem {
  label: string;
  value: string;
  note?: string;
}

export const CLASS_INFO_ITEMS: ClassInfoItem[] = [
  {
    label: 'Hari & Tanggal',
    value: 'Minggu, 27 Desember 2026',
  },
  {
    label: 'Waktu',
    value: '13.00 – 14.45 WIB',
    note: 'Sesi santai 1 jam 45 menit',
  },
  {
    label: 'Platform',
    value: 'Online via Google Meet',
    note: 'Link dikirim sebelum kelas',
  },
  {
    label: 'Peserta',
    value: 'Pelajar SD – SMP',
  },
  {
    label: 'Biaya',
    value: 'GRATIS (Rp0)',
    note: 'Tanpa biaya pendaftaran',
  },
  {
    label: 'Kuota',
    value: 'Terbatas 15 orang',
    note: 'Biar pendampingan lebih fokus',
  },
  {
    label: 'Perangkat',
    value: 'Laptop, PC, atau tablet',
    note: 'Koneksi internet stabil',
  },
  {
    label: 'Batas daftar',
    value: 'Sabtu, 26 Desember 2026',
    note: 'Atau sampai kuota habis',
  },
];

export const GOOGLE_APPS_SCRIPT_CODE = `// Tempel kode ini di Google Sheets:
// Ekstensi > Apps Script > hapus kode lama > tempel kode ini > Simpan > Deploy > Web app

const SHEET_NAME = 'Pendaftaran';
const HEADERS = [
  'Timestamp',
  'Nama Lengkap',
  'Jenjang Kelas',
  'WhatsApp / Email',
  'Perangkat',
  'Pengalaman Google Sites',
  'Harapan Ikut Kelas'
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#FACC15');
    headerRange.setFontColor('#18181B');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const sheet = getOrCreateSheet();
    const params = e.parameter || {};

    // Mendukung form-encoded maupun JSON body
    let payload = params;
    if (!params.nama && e.postData && e.postData.contents) {
      try {
        payload = JSON.parse(e.postData.contents);
      } catch (err) {
        payload = params;
      }
    }

    const row = [
      new Date(),
      String(payload.nama || '').trim(),
      String(payload.jenjang || '').trim(),
      String(payload.kontak || '').trim(),
      String(payload.perangkat || '').trim(),
      String(payload.pengalaman || '').trim(),
      String(payload.harapan || '').trim()
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Data tersimpan' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'CekSkill Registration Form' }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
