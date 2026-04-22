/**
 * =============================================
 * CONFIG.JS - Konfigurasi Undangan Pernikahan
 * =============================================
 *
 * File ini TIDAK PERLU diubah kecuali:
 * - Google Spreadsheet URL
 * - Musik background
 * - Tanggal pernikahan
 *
 * Semua data pernikahan (nama, tanggal, dll)
 * di-edit langsung di index.html
 * =============================================
 */

const WEDDING_CONFIG = {

    // =============================================
    // GOOGLE SPREADSHEET (WAJIB DIUBAH)
    // =============================================
    //
    // CARA SETUP:
    // 1. Buat Google Sheets baru
    // 2. Klik Extensions > Apps Script
    // 3. Paste kode dari file google-apps-script.js
    // 4. Deploy > New deployment > Web app
    // 5. Copy URL, paste di bawah ini:
    //
    GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycby6c-cxeqEUXva_MLp44sGoU_fWnTODWuIpAd0wYOR5DTgo4bW8FfFxzhcdxKqfSOeJ/exec',

    // =============================================
    // MUSIK BACKGROUND (OPSIONAL)
    // =============================================
    // Taruh file .mp3 di folder yang sama, lalu:
    //   MUSIC_URL: 'music.mp3',
    //
    // Atau pakai URL online:
    //   MUSIC_URL: 'https://domain.com/lagu.mp3',
    //
    // Set null kalau nggak mau musik:
    //   MUSIC_URL: null,
    //
    MUSIC_URL: 'audio1.mp3',

    // =============================================
    // COUNTDOWN
    // =============================================
    // Format: YYYY-MM-DDTHH:MM:SS+TZ (WIB = +07:00)
    //
    WEDDING_DATE: 'June 18, 2026 00:00:00',

    // =============================================
    // ANIMASI
    // =============================================
    // Durasi animasi scroll reveal (dalam ms)
    REVEAL_DURATION: 800,

    // Offset dari bottom viewport sebelum animasi trigger
    REVEAL_OFFSET: 100,

    // Falling petals aktif / tidak
    ENABLE_PETALS: true,

    // Petal interval (ms) - semakin kecil semakin banyak
    PETAL_INTERVAL: 2000,
};
