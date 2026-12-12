# Kumpulan Soal dan Jawaban Lengkap Tugas Tutorial 1, 2, dan 3
**Mata Kuliah:** Rekayasa Perangkat Lunak (MSIM4303)

---

# TUGAS TUTORIAL 1

## Soal 1 (Skor Maksimal: 30)
> Dalam pengembangan perangkat lunak, tahapan rekayasa yang baik sangat penting untuk keberhasilan proyek.
> Jelaskan mengapa tahapan rekayasa perangkat lunak yang terstruktur diperlukan dan apa dampaknya jika tahapan tersebut diabaikan? Berikan contoh nyata dari proyek perangkat lunak yang berhasil atau gagal akibat perencanaan yang baik atau buruk.

### Jawaban:
1. **Mengapa Tahapan Rekayasa Perangkat Lunak (SDLC) yang Terstruktur Diperlukan?**
   * **Menjamin Kualitas Produk:** Setiap tahapan memiliki titik evaluasi (*quality gate*), mulai dari analisis kebutuhan hingga pengujian (*testing*), sehingga meminimalkan kesalahan logika maupun *bug* saat dirilis.
   * **Pengendalian Biaya dan Waktu:** Perencanaan yang terstruktur memungkinkan estimasi anggaran, sumber daya manusia, dan jadwal pengerjaan (*timeline*) dilakukan secara terukur.
   * **Kesesuaian dengan Kebutuhan Pengguna:** Tahap *requirement engineering* memastikan tim pengembang membangun fitur yang benar-benar dibutuhkan oleh klien, bukan sekadar asumsi tim teknis.
   * **Kemudahan Pemeliharaan (*Maintainability*):** Dokumentasi yang dihasilkan pada setiap fase memudahkan tim pengembang di masa depan untuk memperbaiki *bug* atau menambahkan fitur baru.

2. **Dampak Jika Tahapan Terstruktur Diabaikan:**
   * **Pembengkakan Biaya (*Overbudget*) dan Keterlambatan (*Delay*):** Tanpa perencanaan yang jelas, tim sering melakukan pekerjaan ulang (*rework*) akibat salah paham mengenai spesifikasi sistem.
   * ***Scope Creep*:** Penambahan fitur secara tidak terkendali di tengah pengembangan karena tidak adanya batasan ruang lingkup yang disepakati sejak awal.
   * **Kegagalan Sistem / Tidak Terpakai (*User Rejection*):** Perangkat lunak sering mengalami *crash*, lambat, atau memiliki alur yang membingungkan sehingga ditolak oleh pengguna akhir.

3. **Contoh Nyata Proyek Perangkat Lunak:**
   * **Contoh Proyek Gagal Akibat Perencanaan & Pengujian Buruk — *Healthcare.gov* (Amerika Serikat, 2013):**
     Portal layanan asuransi kesehatan nasional ini mengalami kegagalan total pada hari pertama peluncuran. Penyebab utamanya adalah manajemen proyek yang terburu-buru, kurangnya koordinasi antar kontraktor, perubahan spesifikasi di menit akhir, serta diabaikannya tahap pengujian beban (*stress testing*) secara terpadu. Akibatnya, sistem lumpuh saat diakses ratusan ribu pengguna bersamaan dan biaya perbaikan membengkak hingga ratusan juta dolar.
   * **Contoh Proyek Berhasil Akibat Rekayasa Terstruktur — *KAI Access* (PT Kereta Api Indonesia):**
     Transformasi sistem pemesanan tiket kereta api di Indonesia berhasil karena melewati tahapan analisis kebutuhan pengguna yang matang, perancangan arsitektur *server* yang mampu menangani lonjakan trafik (*scalability* saat musim mudik), serta pengujian keamanan dan integrasi *payment gateway* secara bertahap.

---

## Soal 2 (Skor Maksimal: 40)
> Anda sedang mengembangkan sistem informasi akademik untuk universitas.
> Identifikasi minimal 5 kebutuhan utama sistem berdasarkan perspektif: (1) Mahasiswa, (2) Dosen, dan (3) Administrasi Universitas.
> Jelaskan mengapa kebutuhan tersebut penting dan bagaimana pengaruhnya terhadap kinerja sistem secara keseluruhan.

### Jawaban:

### A. Identifikasi Kebutuhan Utama Berdasarkan Perspektif Pengguna

1. **Perspektif Mahasiswa:**
   * **Pengisian Kartu Rencana Studi (KRS) Online:** Memilih mata kuliah yang ditawarkan pada semester aktif sesuai dengan batas SKS dan kuota kelas.
   * **Melihat Kartu Hasil Studi (KHS) & Transkrip Nilai:** Memantau nilai per mata kuliah, Indeks Prestasi Semester (IPS), dan Indeks Prestasi Kumulatif (IPK) secara *real-time*.
   * **Akses Jadwal Kuliah dan Ujian:** Melihat informasi ruang kelas, jam perkuliahan, dosen pengampu, serta jadwal UTS/UAS.
   * **Informasi Status Pembayaran (UKT/SPP):** Mengecek tagihan kuliah, riwayat pembayaran, dan status aktif perkuliahan.
   * **Akses Materi Kuliah & Pengumpulan Tugas (*E-Learning* Terintegrasi):** Mengunduh modul/RPS yang diunggah dosen dan mengumpulkan tugas secara daring.

2. **Perspektif Dosen:**
   * **Input dan Pengelolaan Nilai Mahasiswa:** Memasukkan komponen nilai (tugas, kuis, UTS, UAS) yang otomatis terkonversi menjadi nilai huruf.
   * **Pengelolaan Presensi Perkuliahan:** Mencatat kehadiran mahasiswa pada setiap pertemuan secara digital.
   * **Validasi / Persetujuan (ACC) KRS Mahasiswa Perwalian:** Memeriksa dan menyetujui rencana studi mahasiswa bimbingan akademik.
   * **Melihat Jadwal Mengajar dan Daftar Peserta Kelas:** Memantau jadwal mengajar pribadi serta mengunduh daftar hadir mahasiswa.
   * **Unggah Rencana Pembelajaran Semester (RPS) & Materi:** Mendistribusikan bahan ajar kepada mahasiswa yang mengambil kelasnya.

3. **Perspektif Administrasi Universitas:**
   * **Manajemen Data Master Akademik:** Mengelola data induk mahasiswa, dosen, program studi, kurikulum, dan katalog mata kuliah.
   * **Penjadwalan Kuliah dan Penggunaan Ruangan:** Mengatur jadwal perkuliahan agar tidak terjadi bentrok ruang kelas maupun jadwal dosen.
   * **Verifikasi dan Rekapitulasi Pembayaran Mahasiswa:** Memantau status pelunasan biaya pendidikan sebagai syarat aktivasi pengisian KRS.
   * **Pelaporan Akademik & Integrasi PDDikti:** Menghasilkan laporan statistik kelulusan, rasio dosen-mahasiswa, serta ekspor data untuk pelaporan ke kementerian.
   * **Manajemen Hak Akses Pengguna (*Role-Based Access Control*):** Mengatur otorisasi akun untuk mahasiswa, dosen, kaprodi, dan staf administrasi.

### B. Mengapa Kebutuhan Tersebut Penting dan Pengaruhnya terhadap Kinerja Sistem
* **Pentingnya Kebutuhan:** Ketiga perspektif tersebut membentuk satu siklus bisnis akademik yang saling bergantung. Tanpa kebutuhan administrasi (penjadwalan & data master), dosen tidak memiliki kelas untuk diampu; tanpa kebutuhan dosen (validasi KRS & input nilai), mahasiswa tidak dapat melanjutkan studi maupun melihat KHS.
* **Pengaruh terhadap Kinerja Sistem Secara Keseluruhan:**
  * **Integritas dan Konsistensi Data:** Data disimpan secara terpusat sehingga menghilangkan duplikasi pencatatan manual antar fakultas dan bagian keuangan.
  * **Efisiensi Operasional:** Proses krusial seperti masa pengisian KRS dan yudisium berjalan jauh lebih cepat tanpa antrean fisik.
  * **Keandalan (*Reliability*) & Skalabilitas:** Pemetaan kebutuhan sejak awal membantu arsitek sistem menyiapkan kapasitas *server* khusus pada periode trafik tinggi (seperti awal semester saat pengisian KRS massal).

---

## Soal 3 (Skor Maksimal: 30)
> Dalam suatu proyek sistem informasi rumah sakit, klien kesulitan mendefinisikan kebutuhan mereka secara detail dan sering mengubah spesifikasi selama pengembangan. Model pengembangan perangkat lunak apa yang paling sesuai untuk menangani kondisi ini? Jelaskan alasan pemilihan model tersebut dan bagaimana cara Anda memastikan proyek tetap berjalan dengan baik meskipun spesifikasi sering berubah.

### Jawaban:
1. **Model Pengembangan yang Paling Sesuai:**
   Model pengembangan yang paling tepat adalah **Agile Development** (khususnya kerangka kerja **Scrum**).

2. **Alasan Pemilihan Model Agile / Scrum:**
   * **Sifat Iteratif dan Inkremental:** Pengembangan dibagi menjadi siklus pendek (*Sprint*, berdurasi 1–4 minggu). Setiap akhir *Sprint* menghasilkan bagian perangkat lunak yang sudah berfungsi (*working software*), sehingga staf rumah sakit (dokter, perawat, administrasi) dapat langsung melihat dan mencobanya tanpa menunggu sistem selesai 100%.
   * **Adaptif terhadap Perubahan:** Agile menyambut perubahan kebutuhan bahkan di tahap lanjut pengembangan. Jika klien mengubah alur registrasi pasien atau format rekam medis, perubahan tersebut dapat dimasukkan ke dalam daftar prioritas siklus berikutnya tanpa merombak keseluruhan proyek dari nol.
   * **Kolaborasi Intensif dengan Klien:** Klien dilibatkan secara rutin untuk memberikan umpan balik sehingga ketidaktahuan klien di awal proyek dapat terjawab seiring berjalannya waktu.

3. **Cara Memastikan Proyek Tetap Berjalan dengan Baik Meskipun Spesifikasi Berubah:**
   * **Mengelola *Product Backlog* Berdasarkan Prioritas:** Mencatat seluruh permintaan fitur dalam *Product Backlog* dan mengurutkannya berdasarkan tingkat urgensi operasional rumah sakit (misal: modul IGD dan Pendaftaran Pasien didahulukan sebelum modul pelaporan manajemen).
   * **Membekukan Perubahan di Tengah *Sprint* (*Sprint Scope Freeze*):** Perubahan spesifikasi baru hanya boleh dimasukkan ke *Sprint* berikutnya, bukan saat *Sprint* sedang berjalan, agar tim pengembang tetap fokus menyelesaikan target mingguan.
   * **Melakukan *Sprint Review* Secara Rutin:** Mengadakan demo aplikasi setiap akhir *Sprint* bersama perwakilan pihak rumah sakit untuk memvalidasi hasil kerja secara langsung.
   * **Komunikasi Harian (*Daily Standup*):** Melakukan sinkronisasi singkat (15 menit) setiap hari untuk mendeteksi hambatan teknis maupun miskomunikasi sejak dini.

---
---

# TUGAS TUTORIAL 2

## Soal 1 (Skor Maksimal: 40)
> Sebuah marketplace digital ingin mengembangkan sistem untuk menangani proses pembelian online secara otomatis. Berikut adalah proses bisnisnya:
> 1. Pelanggan harus melakukan registrasi akun sebelum dapat membeli produk. Setelah mendaftar, data pelanggan disimpan dalam sistem.
> 2. Pelanggan dapat memilih produk dari berbagai penjual, menambahkan ke keranjang belanja, dan melakukan pemesanan. Informasi pesanan akan disimpan dalam database transaksi.
> 3. Pembayaran dilakukan secara online melalui payment gateway, yang kemudian diverifikasi oleh sistem perbankan sebelum status pesanan berubah menjadi "Diproses".
> 4. Penjual menerima notifikasi pesanan dan memproses pengiriman. Setelah pesanan dikirim, pelanggan mendapatkan nomor resi.
> 5. Jika pesanan selesai, pelanggan bisa memberikan review produk. Jika ada kendala, pelanggan dapat mengajukan refund atau komplain kepada admin.
>
> **Tugas:** Berdasarkan skenario di atas, lakukan analisis kebutuhan sistem dengan mengidentifikasi kebutuhan fungsional dan non-fungsional untuk sistem marketplace ini:
> 1. Identifikasi minimal 5 kebutuhan fungsional yang harus dimiliki oleh sistem marketplace ini.
> 2. Sebutkan minimal 3 kebutuhan non-fungsional yang penting untuk sistem ini.
> 3. Analisis dampak jika salah satu kebutuhan tersebut tidak terpenuhi.

### Jawaban:

1. **Kebutuhan Fungsional Sistem Marketplace:**
   * **Manajemen Akun & Autentikasi:** Sistem harus menyediakan fitur registrasi akun baru bagi pelanggan serta fitur *login* sebelum pelanggan dapat melakukan transaksi pembelian.
   * **Manajemen Katalog & Keranjang Belanja:** Sistem harus memungkinkan pelanggan mencari/memilih produk dari berbagai penjual, menyimpannya ke dalam keranjang belanja, dan membuat pesanan (*checkout*) yang tersimpan ke database transaksi.
   * **Integrasi Pembayaran & Verifikasi Otomatis:** Sistem harus terhubung dengan *payment gateway* dan sistem perbankan untuk memproses pembayaran daring serta memperbarui status pesanan secara otomatis menjadi `"Diproses"` setelah pembayaran terverifikasi.
   * **Notifikasi Pesanan & Pelacakan Pengiriman:** Sistem harus mengirimkan notifikasi pesanan masuk kepada penjual dan menyediakan fitur input serta tampilan nomor resi pengiriman bagi pelanggan.
   * **Fitur Ulasan (*Review*) & Pengajuan *Refund*/Komplain:** Sistem harus menyediakan form ulasan produk setelah pesanan selesai, serta fitur pengajuan *refund* atau komplain yang diteruskan kepada admin apabila terjadi kendala.

2. **Kebutuhan Non-Fungsional Sistem Marketplace:**
   * **Keamanan (*Security*):** Sistem wajib menerapkan enkripsi data (protokol HTTPS/TLS) untuk melindungi informasi pribadi pelanggan dan kredensial transaksi pembayaran dari peretasan.
   * **Kinerja & Skalabilitas (*Performance & Scalability*):** Sistem harus mampu merespons permintaan pengguna dengan waktu muat (*response time*) di bawah 2 detik dan sanggup menangani lonjakan ribuan transaksi secara bersamaan (misalnya saat promo tanggal kembar).
   * **Ketersediaan (*Availability*):** Sistem harus dapat diakses selama 24 jam sehari, 7 hari seminggu dengan tingkat *uptime* minimal 99,9%.

3. **Analisis Dampak Jika Salah Satu Kebutuhan Tidak Terpenuhi:**
   * **Skenario: Kebutuhan Non-Fungsional Keamanan (*Security*) Tidak Terpenuhi.**
   * **Dampak:** Data sensitif pengguna (kata sandi, alamat rumah, riwayat transaksi) berisiko dicuri pihak tidak bertanggung jawab. Selain itu, celah keamanan pada komunikasi *payment gateway* dapat dimanfaatkan untuk memanipulasi status pembayaran (pesanan berubah menjadi `"Diproses"` tanpa pembayaran sah). Akibatnya, perusahaan akan mengalami kerugian finansial langsung, terkena sanksi hukum perlindungan data pribadi, dan kehilangan kepercayaan pelanggan secara permanen.

---

## Soal 2 (Skor Maksimal: 40)
> Berdasarkan studi kasus pada soal No.1, buatlah:
> 1. Diagram Use Case yang menggambarkan semua aktor dan interaksi dalam sistem.
> 2. Diagram Aktivitas yang menunjukkan alur kerja utama dari pemesanan hingga pengiriman.
> 3. Diagram Sequence untuk menjelaskan komunikasi antara pelanggan, marketplace, penjual, dan sistem perbankan saat transaksi berlangsung.

### Jawaban:

#### 1. Use Case Diagram Sistem Marketplace
```mermaid
flowchart LR
    Pelanggan(["👤 Pelanggan"])
    Penjual(["👤 Penjual"])
    Bank(["🏛️ Sistem Perbankan /<br/>Payment Gateway"])
    Admin(["👤 Admin"])

    subgraph Sistem_Marketplace ["Sistem Marketplace Digital"]
        UC1(["Registrasi & Login"])
        UC2(["Pilih Produk & Tambah Keranjang"])
        UC3(["Buat Pesanan (Checkout)"])
        UC4(["Proses & Verifikasi Pembayaran"])
        UC5(["Proses Pengiriman & Input Resi"])
        UC6(["Beri Review Produk"])
        UC7(["Ajukan Refund / Komplain"])
    end

    Pelanggan --> UC1
    Pelanggan --> UC2
    Pelanggan --> UC3
    UC3 -.->|"&lt;&lt;include&gt;&gt;"| UC1
    UC3 -.->|"&lt;&lt;include&gt;&gt;"| UC4
    UC4 --> Bank

    Penjual --> UC5
    Pelanggan --> UC6
    Pelanggan --> UC7
    UC7 -.->|"&lt;&lt;extend&gt;&gt;"| UC6
    UC7 --> Admin
```

#### 2. Activity Diagram (Alur Kerja Pemesanan hingga Pengiriman)
```mermaid
flowchart TD
    subgraph Pelanggan
        Start((Mulai)) --> Pilih["Pilih Produk & Masukkan Keranjang"]
        Pilih --> Checkout["Buat Pesanan (Checkout)"]
        Checkout --> Bayar["Lakukan Pembayaran Online"]
        Terima["Terima Barang & Nomor Resi"] --> Kendala{"Ada Kendala?"}
        Kendala -- "Tidak" --> Review["Beri Review Produk"]
        Kendala -- "Ya" --> Refund["Ajukan Refund / Komplain"]
        Review --> Selesai((Selesai))
        Refund --> Selesai
    end

    subgraph Sistem_Marketplace_Bank ["Sistem Marketplace & Perbankan"]
        Bayar --> Verif["Verifikasi Pembayaran via Bank"]
        Verif --> Valid{"Pembayaran Valid?"}
        Valid -- "Tidak" --> Batal["Status: Dibatalkan"]
        Batal --> Selesai
        Valid -- "Ya" --> Diproses["Ubah Status: Diproses & Kirim Notifikasi"]
    end

    subgraph Penjual
        Diproses --> Kemas["Terima Notifikasi & Kemas Produk"]
        Kemas --> Kirim["Kirim Barang & Input Nomor Resi"]
        Kirim --> Terima
    end
```

#### 3. Sequence Diagram (Komunikasi Transaksi)
```mermaid
sequenceDiagram
    actor Pelanggan
    participant Marketplace as Sistem Marketplace
    participant Bank as Sistem Perbankan
    actor Penjual

    Pelanggan->>Marketplace: 1. Kirim Data Pesanan (Checkout)
    activate Marketplace
    Marketplace->>Marketplace: 2. Simpan Data Transaksi
    Marketplace->>Bank: 3. Kirim Permintaan Pembayaran
    activate Bank
    Bank-->>Marketplace: 4. Verifikasi Pembayaran Berhasil
    deactivate Bank

    Marketplace->>Marketplace: 5. Ubah Status Pesanan ("Diproses")
    Marketplace->>Penjual: 6. Kirim Notifikasi Pesanan Baru
    activate Penjual
    Penjual-->>Marketplace: 7. Input Nomor Resi Pengiriman
    deactivate Penjual

    Marketplace-->>Pelanggan: 8. Kirim Informasi Nomor Resi
    deactivate Marketplace
```

---

## Soal 3 (Skor Maksimal: 20)
> Tidak semua proyek perangkat lunak membutuhkan seluruh diagram UML.
> 1. Menurut Anda, dalam proyek marketplace ini, apakah perlu menggunakan semua diagram yang telah Anda buat? Jelaskan alasannya!
> 2. Bagaimana jika sistem ini diperluas dengan fitur refund otomatis? Diagram tambahan apa yang mungkin diperlukan? Jelaskan fungsinya!

### Jawaban:
1. **Apakah Perlu Menggunakan Semua Diagram yang Telah Dibuat?**
   * **Ya, dalam proyek marketplace ini ketiga diagram tersebut (Use Case, Activity, dan Sequence) sangat diperlukan**, meskipun tidak semua 14 jenis diagram UML harus dibuat.
   * **Alasannya:** Sistem marketplace melibatkan banyak aktor (Pelanggan, Penjual, Admin) dan integrasi sistem eksternal (Payment Gateway/Perbankan) dengan alur transaksi yang sensitif terhadap status dan waktu. Ketiga diagram tersebut memiliki peran yang saling melengkapi dan tidak saling menggantikan:
     * **Use Case Diagram** menyamakan pemahaman ruang lingkup fitur antara tim bisnis dan pengembang.
     * **Activity Diagram** memastikan alur proses bisnis dan percabangan kondisi (pembayaran gagal/berhasil, komplain/selesai) tidak ada yang terlewat.
     * **Sequence Diagram** menjadi acuan teknis bagi *programmer* dalam membangun integrasi API antara sistem marketplace dan perbankan secara kronologis.

2. **Diagram Tambahan untuk Fitur Refund Otomatis & Fungsinya:**
   * **Diagram Tambahan:** **State Machine Diagram (Statechart Diagram)**.
   * **Fungsinya:** Fitur *refund* otomatis melibatkan perubahan status objek transaksi yang kompleks berdasarkan kondisi tertentu (pemicu/*event*). *State Machine Diagram* berfungsi memetakan seluruh siklus hidup status pesanan/pengajuan dana secara presisi agar tidak terjadi kesalahan logika pencairan dana—misalnya transisi dari status `Pesanan Dikirim` $\rightarrow$ `Diajukan Refund` $\rightarrow$ `Pengecekan Syarat Otomatis` $\rightarrow$ `Disetujui (Dana Dikembalikan)` atau `Ditolak (Dana Diteruskan ke Penjual)`.

---
---

# TUGAS TUTORIAL 3

## Soal 1: Analisis Rich Picture dalam Sistem Kesehatan Digital (Skor Maksimal: 40)
> a) Jelaskan pentingnya Rich Picture dalam memahami sistem informasi yang kompleks. Apa perbedaannya dengan diagram UML biasa?
> b) Bayangkan Anda sedang mengembangkan sistem rekam medis elektronik di sebuah rumah sakit. Identifikasi 5 tantangan utama yang dapat muncul dalam implementasi sistem ini (misalnya, resistensi pengguna, keamanan data, interoperabilitas, dll.).
> c) Buatlah Rich Picture yang menggambarkan bagaimana sistem rekam medis berinteraksi dengan berbagai pihak (dokter, perawat, pasien, apoteker, bagian administrasi, dll.) serta bagaimana tantangan-tantangan tersebut mempengaruhi sistem.

### Jawaban:

#### a) Pentingnya Rich Picture dan Perbedaannya dengan Diagram UML
* **Pentingnya Rich Picture:** *Rich Picture* (bagian dari *Soft Systems Methodology*) sangat penting pada tahap awal analisis sistem yang kompleks karena membantu analis melihat permasalahan secara holistik—tidak hanya dari sisi aliran data teknis, tetapi juga budaya kerja, hubungan antarmanusia, ketakutan/kekhawatiran pengguna, serta konflik kepentingan di lapangan.
* **Perbedaan dengan Diagram UML:**

| Aspek | Rich Picture | Diagram UML |
| :--- | :--- | :--- |
| **Sifat & Notasi** | Informal, bebas (*free-form*), menggunakan sketsa/ikon visual seperti komik. | Formal, memiliki aturan simbol dan sintaks standar internasional yang ketat. |
| **Fokus Utama** | Gambaran besar situasi, emosi manusia, budaya organisasi, dan konflik non-teknis. | Struktur teknis perangkat lunak, alur logika proses, kelas data, dan arsitektur sistem. |
| **Tujuan Penggunaan** | Menyamakan persepsi dengan pemangku kepentingan non-teknis dan menemukan akar masalah organisasi. | Menjadi cetak biru (*blueprint*) teknis bagi analis sistem dan *programmer*. |

#### b) 5 Tantangan Utama Implementasi Sistem Rekam Medis Elektronik (RME) di Rumah Sakit
1. **Resistensi Pengguna (*User Resistance*):** Dokter atau perawat senior yang sudah terbiasa mencatat rekam medis di kertas sering merasa sistem digital memperlambat pekerjaan mereka saat memeriksa pasien.
2. **Keamanan dan Privasi Data Pasien:** Data rekam medis bersifat sangat rahasia; sistem rentan terhadap kebocoran data, serangan *ransomware*, atau penyalahgunaan hak akses internal.
3. **Interoperabilitas Antar Unit & Sistem Eksternal:** Sulitnya menyatukan format data dari berbagai unit rumah sakit (Poli, IGD, Laboratorium, Radiologi, Farmasi) serta integrasi dengan sistem eksternal seperti BPJS Kesehatan dan platform SatuSehat Kemenkes.
4. **Keterbatasan Infrastruktur & Kestabilan Jaringan:** Gangguan jaringan internet/server atau kurangnya perangkat komputer/tablet di ruang perawatan dapat menghambat pelayanan pasien secara langsung.
5. **Kualitas dan Migrasi Data Lama:** Proses pemindahan ribuan arsip rekam medis fisik (kertas) ke format digital membutuhkan waktu lama dan rawan terjadi kesalahan input (*human error*).

#### c) Rich Picture Sistem Rekam Medis Elektronik (RME) Rumah Sakit
```mermaid
flowchart TD
    Pasien(["🤒 Pasien<br/>💭 'Semoga antrean & penebusan<br/>obat jadi lebih cepat'"])
    Dokter(["👨‍⚕️ Dokter<br/>💭 'Input digital jangan sampai<br/>mengurangi waktu periksa pasien'"])
    Perawat(["👩‍⚕️ Perawat Senior<br/>💭 'Lebih terbiasa pakai catatan kertas'"])
    Apoteker(["💊 Apoteker<br/>💭 'Resep digital harus jelas & akurat'"])
    Admin(["💼 Bagian Administrasi & Kasir<br/>💭 'Perlu sinkronisasi tarif & klaim BPJS'"])
    Server[("🖥️ SISTEM REKAM MEDIS<br/>ELEKTRONIK (RME)")]

    Pasien -- "1. Registrasi & Keluhan" --> Admin
    Admin -- "2. Data Kunjungan Pasien" --> Server
    Perawat -- "3. Input Tanda Vital Awal" --> Server
    Dokter -- "4. Diagnosis & Resep Elektronik" --> Server
    Server -- "5. Kirim Resep Digital" --> Apoteker
    Server -- "6. Rincian Tindakan & Obat" --> Admin

    Tantangan1{{"⚔️ KONFLIK / RESISTENSI<br/>Staf Senior vs Tim IT (Adaptasi Sistem)"}}
    Tantangan2{{"⚡ RISIKO KEAMANAN & SERVER<br/>Kebocoran Data Medis & Jaringan Down"}}
    Tantangan3{{"🔗 MASALAH INTEROPERABILITAS<br/>Integrasi Poli, Lab, Farmasi & BPJS"}}

    Perawat -.- Tantangan1
    Tantangan1 -.- Server
    Tantangan2 -.- Server
    Tantangan3 -.- Server
```

---

## Soal 2: Manajemen Proyek Perangkat Lunak — Studi Kasus Sistem Marketplace Digital (Skor Maksimal: 60)
> Sebuah perusahaan startup ingin mengembangkan sistem marketplace digital untuk memfasilitasi jual beli produk lokal secara online. Dalam proyek ini, terdapat beberapa aktivitas penting dalam manajemen proyek perangkat lunak:
> a) **Penentuan kebutuhan proyek:** Bagaimana tim dapat memastikan bahwa kebutuhan sistem marketplace telah dikumpulkan dengan baik dan dapat diterapkan dalam pengembangan?
> b) **Perencanaan dan risiko proyek:** Identifikasi minimal 3 risiko utama dalam pengembangan sistem marketplace dan bagaimana cara mengatasinya.
> c) **Pembiayaan proyek:** Bagaimana strategi yang dapat digunakan startup untuk mendapatkan pendanaan proyek perangkat lunak ini? Berikan minimal 2 metode pembiayaan yang bisa diterapkan.
> d) **Evaluasi proyek:** Bagaimana cara memastikan bahwa pengembangan sistem marketplace ini berjalan sesuai target? Parameter atau metrik apa yang dapat digunakan untuk mengukur keberhasilan proyek?
> e) **Dokumentasi proyek:** Setiap tahapan dalam proyek perangkat lunak membutuhkan dokumentasi. Sebutkan dan jelaskan jenis dokumen yang harus dibuat dalam setiap tahapan proyek perangkat lunak ini.

### Jawaban:

#### a) Penentuan Kebutuhan Proyek
Untuk memastikan kebutuhan terkumpul dengan akurat dan layak diterapkan (*feasible*), tim dapat melakukan langkah berikut:
1. **Elisitasi Multi-Perspektif:** Melakukan wawancara dan survei kepada seluruh calon pengguna utama (pembeli produk lokal, pelaku UMKM/penjual, dan tim admin/operasional).
2. **Pembuatan *Prototype* / *Wireframe* Awal:** Membuat rancangan antarmuka interaktif (misalnya menggunakan Figma) untuk divalidasi langsung oleh perwakilan penjual dan pembeli sebelum penulisan kode dimulai.
3. **Prioritisasi Fitur (*MoSCoW Method*):** Memilah fitur menjadi *Must-have* (katalog, keranjang, pembayaran), *Should-have*, *Could-have*, dan *Won't-have* agar tim fokus membangun *Minimum Viable Product (MVP)* terlebih dahulu.
4. **Validasi Kelayakan Teknis & Dokumen SRS:** Menuangkan seluruh kebutuhan ke dalam dokumen *Software Requirements Specification (SRS)* yang ditinjau bersama tim *developer* untuk memastikan spesifikasi jelas, tidak ambigu, dan dapat diuji.

#### b) Perencanaan dan Risiko Proyek
1. **Risiko Proyek (*Project Risk*) — Keterlambatan Jadwal & Pembengkakan Ruang Lingkup (*Scope Creep*):**
   * *Mitigasi:* Menerapkan metode pengembangan **Agile/Scrum** dengan *Sprint* mingguan, menetapkan batasan fitur MVP secara ketat, serta menyediakan waktu cadangan (*buffer time*) pada jadwal proyek.
2. **Risiko Teknis (*Technical Risk*) — Kegagalan Integrasi *Payment Gateway* & Lonjakan Trafik:**
   * *Mitigasi:* Melakukan uji coba integrasi API (*sandbox testing*) sejak tahap awal pengembangan serta melakukan *load/stress testing* sebelum aplikasi diluncurkan ke publik.
3. **Risiko Bisnis (*Business Risk*) — Rendahnya Minat Penjual Lokal (UMKM) atau Pembeli:**
   * *Mitigasi:* Melibatkan komunitas UMKM lokal sejak fase uji coba beta, menyederhanakan antarmuka pendaftaran toko agar ramah bagi penjual pemula, dan menyiapkan program promosi peluncuran.

#### c) Pembiayaan Proyek (Strategi & Metode Pendanaan Startup)
Strategi utama startup adalah membangun **MVP (Minimum Viable Product)** dengan biaya efisien untuk membuktikan potensi pasar (*traction*), kemudian menggunakan data pengguna awal tersebut untuk menarik investor. Dua metode pembiayaan yang dapat diterapkan:
1. ***Bootstrapping* (Pendanaan Mandiri):** Menggunakan modal pribadi para pendiri (*founders*) atau pendapatan awal perusahaan untuk membiayai pengembangan versi pertama (MVP). Kelebihannya, pendiri tetap memegang kendali penuh atas arah produk tanpa kehilangan kepemilikan saham.
2. ***Angel Investor* atau *Venture Capital (VC)*:** Mengajukan pendanaan kepada investor individu (*Angel Investor*) maupun perusahaan modal ventura (*VC*) dengan menyusun *pitch deck* yang menonjolkan potensi pasar produk lokal, model bisnis (komisi transaksi), dan pertumbuhan pengguna.
3. *(Alternatif Tambahan)* **Program Inkubator Startup / Hibah Pemerintah:** Mengikuti program inkubasi teknologi atau hibah pendanaan digitalisasi UMKM untuk mendapatkan modal awal sekaligus pendampingan bisnis.

#### d) Evaluasi Proyek & Metrik Keberhasilan
* **Cara Memastikan Proyek Berjalan Sesuai Target:**
  Melakukan pemantauan berkala melalui rapat evaluasi mingguan (*Sprint Review*), pelacakan progres tugas menggunakan papan Kanban/Jira, serta pengujian kualitas berkelanjutan (*Continuous Integration & User Acceptance Testing*).
* **Parameter / Metrik Pengukuran Keberhasilan Proyek:**
  1. **Ketepatan Waktu (*Schedule Variance / On-Time Delivery*):** Perbandingan antara jadwal rencana dengan realisasi penyelesaian tiap modul.
  2. **Kesesuaian Anggaran (*Cost Variance*):** Perbandingan antara estimasi biaya proyek dengan pengeluaran aktual.
  3. **Kualitas Perangkat Lunak (*Defect Density & UAT Pass Rate*):** Jumlah *bug* kritis yang ditemukan sebelum rilis dan persentase keberhasilan skenario uji coba pengguna (*User Acceptance Testing*).
  4. **Kinerja Sistem (*System Performance*):** Waktu respons aplikasi (< 2 detik) dan tingkat ketersediaan sistem (*uptime* $\ge$ 99,9%).
  5. **Adopsi Pengguna (*User Adoption & Transaction Volume*):** Jumlah UMKM yang berhasil mendaftar dan jumlah transaksi sukses pada bulan pertama pasca-rilis.

#### e) Dokumentasi Proyek di Setiap Tahapan
1. **Tahap Inisiasi & Perencanaan:**
   * ***Project Charter* & Rencana Proyek (*Project Management Plan*):** Berisi tujuan proyek, ruang lingkup, estimasi anggaran, jadwal kerja, serta pembagian peran tim.
2. **Tahap Analisis Kebutuhan:**
   * ***Software Requirements Specification (SRS)*:** Dokumen lengkap yang merinci kebutuhan fungsional, kebutuhan non-fungsional, dan aturan bisnis sistem marketplace.
3. **Tahap Perancangan (*Design*):**
   * ***Software Design Document (SDD)*:** Berisi arsitektur sistem, rancangan basis data (*ERD*), diagram pemodelan (*Use Case, Activity, Sequence*), serta desain antarmuka (*UI/UX Wireframe*).
4. **Tahap Implementasi (*Development*):**
   * **Dokumentasi Kode Sumber & Dokumentasi API:** Penjelasan struktur kode program dan spesifikasi endpoint API (terutama untuk integrasi *payment gateway* dan kurir logistik).
5. **Tahap Pengujian (*Testing*):**
   * ***Test Plan & Test Case Report*:** Rencana skenario pengujian serta laporan hasil eksekusi pengujian (*bug report* dan berita acara *UAT*).
6. **Tahap Rilis & Pemeliharaan (*Deployment & Maintenance*):**
   * ***User Manual (Introductory Manual)* & *System Admin Guide*:** Buku panduan penggunaan aplikasi bagi penjual/pembeli serta panduan pemeliharaan server bagi tim teknis.