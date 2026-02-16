// ============================================================
// PDDikti API Response Types
// ============================================================

/** Generic search result from /pencarian endpoints */
export interface SearchResultPT {
  id: string;
  kode: string;
  nama_singkat: string;
  nama: string;
}

export interface SearchResultMhs {
  id: string;
  nama: string;
  nim: string;
  nama_pt: string;
  nama_prodi: string;
  sinkatan_pt: string;
}

export interface SearchResultDosen {
  id: string;
  nama: string;
  nidn: string;
  nama_pt: string;
  nama_prodi: string;
  sinkatan_pt: string;
}

export interface SearchResultProdi {
  id: string;
  nama: string;
  jenjang: string;
  nama_pt: string;
  akreditasi: string;
}

export type SearchResult =
  | SearchResultPT
  | SearchResultMhs
  | SearchResultDosen
  | SearchResultProdi;

/** Student detail from /detail/mhs/{id} */
export interface MahasiswaDetail {
  id: string; // internal id (registrasi)
  nim: string;
  nama: string;
  jenis_kelamin: string;
  jenis_daftar: string;
  status_saat_ini: string;
  nama_pt: string;
  kode_pt: string;
  kode_prodi: string;
  prodi: string; // was nama_prodi
  jenjang: string;
  tanggal_masuk: string;
  id_pt: string;
  id_sms: string;
  mulai_semester?: string; // Optional fallback
}

export interface RiwayatStatusKuliah {
  id_smt: string;
  sks_smt: number;
  nm_stat_mhs: string; // Aktif, Cuti, dll
  ips: number;
  ipk: number;
  sks_total: number;
}

export interface RiwayatStudi {
  kode_mk: string;
  nm_mk: string;
  sks_mk: number;
  id_smt: string;
  nilai_huruf: string;
  nilai_indeks: number;
}

/** Lecturer profile from /dosen/profile/{id} */
export interface DosenProfile {
  id: string;
  id_sdm: string; // Internal ID for fetching portfolio items (research, teaching, etc.)
  nama_dosen: string;
  nidn?: string;
  nip?: string;
  jenis_kelamin: string;
  jabatan_akademik: string;
  pendidikan_tertinggi: string;
  status_ikatan_kerja: string;
  status_keaktifan?: string; // Some endpoints return this
  status_aktivitas?: string; // Some endpoints return this instead
  nama_pt: string;
  nama_prodi: string;
}

/** Lecturer portfolio items */
export interface DosenPenelitian {
  id_sdm: string;
  judul_kegiatan: string;
  tahun_kegiatan: number;
  sumber_dana?: string;
  jenis_kegiatan?: string;
}

export interface DosenPengabdian {
  id_sdm: string;
  judul_kegiatan: string;
  tahun_kegiatan: number;
  sumber_dana?: string;
  jenis_kegiatan?: string;
}

export interface DosenKarya {
  id_sdm: string;
  judul_kegiatan: string;
  tahun_kegiatan: number;
  jenis_kegiatan: string;
}

export interface DosenPaten {
  id_sdm: string;
  judul_kegiatan: string;
  tahun_kegiatan: number;
  jenis_kegiatan: string;
}

export interface DosenTeachingHistory {
  id_sdm: string;
  nama_matkul: string;
  kode_matkul: string;
  nama_kelas: string;
  nama_semester: string;
  nama_pt?: string;
}

export interface DosenBimbingan {
  id: string;
  judul: string;
  jenis_bimbingan: string; // Skripsi, Tesis, Disertasi
  program_studi: string;
  th_akad: string;
  nm_mhs: string; // Nama Mahasiswa
}

export interface DosenPengujian {
  id: string;
  jenis_pengujian: string; // Skripsi, Tesis, Disertasi
  program_studi: string;
  th_akad: string;
  nm_mhs: string; // Nama Mahasiswa
  peran: string; // Ketua Penguji, Anggota Penguji
}

export interface DosenStudyHistory {
  id_sdm: string;
  nama_pt: string;
  gelar_akademik: string;
  singkatan_gelar?: string;
  nama_prodi: string;
  tahun_masuk?: number;
  tahun_lulus: number;
  jenjang: string;
}

/** University detail from /pt/detail/{id} */
export interface PTDetail {
  id_sp?: string;
  kode_pt: string;
  nama_pt: string;
  nm_singkat: string;
  kelompok: string;
  pembina: string;
  alamat: string;
  kab_kota_pt: string;
  provinsi_pt: string;
  kecamatan_pt: string;
  kode_pos: string;
  no_tel: string;
  no_fax: string;
  email: string;
  website: string;
  tgl_berdiri_pt: string;
  tgl_sk_pendirian_sp: string;
  sk_pendirian_sp: string;
  akreditasi_pt: string;
  status_pt: string;
  status_akreditasi: string;
  lintang_pt: number;
  bujur_pt: number;
}

/** PT statistics */
export interface PTMahasiswaStats {
  tahun: string;
  jumlah_mahasiswa_baru: number;
  jumlah_mahasiswa_lulus: number;
}

/** Program studi detail from /prodi/detail/{id} */
export interface ProdiDetail {
  id_sms: string; // ID Prodi
  id_sp: string; // ID PT
  kode_prodi: string;
  nama_prodi: string;
  jenj_didik: string;
  akreditasi: string;
  status: string;
  tgl_berdiri: string;
  nama_pt: string;
  kode_pt: string;
  kel_bidang: string;
  alamat: string;
  no_tel: string;
  no_fax: string;
  website: string;
  email: string;
  provinsi: string;
  kab_kota: string;
  kecamatan: string;
  lintang: number;
  bujur: number;
}

export interface ProdiDesc {
  id: string;
  deskripsi: string;
  visi: string;
  misi: string;
}

/** Stat book data (generic structure for chart data) */
export interface StatBookItem {
  nama: string;
  jumlah: number;
  [key: string]: string | number;
}

/** Count responses */
export interface CountResponse {
  jumlah: number;
}


export interface ProdiCostRange {
  id_sms: string;
  nama_prodi: string;
  range_biaya_kuliah: string;
}

export interface ProdiHomebaseDosen {
  id_sdm: string;
  nama_dosen: string;
  semester: string; // e.g., "2025/2026 Genap"
  pendidikan: string;
  nidn: string;
  nuptk: string;
  status_aktif: string;
  status_pegawai: string;
  ikatan_kerja: string;
}

export interface ProdiStudentLecturerStat {
  jumlah_mahasiswa: number;
  jumlah_dosen: number;
  jumlah_dosen_ajar: number;
  semester: string; // e.g., "2025/2026 Genap"
}


export interface PTCostRange {
  id_sp: string;
  nama_pt: string;
  range_biaya_kuliah: string;
}

export interface PTProdiStat {
  id_sms: string;
  kode_prodi: string;
  nama_prodi: string;
  akreditasi: string;
  jenjang_prodi: string;
  status_prodi: string;
  jumlah_dosen_nidn: number;
  jumlah_dosen_nidk: number;
  jumlah_dosen: number;
  jumlah_dosen_ajar: number;
  jumlah_mahasiswa: number;
  rasio: string;
  indikator_kelengkapan_data: number;
}

export interface PTMahasiswaSummary {
  id_sp: string;
  kode_pt: string;
  mean_jumlah_lulus: number;
  mean_jumlah_baru: number;
}

export interface PTWaktuStudi {
  id_sp: string;
  jenjang: string;
  mean_masa_studi: number;
}

/** Search type enum */
export type SearchType = "all" | "mhs" | "dosen" | "pt" | "prodi";
