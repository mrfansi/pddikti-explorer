# Dokumentasi API PDDikti (Unofficial)

Ini adalah dokumentasi tidak resmi untuk API PDDikti (Pangkalan Data Pendidikan Tinggi) yang digunakan oleh website [pddikti.kemdiktisaintek.go.id](https://pddikti.kemdiktisaintek.go.id).

## Konfigurasi Dasar

Semua request ke API ini memerlukan headers khusus agar diterima oleh server. API ini dilindungi oleh pengecekan `Origin`, `Referer`, dan `X-User-IP`.

- **Base URL**: `https://api-pddikti.kemdiktisaintek.go.id`
- **Tipe Request**: `HTTPS GET`
- **Response Format**: `JSON`

### Headers Wajib

Agar request tidak ditolak (`401 Unauthorized` atau `403 Forbidden`), Anda wajib menyertakan headers berikut:

| Header         | Value                                    | Deskripsi                                                                     |
| -------------- | ---------------------------------------- | ----------------------------------------------------------------------------- |
| `Content-Type` | `application/json`                       | Tipe konten.                                                                  |
| `Origin`       | `https://pddikti.kemdiktisaintek.go.id`  | Menandakan request berasal dari domain resmi.                                 |
| `Referer`      | `https://pddikti.kemdiktisaintek.go.id/` | URL pengacu.                                                                  |
| `X-User-IP`    | `[IP PUBLIC ANDA]`                       | **Penting**: Harus diisi dengan Public IP dari client yang melakukan request. |
| `User-Agent`   | `Mozilla/5.0...`                         | Standar User Agent browser modern.                                            |

### Contoh Request (cURL)

```bash
curl "https://api-pddikti.kemdiktisaintek.go.id/pencarian/pt/ugm" \
  -H "Origin: https://pddikti.kemdiktisaintek.go.id" \
  -H "Referer: https://pddikti.kemdiktisaintek.go.id/" \
  -H "X-User-IP: 103.47.132.29" \
  -H "Content-Type: application/json"
```

---

## Daftar Endpoint

### 1. Pencarian (Search)

Digunakan untuk mencari data umum berdasarkan kata kunci.

| Endpoint                     | Parameter                  | Deskripsi                              |
| ---------------------------- | -------------------------- | -------------------------------------- |
| `/pencarian/all/{keyword}`   | `keyword`: Query pencarian | Global search (Dosen, Mhs, PT, Prodi). |
| `/pencarian/mhs/{keyword}`   | `keyword`: Nama/NIM        | Mencari spesifik data mahasiswa.       |
| `/pencarian/dosen/{keyword}` | `keyword`: Nama/NIDN       | Mencari spesifik data dosen.           |
| `/pencarian/pt/{keyword}`    | `keyword`: Nama Kampus     | Mencari Perguruan Tinggi (PT).         |
| `/pencarian/prodi/{keyword}` | `keyword`: Nama Prodi      | Mencari Program Studi.                 |

**Contoh Response Pencarian PT:**

```json
[
  {
    "id": "6SV1rOU...",
    "kode": "001001",
    "nama_singkat": "UGM",
    "nama": "UNIVERSITAS GADJAH MADA"
  }
]
```

---

### 2. Data Mahasiswa

Detail lengkap mahasiswa berdasarkan ID (didapat dari hasil pencarian).

| Endpoint                  | Deskripsi                                                             |
| ------------------------- | --------------------------------------------------------------------- |
| `/detail/mhs/{id}`        | Mengambil biodata lengkap, status masuk, prodi, dan kampus mahasiswa. |
| `/mahasiswa/count-active` | Mengambil total jumlah mahasiswa aktif se-Indonesia.                  |

**Keterangan Field Response:**

- `id`: ID unik mahasiswa.
- `nim`: Nomor Induk Mahasiswa.
- `nama`: Nama lengkap.
- `jenis_daftar`: Jalur masuk (`Peserta didik baru`, `Pindahan`).
- `status_saat_ini`: Status terakhir (`Lulus`, `Aktif`, `Cuti`, `Keluar`, `DO`).

---

### 3. Data Dosen

Informasi profil dosen, riwayat pengajaran, dan tridharma.

| Endpoint                            | Deskripsi                                                 |
| ----------------------------------- | --------------------------------------------------------- |
| `/dosen/profile/{id}`               | Biodata, NIDN, jabatan akademik, dan status ikatan kerja. |
| `/dosen/portofolio/penelitian/{id}` | Riwayat penelitian dosen.                                 |
| `/dosen/portofolio/pengabdian/{id}` | Riwayat pengabdian masyarakat.                            |
| `/dosen/portofolio/karya/{id}`      | Riwayat karya ilmiah/publikasi.                           |
| `/dosen/portofolio/paten/{id}`      | Hak paten yang dimiliki.                                  |
| `/dosen/teaching-history/{id}`      | Riwayat mata kuliah yang diajar per semester.             |
| `/dosen/study-history/{id}`         | Riwayat pendidikan formal dosen (S1, S2, S3).             |
| `/dosen/count-active`               | Total jumlah dosen aktif nasional.                        |

---

### 4. Perguruan Tinggi (University)

Informasi detail kampus, daftar prodi, dan statistik institusi.

| Endpoint                     | Deskripsi                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `/detail/pt/{id}`            | Profil utama, alamat, akreditasi, dan kontak kampus.                         |
| `/pt/prodi/{id}/{tahun}`     | Daftar prodi di kampus pada tahun/semester tertentu (contoh tahun: `20241`). |
| `/pt/mahasiswa/{id}`         | Statistik jumlah mahasiswa (baru & lulus) per tahun.                         |
| `/pt/jumlah-dosen/{id}`      | Jumlah total dosen di kampus tersebut.                                       |
| `/pt/jumlah-mahasiswa/{id}`  | Jumlah total mahasiswa aktif di kampus tersebut.                             |
| `/pt/jumlah-prodi/{id}`      | Jumlah program studi yang tersedia.                                          |
| `/pt/waktu-studi/{id}`       | Rata-rata masa studi lulusan.                                                |
| `/pt/graduation-rate/{id}`   | Persentase tingkat kelulusan.                                                |
| `/pt/rasio/{id}`             | Rasio jumlah dosen berbanding mahasiswa.                                     |
| `/pt/cost-range/{id}`        | Estimasi range biaya kuliah (jika data tersedia).                            |
| `/pt/logo/{id}`              | Mendapatkan file gambar logo kampus (return binary/url).                     |
| `/pt/sarpras-file-name/{id}` | Nama file dokumen sarana prasarana.                                          |
| `/pt/name-histories/{id}`    | Riwayat perubahan nama perguruan tinggi.                                     |
| `/pt/count`                  | Total jumlah perguruan tinggi terdaftar.                                     |

---

### 5. Program Studi (Study Program)

Informasi spesifik mengenai jurusan/prodi.

| Endpoint                             | Deskripsi                                                |
| ------------------------------------ | -------------------------------------------------------- |
| `/prodi/detail/{id}`                 | Detail prodi, status akreditasi, dan jenjang pendidikan. |
| `/prodi/desc/{id}`                   | Deskripsi kurikulum, visi, misi, dan kompetensi lulusan. |
| `/prodi/num-students-lecturers/{id}` | Statistik jumlah real-time dosen dan mahasiswa di prodi. |
| `/prodi/daya-tampung/{id}`           | Informasi kuota/daya tampung penerimaan baru.            |
| `/prodi/rasio-dosen-mahasiswa/{id}`  | Rasio spesifik dosen:mahasiswa di prodi ini.             |
| `/prodi/biaya-kuliah/{id}`           | Informasi rincian biaya kuliah (jika ada).               |
| `/prodi/name-histories/{id}`         | Riwayat perubahan nama program studi.                    |
| `/prodi/count`                       | Total jumlah program studi nasional.                     |

---

### 6. Statistik & Visualisasi (Stat Book)

Endpoint untuk mengambil data agregat nasional yang biasa digunakan untuk dashboard chart.

**Statistik Umum:**
| Endpoint | Data |
| --- | --- |
| `/stat-book/mahasiswa-status` | Sebaran status mahasiswa (Aktif, Cuti, DO, Lulus). |
| `/stat-book/mahasiswa-jenjang` | Sebaran mahasiswa berdasarkan jenjang (S1, D3, dll). |
| `/stat-book/mahasiswa-jenis-kelamin`| Rasio Gender Mahasiswa. |
| `/stat-book/dosen-keaktifan` | Chart status keaktifan dosen nasional. |
| `/stat-book/dosen-jenjang` | Sebaran kualifikasi pendidikan dosen (S2, S3). |
| `/stat-book/dosen-ikatan` | Status ikatan kerja dosen (Tetap, Tidak Tetap). |
| `/stat-book/dosen-jenis-kelamin` | Rasio Gender Dosen. |

**Statistik Berdasarkan Kategori:**
| Endpoint | Data |
| --- | --- |
| `/stat-book/pt-bentuk` | Sebaran bentuk PT (Universitas, Institut, Sekolah Tinggi). |
| `/stat-book/pt-akreditasi` | Statistik tingkat akreditasi institusi (A, B, Unggul). |
| `/stat-book/pt-kelompok-pembina` | Grouping berdasarkan pembina (Kemdikbud, Kemenag, dll). |
| `/stat-book/prodi-jenjang` | Statistik jenjang program studi. |
| `/stat-book/prodi-akreditasi` | Statistik akreditasi program studi. |
| `/stat-book/prodi-bidang-ilmu` | Sebaran prodi berdasarkan rumpun ilmu (Teknik, Sosial, dll). |

### 7. Lain-lain

| Endpoint                  | Deskripsi                                        |
| ------------------------- | ------------------------------------------------ |
| `/v1/font-awesome/v5/pin` | Resource icon/pin map.                           |
| `/pt/locations`           | Data lokasi/koordinat kampus untuk peta sebaran. |

---

## Catatan Implementasi

1.  **Format ID**: ID yang digunakan dalam parameter URL (seperti `{id}`) biasanya adalah string panjang hasil enkripsi (mirip base64) yang didapatkan dari respons endpoint pencarian (`/pencarian/...`). Jangan gunakan ID/Kode angka biasa (seperti NPSN/NIDN) secara langsung di endpoint detail.
2.  **Format Tahun/Semester**: Parameter `{tahun}` biasanya menggunakan format 5 digit. 4 digit pertama tahun, 1 digit terakhir semester.
    - `1` = Ganjil
    - `2` = Genap
    - `3` = Pendek
    - Contoh: `20231` (Ganjil 2023), `20232` (Genap 2023).

## Contoh Python Script (Requests)

```python
import requests

def get_pddikti_data(endpoint):
    base_url = "https://api-pddikti.kemdiktisaintek.go.id"

    # Tips: Gunakan layanan seperti ipify untuk mendapatkan public IP dinamis
    my_ip = requests.get('https://api.ipify.org').text

    headers = {
        "Origin": "https://pddikti.kemdiktisaintek.go.id",
        "Referer": "https://pddikti.kemdiktisaintek.go.id/",
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        "X-User-IP": my_ip,
        "Content-Type": "application/json"
    }

    response = requests.get(f"{base_url}{endpoint}", headers=headers)
    return response.json()

# Contoh Penggunaan
# 1. Cari Kampus
ugm = get_pddikti_data("/pencarian/pt/ugm")
print(ugm)

# 2. Ambil detail jika ada hasil
if ugm:
    id_kampus = ugm[0]['id']
    detail = get_pddikti_data(f"/detail/pt/{id_kampus}")
    print(detail)
```
