# KampusMarket — Marketplace Mahasiswa

Aplikasi mobile untuk jual-beli di lingkungan kampus, dibangun dengan React Native dan Expo.

---

## Navigasi Cepat

1. Tentang Proyek
2. Tumpukan Teknologi
3. Kemampuan Aplikasi
4. Peta Layar
5. Pustaka Komponen
6. Arsitektur dan Navigasi
7. Peta Direktori
8. Integrasi Backend
9. Sebelum Mulai
10. Menjalankan Proyek
11. Kredensial Demo
12. Lisensi

---

## 1. Tentang Proyek

KampusMarket dibuat untuk menjawab kebutuhan sederhana: mahasiswa perlu tempat yang praktis untuk menjual dan mencari barang di sekitar kampus. Lewat aplikasi ini, pengguna bisa menelusuri katalog, mencari barang spesifik, membuka detail lengkap sebuah produk, dan menandai barang favorit untuk dilihat lagi nanti.

Untuk kebutuhan demo, seluruh data produk dan proses login memakai layanan pihak ketiga DummyJSON, sehingga tidak ada backend asli di balik proyek ini.

Proyek ini disusun sebagai pemenuhan tugas Ujian Akhir Semester mata kuliah Praktikum Pemrograman Mobile.

---

## 2. Tumpukan Teknologi

Berikut pustaka inti beserta peran masing-masing dalam proyek:

- React Native 0.86.0 — fondasi utama aplikasi mobile
- Expo ~57.0.4 — mempermudah proses build dan development
- React 19.2.3 — mesin di balik antarmuka UI
- React Navigation v7 — mengatur perpindahan antar layar (stack dan tab)
- Axios ^1.18.1 — jembatan komunikasi ke REST API
- AsyncStorage 2.2.0 — menyimpan sesi login dan wishlist secara lokal
- Lucide React Native ^1.24.0 — koleksi ikon SVG
- React Native Safe Area Context ~5.7.0 — memastikan tampilan aman dari notch dan status bar
- React Native Screens 4.25.2 — mempercepat rendering layar secara native

---

## 3. Kemampuan Aplikasi

Login dan Sesi Tersimpan
Form login lengkap dengan validasi; sesi pengguna otomatis dipertahankan lewat AsyncStorage sehingga tidak perlu login ulang setiap membuka aplikasi.

Jelajah Katalog
Produk ditampilkan lengkap dengan foto, label harga, rating bintang, dan penanda diskon.

Cari dan Saring
Pencarian instan berdasarkan nama, kategori, atau merek. Kategori bisa disaring lewat chip yang dapat digeser secara horizontal.

Detail Lengkap Produk
Galeri foto dengan pemilih thumbnail, disertai harga, ketersediaan stok, merek, deskripsi, dan rating.

Simpan ke Wishlist
Produk favorit bisa disimpan secara lokal dan dikelola kapan saja; jumlahnya tampil sebagai badge di tab navigasi.

Halaman Profil
Menampilkan identitas akun, avatar berbasis inisial nama, ringkasan statistik, serta menu pengaturan.

Tarik untuk Muat Ulang
Cukup tarik layar beranda ke bawah untuk memperbarui daftar produk.

Tampilan Error dan Kosong
Ada tampilan khusus ketika koneksi bermasalah, lengkap dengan tombol ulangi, maupun ketika hasil pencarian nihil.

---

## 4. Peta Layar

| Layar | Isi Utama |
|---|---|
| Login | Input email/username dan password, validasi, hint akun demo, link ke halaman daftar |
| Register | Form nama, email, password, konfirmasi password, divalidasi langsung saat mengetik |
| Beranda | Grid/list produk, kolom pencarian, chip filter kategori, pull-to-refresh, state kosong |
| Detail Produk | Galeri gambar dan thumbnail, info produk lengkap, badge diskon, tombol wishlist |
| Wishlist | Daftar produk tersimpan (gambar, nama, harga), tombol hapus, tautan ke detail |
| Profil | Avatar inisial, data akun, statistik, pengaturan, versi aplikasi, tombol keluar |

---

## 5. Pustaka Komponen

Komponen yang dibuat agar bisa dipakai ulang di berbagai layar:

- Button — mendukung gaya solid/outline dan status loading
- Input — dilengkapi label, pesan kesalahan, serta tombol show/hide untuk password
- ProductCard — menampilkan gambar produk, badge diskon, rating, dan aksi wishlist
- Loading — indikator proses, bisa tampil penuh layar atau sebagai overlay
- Empty — placeholder saat data tidak tersedia
- Error — placeholder saat terjadi kegagalan, dilengkapi tombol coba lagi

---

## 6. Arsitektur dan Navigasi

State global dikelola memakai Context API. Struktur navigasinya kurang lebih seperti berikut:

```
App.js
 -- AuthProvider (menyediakan Context auth ke seluruh aplikasi)
     -- RootNav (menentukan arah navigasi berdasarkan status login)
         -- Belum login -> AuthNav
              -- Login
              -- Register
         -- Sudah login -> TabNav
              -- HomeStack
                   -- Home
                   -- Detail
              -- Wishlist
              -- Profile
```

Bagaimana login diproses:

- Ketika aplikasi dibuka, AuthProvider mengecek apakah ada token yang tersimpan di AsyncStorage.
- Token ditemukan, pengguna langsung masuk ke TabNav (halaman utama).
- Token tidak ditemukan, pengguna diarahkan ke layar Login.
- Setelah berhasil login, token beserta data pengguna disimpan ke AsyncStorage, dan navigasi otomatis berpindah ke halaman utama.

---

## 7. Peta Direktori

```
Mobile/
|-- App.js                    titik masuk aplikasi, membungkus dengan AuthProvider
|-- index.js                  registrasi root component untuk Expo
|-- app.json                  konfigurasi Expo
|-- package.json              daftar dependency dan script
|-- assets/                   ikon, splash screen, favicon
|-- src/
    |-- api/
    |   |-- api.js               instance Axios dan base URL DummyJSON
    |-- components/
    |   |-- Button.js
    |   |-- Empty.js
    |   |-- Error.js
    |   |-- Input.js
    |   |-- Loading.js
    |   |-- ProductCard.js
    |-- constants/
    |   |-- theme.js              warna dan tipografi aplikasi
    |-- context/
    |   |-- AuthContext.js        state auth, token, wishlist
    |-- hooks/
    |   |-- useProductFilter.js   logika pencarian dan filter
    |   |-- useProducts.js        pengambilan dan pengelolaan data produk
    |-- navigation/
    |   |-- AuthNav.js            stack: Login, Register
    |   |-- RootNav.js            penentu arah auth vs main
    |   |-- TabNav.js             bottom tab: Beranda, Wishlist, Profil
    |-- screens/
    |   |-- Detail.js
    |   |-- Home.js
    |   |-- Login.js
    |   |-- Profile.js
    |   |-- Register.js
    |   |-- Wishlist.js
    |-- services/
    |   |-- auth.js               pemanggilan API login
    |   |-- product.js            pengambilan data produk
    |-- utils/
        |-- validation.js         validasi form (email, password, nama)
```

---

## 8. Integrasi Backend

Aplikasi ini sepenuhnya bergantung pada DummyJSON untuk data produk maupun autentikasi.

| Method | Endpoint | Kegunaan |
|---|---|---|
| POST | /auth/login | Memverifikasi login, mengembalikan token dan profil user |
| GET | /products?limit=100 | Menarik hingga 100 data produk |

Base URL: https://dummyjson.com
Batas waktu request: 10 detik

---

## 9. Sebelum Mulai

Pastikan lingkungan berikut sudah siap:

- Node.js v18 ke atas
- Package manager: npm atau yarn
- Opsional, Expo CLI, bisa langsung dipakai lewat npx tanpa instalasi terpisah
- Aplikasi Expo Go di HP (Android/iOS), atau emulator/simulator yang sudah dikonfigurasi

---

## 10. Menjalankan Proyek

```bash
# 1. Masuk ke folder proyek
cd Mobile

# 2. Pasang seluruh dependency
npm install

# 3. Nyalakan development server
npm start
```

Setelah server aktif:
- Scan QR code lewat aplikasi Expo Go, atau
- Tekan a untuk Android emulator, i untuk iOS simulator, w untuk buka di browser

Ringkasan script:

| Script | Fungsi |
|---|---|
| npm start | Menyalakan Expo dev server |
| npm run android | Langsung buka di emulator Android |
| npm run ios | Langsung buka di simulator iOS |
| npm run web | Buka versi web di browser |

---

## 11. Kredensial Demo

Karena backend memakai DummyJSON, gunakan akun berikut untuk mencoba login:

```
Username : emilys
Password : emilyspass
```

Catatan: bisa juga login memakai email emilys@email.com, aplikasi otomatis mengambil bagian sebelum simbol "@" sebagai username.

---

## 12. Lisensi

Didistribusikan di bawah lisensi MIT. Detail lengkap ada di file LICENSE.
