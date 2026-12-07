# CSS Dashboard — Ringkasan dan Inventaris

> **Navigasi:** [Indeks CSS](README.md) · [Ringkasan](../../../frontend/css/dashboard-summary.css) · [Inventaris](../../../frontend/css/dashboard.css) · [Markup dashboard](../js/dashboard-view.md)

Gaya dashboard dibagi menjadi dua file: `dashboard-summary.css` menata metrik, daftar stok yang perlu diperhatikan, dan grafik status; `dashboard.css` menata tabel katalog, pencarian, filter, dan aksi produk. Shell aplikasi dan navigasi berada di `layout.css` serta `layout-overrides.css`; halaman profil dan kelola akun punya stylesheet masing-masing.

## Tata letak dashboard

- `.dashboard-metrics` menampilkan jumlah model, total stok, dan stok menipis.
- `.dashboard-overview-grid` membagi area menjadi daftar peringatan stok dan chart status.
- `.dashboard-alert-table-scroll` membatasi tinggi daftar produk; header tabel tetap terlihat saat daftar digulir.
- `.stock-status-row` memasangkan nama status, jumlah model, dan progress bar.
- `.dashboard-catalog-panel` memuat katalog lengkap, filter, pencarian, dan aksi produk.

## Komponen inventaris

`dashboard.css` menata panel inventaris, badge role, chip stok, tombol aksi, empty state, dan error state. Warna utama memakai custom properties seperti `var(--paper)` dan `var(--line)` supaya perubahan tema terhubung dengan `theme.css`.

## Mengubah navigasi dengan aman

Shell dan sidebar memiliki markup di [dashboard-shell.js](../../../frontend/js/dashboard-shell.js), perilaku di [sidebar.js](../js/sidebar.md), dan gaya di `layout.css` serta `layout-overrides.css`. Saat mengganti nama atau class, sesuaikan markup, perilaku, dan stylesheet terkait.

**Buka file source langsung:** [frontend/css/dashboard.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/dashboard.css)

**Buka file source langsung:** [frontend/css/dashboard-summary.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/dashboard-summary.css)
