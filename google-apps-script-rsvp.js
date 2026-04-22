/**
 * =============================================
 * GOOGLE APPS SCRIPT - RSVP Wedding Spreadsheet
 * =============================================
 *
 * CARA SETUP:
 *
 * 1. Buka Google Sheets baru di https://sheets.google.com
 *
 * 2. Buat header di baris pertama:
 *    A1: Timestamp | B1: Nama | C1: Email | D1: Telepon
 *    E1: Kehadiran | F1: Jumlah Tamu | G1: Acara Akad
 *    H1: Acara Resepsi | I1: Pesan/Ucapan
 *
 * 3. Klik menu "Extensions" > "Apps Script"
 *
 * 4. Hapus semua kode yang ada, lalu paste kode ini
 *
 * 5. Klik "Deploy" > "New deployment"
 *    - Type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 *    - Klik "Deploy"
 *
 * 6. Copy URL yang muncul (format: https://script.google.com/macros/s/.../exec)
 *
 * 7. Paste URL tersebut ke file index.html pada variabel:
 *    const GOOGLE_SCRIPT_URL = 'PASTE_URL_DISINI';
 *
 * 8. Selesai! RSVP sekarang akan tersimpan di Google Sheets
 *
 * =============================================
 */

// Handle POST request dari form RSVP
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Tambahkan data baru ke baris berikutnya
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('id-ID'),
      data.nama || '',
      data.email || '',
      data.telepon || '-',
      data.kehadiran || '',
      data.jumlah_tamu || '1',
      data.acara_akad || 'Tidak',
      data.acara_resepsi || 'Tidak',
      data.pesan || '-'
    ]);

    // Auto-resize kolom
    const lastColumn = sheet.getLastColumn();
    const lastRow = sheet.getLastRow();
    for (let i = 1; i <= lastColumn; i++) {
      sheet.autoResizeColumn(i);
    }

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'RSVP berhasil disimpan!'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET request (untuk testing di browser)
function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = sheet.getDataRange().getValues();

    // Convert to JSON
    const headers = data[0];
    const result = [];

    for (let i = 1; i < data.length; i++) {
      const row = {};
      headers.forEach((header, index) => {
        row[header.toLowerCase().replace(/\s+/g, '_')] = data[i][index];
      });
      result.push(row);
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        count: result.length,
        data: result
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Fungsi untuk setup sheet otomatis (jalankan sekali)
function setupSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.setName('RSVP Data');

  // Set headers
  const headers = [
    'Timestamp', 'Nama', 'Email', 'Telepon',
    'Kehadiran', 'Jumlah Tamu', 'Acara Akad',
    'Acara Resepsi', 'Pesan/Ucapan'
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // Style headers
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground('#1a1a2e')
    .setFontColor('#ffd700')
    .setFontWeight('bold')
    .setFontSize(11);

  // Freeze header row
  sheet.setFrozenRows(1);

  // Auto resize columns
  for (let i = 1; i <= headers.length; i++) {
    sheet.autoResizeColumn(i);
  }

  SpreadsheetApp.getUi().alert('Setup selesai! Sheet "RSVP Data" telah dikonfigurasi.');
}
