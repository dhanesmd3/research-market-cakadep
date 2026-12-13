/**
 * Titip Pesan: Apps Script untuk Google Sheets (survei Sosmas BEM UI 2027).
 *
 * Cara pasang: docs/GOOGLE-SHEETS.md §4. Ringkasnya:
 *   1. Tempel file ini di Extensions → Apps Script.
 *   2. Isi Script Properties: SECRET (wajib), RATE_LIMIT_PER_HOUR (opsional).
 *   3. Jalankan setupSheet() sekali.
 *   4. Deploy → Web app (Execute as: Me, Who has access: Anyone).
 *
 * Kolom ditulis BERDASARKAN NAMA HEADER, bukan urutan. Kolom baru selalu
 * ditambahkan di paling kanan supaya data lama tetap aman.
 */

var SHEET_JAWABAN = "Jawaban";
var SHEET_RINGKASAN = "Ringkasan";
var SHEET_PANDUAN = "Panduan";
var TIMEZONE = "Asia/Jakarta";

/**
 * Kolom tab Jawaban, urut dari kiri. Nama harus sama persis dengan kunci
 * yang dikirim src/app/api/submit/route.ts (kecuali yang diisi script/client).
 */
var COLUMNS = [
  { name: "Waktu", width: 150, by: "script" },
  { name: "ID", width: 100, by: "script" },
  { name: "Nama", width: 170 },
  { name: "Fakultas", width: 95 },
  { name: "Angkatan", width: 85 },
  { name: "Penting Sosmas (1-5)", width: 110, number: true },
  { name: "Tertarik Ikut (1-5)", width: 110, number: true },
  { name: "Jenis Kegiatan Menarik", width: 240 },
  { name: "Isu Sosial Diikuti", width: 240 },
  { name: "Tahu Sosmas BEM UI (1-5)", width: 120, number: true },
  { name: "Proker Diketahui", width: 260 },
  { name: "Catatan", width: 220, by: "client" },
  { name: "Perangkat", width: 95, technical: true },
  { name: "Sumber", width: 120, technical: true },
  { name: "Medium", width: 100, technical: true },
  { name: "Kampanye", width: 120, technical: true },
  { name: "Referrer", width: 220, technical: true },
  { name: "Halaman", width: 80, technical: true },
  { name: "ID Perangkat", width: 140, technical: true },
  // Ditambahkan bersama halaman 4e. Di paling kanan supaya Sheet lama tetap aman;
  // baris yang masuk sebelum 4e ada dibiarkan kosong di dua kolom ini.
  { name: "Relevan Proker Sosmas (1-5)", width: 120, number: true },
  { name: "Media Informasi Disukai", width: 240 },
];

var SCALE_COLUMNS = ["Penting Sosmas (1-5)", "Tertarik Ikut (1-5)", "Tahu Sosmas BEM UI (1-5)"];
/**
 * Skala yang ditambahkan belakangan. Boleh tidak ada (kiriman dari web versi
 * lama selama jeda deploy), tapi kalau ada harus 1–5.
 */
var OPTIONAL_SCALE_COLUMNS = ["Relevan Proker Sosmas (1-5)"];
var MAX_TEXT = 500;

/* ------------------------------------------------------------------ */
/* Web app                                                             */
/* ------------------------------------------------------------------ */

function doPost(e) {
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || req.secret !== secret) return json_({ ok: false, code: "UNAUTHORIZED" });

    if (req.action === "submit") return json_(submit_(req.data || {}));
    return json_({ ok: false, code: "INVALID" });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, code: "ERROR" });
  }
}

/** Tidak dipakai web. Membalas pesan singkat kalau URL dibuka di browser. */
function doGet() {
  return ContentService.createTextOutput("OK. Endpoint ini hanya menerima POST dari server Titip Pesan.");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ------------------------------------------------------------------ */
/* Simpan jawaban                                                      */
/* ------------------------------------------------------------------ */

function submit_(data) {
  if (!isValid_(data)) return { ok: false, code: "INVALID" };

  var limited = rateLimit_(String(data["ID Perangkat"]));
  if (limited) return { ok: false, code: "RATE_LIMITED", retryAfter: limited };

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, code: "BUSY" };
  try {
    var sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_JAWABAN);
    if (!sheet) return { ok: false, code: "ERROR" };

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var id = newId_();
    var values = { Waktu: new Date(), ID: id };
    Object.keys(data).forEach(function (k) {
      values[k] = data[k];
    });

    var row = headers.map(function (h) {
      if (!(h in values)) return "";
      var v = values[h];
      if (typeof v === "string") return safeText_(v);
      return v;
    });
    sheet.appendRow(row);
    return { ok: true, id: id };
  } finally {
    lock.releaseLock();
  }
}

/** Validasi ulang ringan (validasi lengkap sudah di server Next.js). */
function isValid_(d) {
  if (typeof d.Nama !== "string" || d.Nama.trim() === "" || d.Nama.length > 50) return false;
  if (typeof d.Fakultas !== "string" || typeof d.Angkatan !== "string") return false;
  if (typeof d["ID Perangkat"] !== "string" || d["ID Perangkat"] === "") return false;
  for (var i = 0; i < SCALE_COLUMNS.length; i++) {
    var n = d[SCALE_COLUMNS[i]];
    if (!isScale_(n)) return false;
  }
  for (var j = 0; j < OPTIONAL_SCALE_COLUMNS.length; j++) {
    var m = d[OPTIONAL_SCALE_COLUMNS[j]];
    if (m !== undefined && !isScale_(m)) return false;
  }
  return true;
}

function isScale_(n) {
  return typeof n === "number" && n % 1 === 0 && n >= 1 && n <= 5;
}

/**
 * Teks dari luar jangan sampai dibaca Sheets sebagai rumus
 * (=, +, -, @ di awal sel bisa dieksekusi). Tambahkan petik di depan.
 */
function safeText_(s) {
  s = String(s).slice(0, MAX_TEXT);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

/** Maks. RATE_LIMIT_PER_HOUR kiriman per ID perangkat per jam. Mengembalikan detik tunggu, atau 0. */
function rateLimit_(clientId) {
  var max = Number(PropertiesService.getScriptProperties().getProperty("RATE_LIMIT_PER_HOUR")) || 10;
  var cache = CacheService.getScriptCache();
  var key = "rl:" + clientId;
  var now = Date.now();
  var hits = JSON.parse(cache.get(key) || "[]").filter(function (t) {
    return now - t < 3600 * 1000;
  });
  if (hits.length >= max) return Math.ceil((hits[0] + 3600 * 1000 - now) / 1000);
  hits.push(now);
  cache.put(key, JSON.stringify(hits), 3600);
  return 0;
}

/** ID pendek, contoh J-8F3K2A (tanpa huruf/angka yang mirip: 0/O, 1/I). */
function newId_() {
  var chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  var s = "J-";
  for (var i = 0; i < 6; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}

/* ------------------------------------------------------------------ */
/* Setup sheet (jalankan manual, aman diulang)                         */
/* ------------------------------------------------------------------ */

function setupSheet() {
  var ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TIMEZONE);
  var jawaban = setupJawaban_(ss);
  setupRingkasan_(ss, jawaban);
  setupPanduan_(ss);
  var sheet1 = ss.getSheetByName("Sheet1");
  if (sheet1 && sheet1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(sheet1);
  ss.setActiveSheet(jawaban);
}

function getOrCreate_(ss, name, index) {
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name, index);
  return sh;
}

function setupJawaban_(ss) {
  var sh = getOrCreate_(ss, SHEET_JAWABAN, 0);

  // Header: pertahankan yang sudah ada, tambahkan yang belum ada di kanan.
  var lastCol = sh.getLastColumn();
  var existing = lastCol > 0 ? sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  while (existing.length && existing[existing.length - 1] === "") existing.pop();
  var headers = existing.slice();
  COLUMNS.forEach(function (c) {
    if (headers.indexOf(c.name) === -1) headers.push(c.name);
  });
  if (sh.getMaxColumns() < headers.length) sh.insertColumnsAfter(sh.getMaxColumns(), headers.length - sh.getMaxColumns());
  sh.getRange(1, 1, 1, headers.length).setValues([headers]);

  var head = sh.getRange(1, 1, 1, headers.length);
  head.setFontWeight("bold").setFontColor("#ffffff").setBackground("#111111").setVerticalAlignment("middle").setWrap(true);
  sh.setRowHeight(1, 36);
  sh.setFrozenRows(1);
  sh.setFrozenColumns(2);

  var col = function (name) {
    return headers.indexOf(name) + 1;
  };
  var rows = sh.getMaxRows() - 1;

  COLUMNS.forEach(function (c) {
    var i = col(c.name);
    sh.setColumnWidth(i, c.width);
    var body = sh.getRange(2, i, rows, 1);
    if (c.number) body.setNumberFormat("0").setHorizontalAlignment("center");
    if (c.by === "client") head.getCell(1, i).setBackground("#3d5a80");
  });
  sh.getRange(2, col("Waktu"), rows, 1).setNumberFormat("d mmm yyyy hh:mm");
  sh.getRange(2, col("Fakultas"), rows, 2).setHorizontalAlignment("center");

  // Warna selang-seling.
  sh.getBandings().forEach(function (b) {
    b.remove();
  });
  sh.getRange(2, 1, rows, headers.length).applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false);

  // Filter di header.
  if (sh.getFilter()) sh.getFilter().remove();
  sh.getRange(1, 1, sh.getMaxRows(), headers.length).createFilter();

  // Kolom teknis bisa dilipat.
  var firstTech = col("Perangkat");
  var lastTech = col("ID Perangkat");
  try {
    sh.getColumnGroup(firstTech, 1).remove();
  } catch (err) {
    /* belum ada grup */
  }
  sh.getRange(1, firstTech, 1, lastTech - firstTech + 1).shiftColumnGroupDepth(1);
  sh.getColumnGroup(firstTech, 1).collapse();

  // Header dilindungi (peringatan saja) supaya tidak berubah tanpa sengaja.
  sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function (p) {
    if (p.getDescription() === "Header") p.remove();
  });
  head.protect().setDescription("Header").setWarningOnly(true);

  return sh;
}

/** Huruf kolom dari nama header, untuk rumus di tab Ringkasan. */
function letterOf_(sheet, name) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var i = headers.indexOf(name) + 1;
  var s = "";
  while (i > 0) {
    var m = (i - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    i = Math.floor((i - 1) / 26);
  }
  return s;
}

function setupRingkasan_(ss, jawaban) {
  var sh = getOrCreate_(ss, SHEET_RINGKASAN, 1);
  sh.clear();
  sh.getCharts().forEach(function (c) {
    sh.removeChart(c);
  });

  var J = "'" + SHEET_JAWABAN + "'!";
  var L = function (name) {
    return letterOf_(jawaban, name);
  };
  var col = function (name) {
    var l = L(name);
    return J + l + "2:" + l;
  };

  sh.getRange("A1").setValue("Ringkasan survei").setFontSize(16).setFontWeight("bold");
  sh.getRange("A2").setValue("Semua angka di tab ini dihitung otomatis dari tab Jawaban.").setFontColor("#666666");

  var kpi = [
    ["Total jawaban", "=COUNTA(" + col("ID") + ")"],
    ["Jawaban hari ini", "=COUNTIFS(" + col("Waktu") + ', ">="&TODAY())'],
    ["7 hari terakhir", "=COUNTIFS(" + col("Waktu") + ', ">="&TODAY()-6)'],
    ["Perangkat unik", "=COUNTUNIQUE(" + col("ID Perangkat") + ")"],
    ["", ""],
    ["Rata-rata skala (1-5)", ""],
    ["Pentingnya kegiatan sosmas", "=IFERROR(ROUND(AVERAGE(" + col("Penting Sosmas (1-5)") + "),2),\"-\")"],
    ["Ketertarikan ikut kegiatan", "=IFERROR(ROUND(AVERAGE(" + col("Tertarik Ikut (1-5)") + "),2),\"-\")"],
    ["Pengetahuan tentang Sosmas BEM UI", "=IFERROR(ROUND(AVERAGE(" + col("Tahu Sosmas BEM UI (1-5)") + "),2),\"-\")"],
    ["Relevansi proker Sosmas", "=IFERROR(ROUND(AVERAGE(" + col("Relevan Proker Sosmas (1-5)") + "),2),\"-\")"],
  ];
  sh.getRange(4, 1, kpi.length, 2).setValues(kpi);
  sh.getRange("A4:A7").setFontWeight("bold");
  sh.getRange("A9").setFontWeight("bold");
  sh.getRange("B4:B13").setHorizontalAlignment("center").setFontSize(12);
  sh.setColumnWidth(1, 260);
  sh.setColumnWidth(2, 90);

  // Tabel hitungan (judul di baris 3, tabel QUERY mulai baris 4).
  var countBy = function (name, label) {
    var l = L(name);
    return (
      "=IFERROR(QUERY(" + J + l + "2:" + l + ', "select ' + l + ", count(" + l + ") where " + l +
      " is not null group by " + l + " order by count(" + l + ") desc label " + l + " '" + label + "', count(" + l + ") 'Jumlah'\", 0), \"Belum ada data\")"
    );
  };
  var countMulti = function (name, label) {
    return (
      "=IFERROR(QUERY(FLATTEN(ARRAYFORMULA(IFERROR(TRIM(SPLIT(" + col(name) + ', ","))))), "select Col1, count(Col1) where Col1 is not null and Col1 <> \'\' group by Col1 order by count(Col1) desc label Col1 \'' +
      label + "', count(Col1) 'Jumlah'\", 0), \"Belum ada data\")"
    );
  };
  var scaleDist = function (name) {
    var l = L(name);
    return (
      "=IFERROR(QUERY(" + J + l + "2:" + l + ', "select ' + l + ", count(" + l + ") where " + l +
      " is not null group by " + l + " order by " + l + " label " + l + " 'Nilai', count(" + l + ") 'Jumlah'\", 0), \"Belum ada data\")"
    );
  };

  var blocks = [
    { col: 4, title: "Per fakultas", formula: countBy("Fakultas", "Fakultas"), chart: "bar" },
    { col: 7, title: "Per angkatan", formula: countBy("Angkatan", "Angkatan"), chart: "column" },
    { col: 10, title: "Jenis kegiatan menarik", formula: countMulti("Jenis Kegiatan Menarik", "Kegiatan"), chart: "bar" },
    { col: 13, title: "Isu sosial diikuti", formula: countMulti("Isu Sosial Diikuti", "Isu"), chart: "bar" },
    { col: 16, title: "Proker diketahui", formula: countMulti("Proker Diketahui", "Proker"), chart: "bar" },
    { col: 19, title: "Media informasi disukai", formula: countMulti("Media Informasi Disukai", "Media"), chart: "bar" },
  ];
  var scales = [
    { col: 4, title: "Skala: penting sosmas", formula: scaleDist("Penting Sosmas (1-5)") },
    { col: 7, title: "Skala: tertarik ikut", formula: scaleDist("Tertarik Ikut (1-5)") },
    { col: 10, title: "Skala: tahu Sosmas", formula: scaleDist("Tahu Sosmas BEM UI (1-5)") },
    { col: 13, title: "Skala: relevansi proker", formula: scaleDist("Relevan Proker Sosmas (1-5)") },
  ];

  var put = function (row, b) {
    sh.getRange(row, b.col).setValue(b.title).setFontWeight("bold");
    sh.getRange(row + 1, b.col).setFormula(b.formula);
    sh.setColumnWidth(b.col, 190);
    sh.setColumnWidth(b.col + 1, 70);
    sh.setColumnWidth(b.col + 2, 24);
  };
  blocks.forEach(function (b) {
    put(3, b);
  });
  scales.forEach(function (b) {
    put(22, b);
  });

  // Grafik di bawah tabel.
  var chartRow = 31;
  blocks.forEach(function (b, i) {
    var range = sh.getRange(4, b.col, 16, 2);
    var builder = b.chart === "column" ? sh.newChart().asColumnChart() : sh.newChart().asBarChart();
    var chart = builder
      .addRange(range)
      .setNumHeaders(1)
      .setTitle(b.title)
      .setLegendPosition(Charts.Position.NONE)
      .setPosition(chartRow + Math.floor(i / 2) * 20, 1 + (i % 2) * 8, 0, 0)
      .setOption("width", 560)
      .setOption("height", 360)
      .build();
    sh.insertChart(chart);
  });

  sh.setFrozenRows(2);
  sh.getProtections(SpreadsheetApp.ProtectionType.SHEET).forEach(function (p) {
    p.remove();
  });
  sh.protect().setDescription("Ringkasan (rumus)").setWarningOnly(true);
}

function setupPanduan_(ss) {
  var sh = getOrCreate_(ss, SHEET_PANDUAN, 2);
  sh.clear();
  var lines = [
    ["Panduan singkat"],
    [""],
    ["1. Semua jawaban masuk otomatis ke tab Jawaban. Satu baris = satu orang yang mengirim."],
    ["2. Kolom Catatan (header biru) bebas diisi tim untuk menandai jawaban."],
    ["3. Mencari atau menyaring: klik ikon filter di header kolom."],
    ["4. Kolom teknis (Perangkat sampai ID Perangkat) terlipat. Klik tombol + di atas kolom untuk membukanya."],
    ["5. Pilihan ganda disimpan dalam satu sel, dipisah koma. Hitungan per opsi ada di tab Ringkasan."],
    ["6. Mengunduh data: File > Download > CSV atau Excel."],
    ["7. JANGAN mengganti nama tab, mengubah teks header, atau menghapus kolom. Menambah kolom baru di paling kanan boleh."],
    ["8. JANGAN membagikan isi Script Properties (SECRET) ke siapa pun."],
    ["9. Kolom Relevan Proker Sosmas dan Media Informasi Disukai ada di kanan kolom teknis. Jawaban yang masuk sebelum pertanyaan ini ditambahkan memang kosong di dua kolom tersebut."],
  ];
  sh.getRange(1, 1, lines.length, 1).setValues(lines);
  sh.getRange("A1").setFontSize(16).setFontWeight("bold");
  sh.setColumnWidth(1, 900);
  sh.getRange(1, 1, lines.length, 1).setWrap(true);
}

/* ------------------------------------------------------------------ */
/* Tes manual dari editor                                              */
/* ------------------------------------------------------------------ */

/** Pilih fungsi ini lalu Run: menambah satu baris contoh di tab Jawaban. Hapus barisnya setelah dicek. */
function testSubmit() {
  var res = submit_({
    Nama: "TES - hapus baris ini",
    Fakultas: "FASILKOM",
    Angkatan: "2024",
    "Penting Sosmas (1-5)": 4,
    "Tertarik Ikut (1-5)": 5,
    "Jenis Kegiatan Menarik": "DONASI, SEMINAR",
    "Isu Sosial Diikuti": "PENDIDIKAN",
    "Tahu Sosmas BEM UI (1-5)": 3,
    "Proker Diketahui": "",
    "Relevan Proker Sosmas (1-5)": 4,
    "Media Informasi Disukai": "INFOGRAFIS, REELS",
    Perangkat: "Desktop",
    Sumber: "tes",
    Medium: "",
    Kampanye: "",
    Referrer: "",
    Halaman: "/",
    "ID Perangkat": "tes-" + Date.now(),
  });
  console.log(JSON.stringify(res));
}
