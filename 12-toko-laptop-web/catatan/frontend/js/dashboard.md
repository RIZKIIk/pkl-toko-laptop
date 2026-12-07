# `dashboard.js` — Session dan Pengambilan Data

> **Navigasi:** [Indeks JavaScript](README.md) · [Source](../../../frontend/js/dashboard.js) · [Tampilan dashboard](dashboard-view.md) · [Helper API](shared.md)

File ini mengatur pemeriksaan session dan pemilihan halaman dashboard, profil, kelola akun admin, serta tambah akun.

## Memuat data

`loadLaptops()` menunggu `api("/api/laptops")`, mengambil `result.data || []`, memetakan setiap row dengan `normalizeLaptop()`, lalu menaruh hasil ke `state.laptops`.

`map()` membuat array baru. Normalisasi menyamakan bentuk data dari API sebelum dipakai tampilan, sehingga view tidak perlu menebak-nebak struktur data.

## Memastikan session

`openDashboard()` memeriksa `location.pathname`. Untuk path yang bukan `/dashboard`, fungsi mencoba memeriksa session dan mengganti URL ke dashboard bila berhasil; bila gagal, login ditampilkan.

Pada path dashboard, fungsi meminta `GET /api/auth/session`. Hasil pengguna ditempatkan ke `state.user`, data laptop dimuat, dan `renderDashboard()` dipanggil. Path kelola akun hanya dibuka untuk admin dan memuat daftar user melalui `user-actions.js`; profil dan tambah akun memakai shell dashboard yang sama. `catch` memeriksa jenis/status error: error selain `401` dilaporkan, lalu layar error dengan tombol retry dibuat untuk request yang gagal.

Setelah session valid, dashboard memeriksa ulang `GET /api/auth/session` setiap 15 detik selama tab aktif. Jika JWT dicabut dari Redis, server mengembalikan `401`; helper API menghapus token lokal dan mengarahkan browser ke halaman login. Saat tab kembali aktif, pemeriksaan dijalankan langsung.

## Memuat ulang

`refreshDashboard()` mengambil daftar terbaru dan menggambar ulang dashboard. Bila API gagal, `reportError()` menunjukkan toast. Fungsi ini dipakai setelah pembelian atau perubahan data agar angka stok dan tabel mengikuti backend.

**Buka file source langsung:** [frontend/js/dashboard.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/dashboard.js)
