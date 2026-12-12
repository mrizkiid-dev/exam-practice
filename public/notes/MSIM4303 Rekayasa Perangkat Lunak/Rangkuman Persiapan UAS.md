# Rangkuman Lengkap Persiapan UAS: Rekayasa Perangkat Lunak (MSIM4303)

Dokumen ini merupakan rangkuman terpadu dari kisi-kisi **Tugas 1, 2, dan 3** serta **Modul Teori Utama RPL (MSIM4303)**, dilengkapi panduan kilat dan visualisasi **Mermaid Diagram** (**UML, DFD, dan Rich Picture**) untuk persiapan cepat menjelang ujian.

---

## Modul 1: Konsep Dasar RPL, SDLC & Kualitas (Tugas 1 & Modul Teori)

### 1. Pentingnya Tahapan RPL yang Terstruktur
* **Mengapa Diperlukan?**
  * Menjamin kualitas perangkat lunak (minim *bug* dan sesuai kebutuhan *user*).
  * Mengontrol biaya dan waktu pengerjaan agar tidak membengkak (*overbudget* & *delay*).
  * Memudahkan kolaborasi tim dan pemeliharaan sistem (*maintenance*) di masa depan.
* **Dampak Jika Diabaikan:**
  * Terjadi *scope creep* (fitur melebar tanpa kendali), pembengkakan biaya, keterlambatan rilis, sistem sering *error*, hingga proyek gagal total karena tidak dipakai *user*.
* **Contoh Kasus Nyata:**
  * **Gagal:** *Healthcare.gov* (2013) — peluncuran terburu-buru tanpa pengujian beban (*stress testing*) dan integrasi yang matang menyebabkan situs lumpuh saat hari pertama diluncurkan.
  * **Berhasil:** *Sistem Perbankan Digital / KAI Access* — menerapkan tahapan analisis, pengujian keamanan berlapis, dan rilis bertahap sehingga mampu menangani jutaan transaksi secara stabil.

### 2. Perbandingan Model SDLC
* **Agile / Scrum (Cocok saat spesifikasi sering berubah — Tugas 1 No. 3):**
  * **Alasan:** Bersifat iteratif dan inkremental (*Sprint* 1–4 minggu) sehingga fleksibel menerima perubahan kebutuhan klien kapan saja.
  * **Cara Menjaga Proyek Tetap Terkendali:** Menerapkan *Product Backlog* (skala prioritas fitur), *Daily Standup*, *Sprint Review* (demo rutin ke klien untuk validasi), dan pembatasan perubahan di tengah *Sprint* yang sedang berjalan.
* **Spiral vs. Waterfall (Modul Teori):**
  * **Waterfall:** Sekuensial linier (fase harus selesai berurutan). Cocok untuk proyek kecil/menengah dengan kebutuhan yang sudah pasti dan stabil sejak awal.
  * **Spiral:** Menggabungkan *prototyping* iteratif dengan **analisis risiko** di setiap putaran (*loop*). Cocok untuk proyek berskala besar, kompleks, berisiko tinggi, dan menggunakan teknologi baru.

### 3. Analisis Kebutuhan Sistem Informasi Akademik (SIAKAD)
* **Perspektif Mahasiswa:**
  1. Pengisian KRS online (memilih mata kuliah sesuai jadwal/kuota).
  2. Melihat KHS dan transkrip nilai (memantau IPK).
  3. Melihat jadwal kuliah dan ujian.
  4. Cek status pembayaran UKT/SPP.
  5. Unduh materi kuliah & unggah tugas.
* **Perspektif Dosen:**
  1. Input dan ubah nilai mahasiswa.
  2. Kelola presensi/kehadiran kelas.
  3. Melihat jadwal mengajar & daftar mahasiswa perwalian.
  4. Validasi/ACC KRS mahasiswa bimbingan.
  5. Unggah RPS dan materi perkuliahan.
* **Perspektif Administrasi Universitas:**
  1. Manajemen data master (mahasiswa, dosen, kurikulum, mata kuliah).
  2. Penjadwalan ruang kelas dan waktu kuliah otomatis/terpusat.
  3. Rekapitulasi dan verifikasi status pembayaran mahasiswa.
  4. Pencetakan laporan akademik & pelaporan data ke PDDikti.
  5. Manajemen hak akses pengguna (*role management*).
* **Pengaruh terhadap Kinerja Sistem:** Kebutuhan yang terdefinisi jelas mencegah duplikasi data, mempercepat pelayanan akademik, dan menjaga integritas data antar bagian.

### 4. Software Quality Assurance (SQA)
6 sasaran pragmatis SQA yang wajib diingat:
1. **Conformance to Requirements:** Sesuai spesifikasi kebutuhan (*SRS*).
2. **Reliability:** Andal, beroperasi stabil tanpa *crash*.
3. **Efficiency:** Optimal dalam penggunaan CPU, memori, dan waktu respons.
4. **Security:** Aman dari akses tidak sah dan kebocoran data.
5. **Maintainability:** Kode modular & terdokumentasi sehingga mudah diperbaiki/dikembangkan.
6. **Change Control:** Pengendalian perubahan kebutuhan/kode agar tidak merusak fungsi yang sudah berjalan.

---

## Modul 2: Analisis Kebutuhan & Pemodelan UML (Tugas 2)

### 1. Kebutuhan Fungsional vs. Non-Fungsional (Studi Kasus Marketplace)
* **Kebutuhan Fungsional (Apa yang sistem lakukan):**
  1. Registrasi dan autentikasi akun pengguna.
  2. Pencarian produk dan manajemen keranjang belanja.
  3. Pembuatan pesanan dan penyimpanan transaksi ke database.
  4. Integrasi pembayaran online & verifikasi status otomatis dengan sistem perbankan.
  5. Notifikasi pesanan ke penjual dan pembaruan nomor resi pengiriman.
  6. Fitur ulasan (*review*) produk serta pengajuan *refund*/komplain.
* **Kebutuhan Non-Fungsional (Kualitas & batasan sistem):**
  1. **Security:** Enkripsi data transaksi dan autentikasi aman (*HTTPS/SSL*).
  2. **Performance / Scalability:** Waktu respons halaman maksimal 2 detik dan mampu menampung ribuan transaksi bersamaan (*flash sale*).
  3. **Availability:** Sistem tersedia 99,9% (*uptime*) selama 24/7.
* **Dampak Jika Tidak Terpenuhi:** Jika *Security* diabaikan, data kartu/akun pengguna bocor sehingga merusak reputasi dan kepercayaan pelanggan secara fatal.

### 2. Evaluasi Penggunaan Diagram & Perluasan Sistem
* **Apakah Semua Diagram UML Wajib Dibuat?**
  * **Tidak selalu.** Pemilihan diagram bergantung pada skala, kompleksitas proyek, dan kebutuhan komunikasi tim. Namun, untuk sistem transaksi kompleks seperti *marketplace*, **Use Case, Activity, dan Sequence** sangat disarankan karena saling melengkapi (fungsi, alur bisnis, dan urutan teknis).
* **Diagram Tambahan untuk Fitur Refund Otomatis:**
  * **State Machine Diagram (Statechart Diagram):** Berfungsi memodelkan perubahan status (*state*) objek pesanan/refund akibat pemicu (*event*), misalnya: `Menunggu Pembayaran` $\rightarrow$ `Diproses` $\rightarrow$ `Dikirim` $\rightarrow$ `Diajukan Refund` $\rightarrow$ `Verifikasi Otomatis` $\rightarrow$ `Refund Selesai / Ditolak`.

---

## Modul 3: Rich Picture & Manajemen Proyek (Tugas 3 & Modul Teori)

### 1. Rich Picture vs. Diagram UML
* **Pentingnya Rich Picture:** Memahami situasi masalah yang kompleks dan tidak terstruktur (*Soft Systems Methodology*), termasuk aspek budaya organisasi, emosi, dan konflik antar manusia sebelum masuk ke desain teknis.
* **Perbedaan dengan UML:**
  * **Rich Picture:** Notasi bebas/kartun (informal), menonjolkan aktor, emosi/kekhawatiran, serta konflik non-teknis.
  * **UML:** Notasi standar baku (formal), fokus pada struktur teknis, alur logika, dan arsitektur perangkat lunak.
* **5 Tantangan Implementasi Sistem Rekam Medis Elektronik (RME) RS:**
  1. **Resistensi Pengguna:** Tenaga medis senior terbiasa mencatat manual di kertas.
  2. **Keamanan & Privasi Data:** Risiko kebocoran rekam medis rahasia pasien.
  3. **Interoperabilitas:** Sulitnya integrasi data antar unit (Poli, Lab, Farmasi, Kasir, BPJS).
  4. **Kesiapan Infrastruktur:** Koneksi jaringan tidak stabil atau kurangnya perangkat komputer.
  5. **Beban Kerja Awal:** Waktu input data digital terasa lebih lambat di masa transisi.

### 2. Manajemen Proyek Perangkat Lunak
* **Penentuan Kebutuhan:** Wawancara *stakeholder*, observasi proses bisnis, kuesioner, dan pembuatan *prototype* untuk validasi awal.
* **Klasifikasi Risiko & Mitigasi:**
  1. **Risiko Proyek (*Project Risk*):** Jadwal molor / *developer* kunci keluar $\rightarrow$ *Mitigasi:* Terapkan metodologi Agile, *buffer time*, dan dokumentasi kode bersama.
  2. **Risiko Teknis (*Technical Risk*):** Kegagalan integrasi API *payment gateway* / server *down* $\rightarrow$ *Mitigasi:* Lakukan *Proof of Concept (PoC)* dan *load testing* sejak dini.
  3. **Risiko Bisnis (*Business Risk*):** *Scope creep* (perubahan kebijakan mendadak) / produk sepi peminat $\rightarrow$ *Mitigasi:* Rilis produk minimum (*MVP*) lebih dulu dan lakukan riset pasar.
* **Metode Pendanaan Startup:** *Bootstrapping* (dana pribadi pendiri), *Angel Investor* / *Venture Capital (VC)*, *Crowdfunding*, dan Inkubator Bisnis / Hibah.
* **Evaluasi & Metrik Keberhasilan:**
  * *Schedule Variance* (ketepatan waktu), *Cost Variance* (kesesuaian anggaran), *Defect Density* (jumlah *bug* per modul), dan *User Satisfaction / UAT Pass Rate*.
* **Dokumentasi Proyek & Perbedaan Utama:**
  * **Tahap Perencanaan & Analisis:** *Project Charter*, Dokumen *SRS (Software Requirements Specification)*.
  * **Tahap Desain & Implementasi:** *SDD (Software Design Document)*, Dokumentasi API & Kode Sumber.
  * **Tahap Pengujian & Rilis:** *Test Plan & Test Report*, *User Manual*.
  * **Perbedaan Functional Description vs. Introductory Manual:**
    * *Functional Description:* Dokumen teknis berisi spesifikasi arsitektur, alur logika, dan struktur data untuk **developer/analis**.
    * *Introductory Manual:* Panduan pengenalan langkah demi langkah (*step-by-step*) berbahasa sederhana untuk **pengguna akhir (*end-user*) pemula**.
* **Peran Stakeholder Utama:**
  * **Sponsor:** Penyandang dana, penentu visi bisnis, dan pemberi persetujuan ruang lingkup serta anggaran.
  * **User:** Pengguna langsung sistem yang mendefinisikan kebutuhan operasional dan melakukan uji coba (*UAT*).
  * **Maintainer:** Tim teknis yang merawat sistem pasca-rilis (perbaikan *bug*, adaptasi sistem, dan pembaruan fitur).

---

## Panduan Kilat & Visualisasi Diagram (Mermaid)

Gunakan kerangka alur di bawah ini sebagai acuan menggambar di lembar ujian nanti.

### 1. Use Case Diagram (Fokus: *Siapa melakukan Apa*)
* **Aturan:** Aktor di luar kotak sistem; Use Case berbentuk oval di dalam kotak sistem dan diawali **kata kerja**.
* **Relasi:** `<<include>>` untuk syarat wajib; `<<extend>>` untuk fitur opsional.

```mermaid
flowchart LR
    Pelanggan(["👤 Pelanggan"])
    Penjual(["👤 Penjual"])
    Bank(["🏛️ Sistem Bank"])
    Admin(["👤 Admin"])

    subgraph Sistem_Marketplace ["Sistem Marketplace Digital"]
        UC1(["Registrasi & Login"])
        UC2(["Buat Pesanan"])
        UC3(["Proses Pembayaran"])
        UC4(["Proses Pengiriman & Resi"])
        UC5(["Ajukan Refund / Komplain"])
    end

    Pelanggan --> UC1
    Pelanggan --> UC2
    UC2 -.->|"&lt;&lt;include&gt;&gt;"| UC1
    UC2 -.->|"&lt;&lt;include&gt;&gt;"| UC3
    UC3 --> Bank

    Penjual --> UC4
    UC5 -.->|"&lt;&lt;extend&gt;&gt;"| UC4
    Pelanggan --> UC5
    UC5 --> Admin
```

---

### 2. Activity Diagram dengan Swimlane (Fokus: *Alur Kerja & Percabangan*)
* **Aturan:** Gunakan kolom pembagian peran (*Swimlane*), mulai dari titik awal, gunakan belah ketupat untuk keputusan (`[Ya]` / `[Tidak]`), dan akhiri di titik selesai.

```mermaid
flowchart TD
    subgraph Pelanggan
        Start((Mulai)) --> Pesan["Pilih Produk & Buat Pesanan"]
        Selesai((Selesai))
    end

    subgraph Sistem_Bank ["Sistem & Bank"]
        Pesan --> CekBayar["Verifikasi Pembayaran"]
        CekBayar --> Valid{"Pembayaran Valid?"}
        Valid -- "Tidak" --> Batal["Batalkan Pesanan"]
        Batal --> Selesai
        Valid -- "Ya" --> Diproses["Ubah Status: Diproses"]
    end

    subgraph Penjual
        Diproses --> Kirim["Kemas Barang & Input No. Resi"]
        Kirim --> Terima["Pesanan Diterima Pelanggan"]
        Terima --> Selesai
    end
```

---

### 3. Sequence Diagram (Fokus: *Urutan Komunikasi & Waktu*)
* **Aturan:** Objek berjejer horizontal dari kiri ke kanan; waktu berjalan vertikal dari atas ke bawah. Panah penuh (`->>`) untuk permintaan maju, panah putus-putus (`-->>`) untuk balasan hasil.

```mermaid
sequenceDiagram
    actor Pelanggan
    participant Marketplace as Sistem Marketplace
    participant Bank as Sistem Perbankan
    actor Penjual

    Pelanggan->>Marketplace: 1. Checkout Pesanan
    Marketplace->>Bank: 2. Kirim Permintaan Verifikasi Bayar
    Bank-->>Marketplace: 3. Konfirmasi Pembayaran Valid
    Marketplace->>Penjual: 4. Kirim Notifikasi Pesanan Baru
    Penjual-->>Marketplace: 5. Input Nomor Resi Pengiriman
    Marketplace-->>Pelanggan: 6. Kirim Info Nomor Resi
```

---

### 4. Rich Picture (Fokus: *Gambaran Besar, Emosi & Konflik Nyata*)
* **Aturan:** Bebas (bukan UML), wajib memuat **aktor**, **alur interaksi**, **kekhawatiran/pikiran aktor**, serta **simbol konflik/risiko** (pedang bersilang / petir).

```mermaid
flowchart TD
    Pasien(["🤒 Pasien<br/>💭 'Antrean pendaftaran masih lama'"])
    Dokter(["👨‍⚕️ Dokter<br/>💭 'Input data digital butuh waktu'"])
    Perawat(["👩‍⚕️ Perawat Senior<br/>💭 'Lebih nyaman pakai kertas'"])
    Apoteker(["💊 Apoteker"])
    Admin(["💼 Administrasi / Kasir"])
    Server[("🖥️ Server RME Terpusat")]

    Pasien -- "1. Daftar Berobat" --> Server
    Dokter -- "2. Isi Rekam Medis & Diagnosis" --> Server
    Server -- "3. Teruskan Resep Digital" --> Apoteker
    Server -- "4. Data Rincian Biaya" --> Admin

    Konflik{{"⚔️ KONFLIK / RESISTENSI<br/>Staf Senior vs Tim IT"}}
    Risiko{{"⚡ RISIKO TEKNIS<br/>Kebocoran Data & Interoperabilitas"}}

    Perawat -.- Konflik
    Konflik -.- Server
    Risiko -.- Server
```

---

### 5. Data Flow Diagram — DFD Level 0 & Level 1 (Modul Teori)
* **Aturan Penting:**
  * **Kotak:** Entitas Luar (*External Entity*).
  * **Lingkaran:** Proses (`0.0` di Level 0; `1.0`, `2.0`, `3.0` di Level 1).
  * **Tabung/Garis Sejajar:** *Data Store* (`D1`, `D2`) — **hanya muncul di Level 1, dilarang di Level 0**.
  * **Panah:** Wajib berisi **nama data** (kata benda), bukan kata kerja aktivitas.

#### A. Context Diagram (DFD Level 0)
```mermaid
flowchart LR
    Anggota["Anggota Perpustakaan"]
    Petugas["Petugas Perpustakaan"]
    Sistem(("0.0<br/>Sistem Informasi<br/>Perpustakaan"))

    Anggota -- "Data Login, Kata Kunci, Data Pinjam" --> Sistem
    Sistem -- "Info Katalog, Status Pinjam" --> Anggota

    Petugas -- "Data Buku, Data Verifikasi" --> Sistem
    Sistem -- "Data Transaksi, Laporan Bulanan" --> Petugas
```

#### B. DFD Level 1
```mermaid
flowchart TD
    Anggota["Anggota"]
    Petugas["Petugas"]

    P1(("1.0<br/>Manajemen<br/>Data Buku"))
    P2(("2.0<br/>Pencarian &<br/>Peminjaman"))
    P3(("3.0<br/>Verifikasi &<br/>Pelaporan"))

    D1[("D1: Data Buku")]
    D2[("D2: Data Transaksi")]

    Petugas -- "Data Buku Baru/Update" --> P1
    P1 -- "Record Buku" --> D1

    Anggota -- "Kata Kunci & Request Pinjam" --> P2
    D1 -- "Info Katalog Buku" --> P2
    P2 -- "Status & Riwayat Pinjam" --> Anggota
    P2 -- "Record Peminjaman" --> D2

    Petugas -- "Data Verifikasi" --> P3
    D2 -- "Data Transaksi" --> P3
    P3 -- "Update Status Kembali" --> D2
    P3 -- "Laporan Bulanan" --> Petugas
```