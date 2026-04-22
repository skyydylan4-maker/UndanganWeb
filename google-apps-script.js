/**
 * =============================================
 * GOOGLE APPS SCRIPT - RSVP to Google Sheets
 * =============================================
 *
 * CARA SETUP (5 MENIT):
 *
 * 1. Buka https://sheets.google.com → Buat spreadsheet baru
 *
 * 2. Klik "Extensions" > "Apps Script"
 *
 * 3. Paste SEMUA kode di bawah ini ke editor
 *
 * 4. Klik "Deploy" > "New deployment"
 *    - Klik icon gear ⚙️ pilih "Web app"
 *    - Description: "RSVP Wedding"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 *    - Klik "Deploy"
 *    - Authorize saat diminta
 *
 * 5. Copy URL deployment yang muncul
 *    (format: https://script.google.com/macros/s/XXXXXX/exec)
 *
 * 6. Buka file config.js di project undangan
 *    Paste URL ke: GOOGLE_SCRIPT_URL: 'PASTE_DISINI'
 *
 * SELESAI! ✅
 * Setiap form RSVP yang diisi akan otomatis muncul di spreadsheet.
 * =============================================
 */

// ====== POST - Terima data dari form ======
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Auto-create headers kalau sheet kosong
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Nama', 'Email', 'Telepon', 'Kehadiran', 'Jumlah Tamu', 'Acara Akad', 'Acara Resepsi', 'Pesan']);
      sheet.getRange(1, 1, 1, 9)
        .setBackground('#F5EDE3')
        .setFontColor('#8B4A52')
        .setFontWeight('bold')
        .setFontSize(11);
      sheet.setFrozenRows(1);
    }

    // Tambah data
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

    // Auto-resize
    for (let i = 1; i <= 9; i++) sheet.autoResizeColumn(i);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ====== GET - Ambil semua data (opsional, buat testing) ======
function doGet() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = sheet.getDataRange().getValues();

    if (data.length <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: 'success', data: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const headers = data[0];
    const result = [];

    for (let i = 1; i < data.length; i++) {
      const row = {};
      headers.forEach((h, idx) => {
        row[h.toLowerCase().replace(/\s+/g, '_')] = data[i][idx];
      });
      result.push(row);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', count: result.length, data: result }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
