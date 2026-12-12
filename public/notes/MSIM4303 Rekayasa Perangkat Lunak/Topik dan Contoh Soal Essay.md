# Topik, Pembahasan Lengkap & Contoh Diagram Essay RPL - UT (MSIM4303)

Dokumen ini merupakan versi lengkap (v2) dari latihan soal essay mata kuliah **Rekayasa Perangkat Lunak (MSIM4303)** Universitas Terbuka (UT), dilengkapi dengan **jawaban uraian lengkap** serta **contoh pemodelan diagram (DFD dan UML)** dalam format teks/Mermaid.

---

## 1. Siklus Hidup & Metode Pengembangan Perangkat Lunak (SDLC)

### Soal
Jelaskan kelebihan dan kekurangan metode **Spiral** dibandingkan metode **Waterfall**, serta analisis kapan metode Spiral lebih tepat digunakan dalam sebuah proyek pengembangan perangkat lunak!

### Jawaban Lengkap
Metode **Waterfall** dan **Spiral** memiliki pendekatan yang berbeda dalam mengelola siklus hidup pengembangan perangkat lunak (*SDLC*). *Waterfall* menggunakan pendekatan sekuensial linier di mana setiap fase (analisis, desain, implementasi, pengujian, pemeliharaan) harus selesai sebelum melanjutkan ke fase berikutnya. Sebaliknya, *Spiral* menggabungkan sifat iteratif dari *prototyping* dengan aspek sistematis dari *Waterfall*, serta menambahkan elemen kunci berupa **analisis risiko** di setiap putaran (*loop*).

* **Kelebihan Metode Spiral dibandingkan Waterfall:**
  1. **Mitigasi Risiko Lebih Awal:** Setiap iterasi diawali dengan identifikasi dan evaluasi risiko, sehingga potensi kegagalan teknis maupun bisnis dapat dicegah sejak dini.
  2. **Fleksibel terhadap Perubahan:** Perubahan kebutuhan pengguna dapat diakomodasi pada putaran berikutnya tanpa harus merombak keseluruhan proyek dari awal seperti pada *Waterfall*.
  3. **Keterlibatan Pengguna Berkelanjutan:** Pengguna dapat melihat dan mengevaluasi *prototype* pada setiap akhir siklus sehingga hasil akhir lebih sesuai harapan.

* **Kekurangan Metode Spiral dibandingkan Waterfall:**
  1. **Biaya dan Waktu Lebih Besar:** Proses iterasi berulang dan evaluasi risiko yang mendalam membuat estimasi anggaran dan jadwal sering kali membengkak dibandingkan *Waterfall* yang lebih terprediksi.
  2. **Kompleksitas Manajemen:** Membutuhkan keahlian khusus dalam manajemen dan penilaian risiko; jika analisis risiko gagal, proyek tetap berisiko tinggi.
  3. **Kurang Cocok untuk Proyek Kecil:** Struktur yang kompleks menjadi tidak efisien jika diterapkan pada sistem berskala kecil atau sederhana.

* **Analisis Penggunaan yang Tepat:**
  Metode Spiral lebih tepat digunakan pada **proyek perangkat lunak berskala besar, kompleks, dan memiliki tingkat risiko tinggi**, terutama ketika kebutuhan pengguna belum dapat didefinisikan secara lengkap di awal proyek atau melibatkan teknologi baru yang belum teruji.

---

## 2. Jaminan Kualitas Perangkat Lunak (Software Quality Assurance / SQA)

### Soal
Sebutkan dan jelaskan sasaran pragmatis dari aktivitas **Software Quality Assurance (SQA)** dalam pengembangan perangkat lunak!

### Jawaban Lengkap
**Software Quality Assurance (SQA)** adalah serangkaian aktivitas terencana dan sistematis yang diterapkan di seluruh proses rekayasa perangkat lunak untuk menjamin bahwa produk yang dihasilkan memenuhi standar kualitas yang ditetapkan. Sasaran pragmatis dari SQA meliputi:

1. **Kepatuhan terhadap Spesifikasi (*Conformance to Requirements*):** Memastikan perangkat lunak yang dibangun benar-benar memenuhi seluruh kebutuhan fungsional dan non-fungsional yang tercantum dalam dokumen spesifikasi kebutuhan (*SRS*).
2. **Keandalan (*Reliability*):** Menjamin perangkat lunak mampu beroperasi secara konsisten tanpa mengalami kegagalan (*crash* atau *error*) dalam kondisi operasional normal pada jangka waktu tertentu.
3. **Efisiensi dan Performa (*Efficiency*):** Memastikan perangkat lunak menggunakan sumber daya komputasi (CPU, memori, penyimpanan, dan *bandwidth*) secara optimal serta memberikan waktu respons yang cepat.
4. **Keamanan (*Security*):** Melindungi sistem dan data dari akses tidak sah, kebocoran informasi, maupun serangan siber melalui penerapan kontrol autentikasi dan otorisasi yang tepat.
5. **Kemudahan Pemeliharaan (*Maintainability*):** Memastikan kode program tersusun rapi, modular, dan didukung dokumentasi teknis yang memadai sehingga mudah diperbaiki apabila ditemukan *bug* atau perlu dikembangkan di kemudian hari.
6. **Manajemen Perubahan (*Change Control*):** Mengendalikan setiap permintaan perubahan kebutuhan atau kode agar terukur dampaknya dan tidak merusak fungsi sistem yang sudah berjalan stabil.

---

## 3. Dokumentasi Perangkat Lunak

### Soal
Analisislah perbedaan mendasar antara dokumen **Functional Description** (Deskripsi Fungsi) dan **Introductory Manual** (Petunjuk Pengenalan) dalam dokumentasi perangkat lunak!

### Jawaban Lengkap
Dalam rekayasa perangkat lunak, dokumentasi dibagi menjadi dokumentasi sistem (untuk pengembang/pemelihara) dan dokumentasi pengguna (untuk *end-user*). Perbedaan mendasar antara **Functional Description** dan **Introductory Manual** dapat dianalisis dari tiga aspek utama:

| Aspek Pembanding | Functional Description (Deskripsi Fungsi) | Introductory Manual (Petunjuk Pengenalan) |
| :--- | :--- | :--- |
| **Tujuan Utama** | Menjelaskan spesifikasi teknis, arsitektur sistem, alur logika proses, aturan bisnis, serta batasan kemampuan perangkat lunak secara rinci. | Memberikan gambaran umum kegunaan perangkat lunak dan panduan dasar agar pengguna baru dapat segera mulai mengoperasikannya. |
| **Target Pembaca** | Tim teknis, analis sistem, pengembang (*developer*), tim penguji (*QA*), dan tim pemeliharaan (*maintainer*). | Pengguna akhir (*end-user*) pemula, operator, maupun pemangku kepentingan non-teknis. |
| **Kedalaman & Gaya Bahasa** | Sangat teknis dan mendalam; memuat struktur data, antarmuka modul, diagram alir, serta spesifikasi *input-output* menggunakan terminologi teknis RPL. | Ringkas, praktis, dan non-teknis; menggunakan bahasa sehari-hari yang mudah dipahami disertai ilustrasi langkah demi langkah (*step-by-step*). |

---

## 4. Studi Kasus & Pemodelan Sistem (Contoh Diagram DFD & UML)

### Soal
Sebuah perpustakaan kampus ingin membangun **Sistem Informasi Perpustakaan Berbasis Web**. Anggota dapat mencari katalog buku, meminjam buku secara daring, dan melihat riwayat peminjaman. Petugas perpustakaan dapat mengelola data buku, memverifikasi peminjaman dan pengembalian, serta mencetak laporan bulanan.

Berdasarkan studi kasus tersebut:
1. Identifikasi aktor dan *Use Case* utama, lalu gambarkan **Use Case Diagram**-nya!
2. Gambarkan **Context Diagram (DFD Level 0)** dan **DFD Level 1** untuk sistem tersebut!

### Jawaban Lengkap

#### A. Identifikasi Aktor & Use Case
* **Aktor 1: Anggota Perpustakaan**
  * *Use Case:* Login, Mencari Katalog Buku, Mengajukan Peminjaman Buku, Melihat Riwayat Peminjaman.
* **Aktor 2: Petugas Perpustakaan (Admin)**
  * *Use Case:* Login, Mengelola Data Buku (CRUD), Memverifikasi Peminjaman & Pengembalian, Mencetak Laporan Bulanan.

#### B. Contoh Use Case Diagram (Mermaid)
```mermaid
flowchart LR
    Anggota(["👤 Anggota Perpustakaan"])
    Petugas(["👤 Petugas Perpustakaan"])

    subgraph Sistem_Perpustakaan ["Sistem Informasi Perpustakaan Web"]
        UC1(["Login"])
        UC2(["Mencari Katalog Buku"])
        UC3(["Mengajukan Peminjaman Buku"])
        UC4(["Melihat Riwayat Peminjaman"])
        UC5(["Mengelola Data Buku"])
        UC6(["Memverifikasi Peminjaman & Pengembalian"])
        UC7(["Mencetak Laporan Bulanan"])
    end

    Anggota --> UC1
    Anggota --> UC2
    Anggota --> UC3
    Anggota --> UC4

    Petugas --> UC1
    Petugas --> UC5
    Petugas --> UC6
    Petugas --> UC7
```

#### C. Contoh Context Diagram / DFD Level 0 (Mermaid)
```mermaid
flowchart LR
    Anggota["Anggota Perpustakaan"]
    Petugas["Petugas Perpustakaan"]
    Sistem(("0.0<br/>Sistem Informasi<br/>Perpustakaan Web"))

    Anggota -- "Data Login, Kata Kunci Pencarian,<br/>Pengajuan Pinjam" --> Sistem
    Sistem -- "Info Katalog, Status Peminjaman,<br/>Riwayat Pinjam" --> Anggota

    Petugas -- "Data Login, Data Buku Baru/Update,<br/>Verifikasi Transaksi" --> Sistem
    Sistem -- "Data Transaksi Masuk,<br/>Laporan Bulanan" --> Petugas
```

#### D. Contoh DFD Level 1 (Mermaid)
```mermaid
flowchart TD
    Anggota["Anggota"]
    Petugas["Petugas"]

    P1(("1.0<br/>Autentikasi &<br/>Manajemen Buku"))
    P2(("2.0<br/>Pencarian &<br/>Peminjaman Buku"))
    P3(("3.0<br/>Verifikasi &<br/>Pelaporan"))

    D1[("D1: Data Buku")]
    D2[("D2: Data Transaksi")]

    Petugas -- "Data Buku" --> P1
    P1 -- "Simpan/Update Buku" --> D1

    Anggota -- "Kata Kunci & Request Pinjam" --> P2
    D1 -- "Info Katalog" --> P2
    P2 -- "Status & Riwayat" --> Anggota
    P2 -- "Catat Peminjaman" --> D2

    Petugas -- "Input Verifikasi" --> P3
    D2 -- "Data Transaksi" --> P3
    P3 -- "Update Status Pinjam/Kembali" --> D2
    P3 -- "Laporan Bulanan" --> Petugas
```

---

## 5. Manajemen Proyek & Risiko Perangkat Lunak

### Soal
Jelaskan jenis-jenis risiko yang umum terjadi dalam proyek pengembangan perangkat lunak beserta contoh konkretnya, serta uraikan peran **Sponsor**, **User**, dan **Maintainer** dalam siklus perangkat lunak!

### Jawaban Lengkap

#### A. Jenis-Jenis Risiko Perangkat Lunak
1. **Risiko Proyek (*Project Risks*):** Risiko yang mengancam rencana jadwal, anggaran, dan alokasi sumber daya proyek.
   * *Contoh:* Anggota tim pengembang utama mengundurkan diri di tengah proyek sehingga jadwal rilis mundur 3 minggu.
2. **Risiko Teknis (*Technical Risks*):** Risiko yang mengancam kualitas dan ketepatan waktu implementasi perangkat lunak akibat masalah teknologi, desain, atau antarmuka.
   * *Contoh:* Teknologi *framework* baru yang dipilih tidak kompatibel dengan layanan API pihak ketiga yang wajib diintegrasikan.
3. **Risiko Bisnis (*Business Risks*):** Risiko yang mengancam kelayakan produk perangkat lunak secara komersial maupun operasional bagi organisasi.
   * *Contoh:* Terjadi perubahan kebijakan manajemen secara mendadak (*scope creep*) sehingga fitur yang sedang dibangun tidak lagi sesuai kebutuhan bisnis.

#### B. Peran Pemangku Kepentingan (*Stakeholders*)
1. **Sponsor:** Pihak atau manajemen tingkat atas yang mendanai proyek, menetapkan visi serta tujuan bisnis utama, dan memiliki wewenang menyetujui ruang lingkup, anggaran, serta jadwal proyek.
2. **User (Pengguna):** Individu atau kelompok yang akan mengoperasikan perangkat lunak secara langsung dalam aktivitas sehari-hari. Perannya meliputi mendefinisikan kebutuhan fungsional, menguji kemudahan penggunaan (*usability*), dan memberikan umpan balik selama pengembangan.
3. **Maintainer (Pemelihara):** Tim teknis yang bertanggung jawab menjaga keberlangsungan sistem setelah perangkat lunak dirilis ke lingkungan produksi, termasuk melakukan perbaikan *bug* (*corrective maintenance*), penyesuaian lingkungan (*adaptive maintenance*), dan penambahan fitur (*perfective maintenance*).
