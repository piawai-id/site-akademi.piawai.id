// akademi.data.js - skema tabel Akademi. Isi data dimuat dari API oleh api.js.
var datasetVersi = "2026-12-29a";

var dataset = {
  pengguna: _T("nama|email|peran:option:mahasiswa,dosen,admin|slug|bio:textarea|profil:option:Privat,Publik|email_publik|telepon|website|instagram|facebook|x|linkedin|youtube|tiktok|github|terima_pesan:option:Ya,Tidak", []),

  kursus: _T("kode|nama|slug|pengguna_id:ref:pengguna|deskripsi:textarea|lulus:number|durasi:number|status:option:Draf,Terbit|periode:option:Semester Ganjil 2026/2027,Semester Genap 2026/2027,Semester Ganjil 2027/2028,Semester Genap 2027/2028", []),

  materi: _T("kursus_id:ref:kursus|nama|urut:number|isi:textarea|pdf|youtube", []),

  soal: _T("kursus_id:ref:kursus|nama|a|b|c|d|kunci:option:A,B,C,D|pdf|youtube", []),

  peserta: _T("pengguna_id:ref:pengguna|kursus_id:ref:kursus|tgl:date|selesai|nilai:number|status:option:Belajar,Lulus", []),

  sertifikat: _T("nomor|nama|pengguna_id:ref:pengguna|kursus_id:ref:kursus|tgl:date|nilai:number|status:option:Berlaku,Dicabut", []),

  pesan: _T("pengirim_id:ref:pengguna|penerima_id:ref:pengguna|nama|isi:textarea|tgl:date|jam|status:option:Belum dibaca,Dibaca", []),

  delegasi: _T("pengguna_id:ref:pengguna|izin:option:Pengguna,Peserta,Kursus,Soal,Sertifikat|sampai:date", []),

  // ditulis {tipe, data} karena _T mengosongkan kolom keterangan
  unduhan: {"tipe": [
    {"id": "id", "nama": "hidden", "arr": "", "info": "", "perlu": "0"},
    {"id": "nama", "nama": "text", "arr": "", "info": "", "perlu": "1"},
    {"id": "jenis", "nama": "option", "arr": "Template,Latar,Panduan", "info": "", "perlu": "0"},
    {"id": "berkas", "nama": "text", "arr": "", "info": "", "perlu": "1"},
    {"id": "keterangan", "nama": "textarea", "arr": "", "info": "", "perlu": "0"}
  ], "data": []}
};
