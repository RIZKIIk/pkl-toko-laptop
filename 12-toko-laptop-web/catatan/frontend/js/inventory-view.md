# `inventory-view.js` — Data dan Tampilan Inventaris

> **Navigasi:** [Indeks JavaScript](README.md) · [Dashboard](dashboard-view.md) · [Aksi laptop](laptop-actions.md)

## Gambaran besar

Modul ini mengubah bentuk response API menjadi bentuk laptop yang dipakai UI dan merender tabel inventaris setelah pencarian, filter stok, serta pengurutan diterapkan. Aksi detail/beli/edit/hapus tetap didelegasikan ke [`laptop-actions.js`](laptop-actions.md).

## Sintaks JavaScript

- `export function normalizeLaptop(row)` mengubah input array/object menjadi object dengan properti bernama.
- `filter()` memilih data menurut query dan role; `sort()` mengurutkan hasil untuk tampilan.
- `state.search`, `state.user`, dan konfigurasi filter berasal dari [`shared.js`](shared.md).
- Perbandingan `role === "buyer"` dan role lain menentukan tombol yang ditampilkan; pemeriksaan ini hanya untuk UX, bukan kontrol keamanan server.
- Template `html` menyusun baris dan empty state; teks dari API harus melewati `esc()` sebelum menjadi markup.

Renderer ini digunakan dashboard dan pencarian global di [`app.js`](app.md). Katalog ditata oleh [dashboard.css](../css/dashboard.md).

**Buka source:** [inventory-view.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/inventory-view.js)
