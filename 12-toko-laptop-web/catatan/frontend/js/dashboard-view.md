# `dashboard-view.js` — Ringkasan Dashboard

> **Navigasi:** [Indeks JavaScript](README.md) · [Source](../../../frontend/js/dashboard-view.js) · [Data dashboard](dashboard.md) · [Inventaris](../../../frontend/js/inventory-view.js) · [Shell](../../../frontend/js/dashboard-shell.js)

Modul ini merender ringkasan stok dan katalog pada halaman dashboard. Pengambilan data dan pemilihan route berada di [dashboard.js](dashboard.md); sidebar berada di [dashboard-shell.js](../../../frontend/js/dashboard-shell.js), sedangkan tabel katalog berada di [inventory-view.js](../../../frontend/js/inventory-view.js).

## Ringkasan persediaan

`renderDashboard()` membaca pengguna dan laptop dari `state`. `reduce()` menjumlahkan stok unit. `filter()` menghitung jumlah model yang aman (4 unit atau lebih), menipis (1–3 unit), dan habis (0 unit). Produk yang menipis atau habis ditampilkan pada tabel peringatan.

Ringkasan menggabungkan jumlah model menipis dan habis, misalnya **“2 model perlu dipantau dan 1 model perlu di restock”**. Daftar peringatan berada dalam area scroll dengan tinggi terbatas agar banyak produk tidak memanjangkan kartu. Grafik memakai dua penanda batas sehingga jumlah elemen tampilannya tidak bertambah mengikuti jumlah model.

## Katalog

`inventoryMarkup()` dari [inventory-view.js](../../../frontend/js/inventory-view.js) membentuk tabel dan kontrol filter. Katalog ditempatkan setelah ringkasan; tautan **Lihat katalog** mengarah ke bagian tersebut. Normalisasi data API juga dilakukan oleh modul inventaris supaya tampilan dan aksi produk memakai bentuk data yang sama.

## Keamanan markup dan tampilan

Nilai dinamis seperti nama pengguna, merek, dan nama produk dilewatkan ke `esc()` sebelum dimasukkan ke template `html`. Label aksesibel menjelaskan bagian ringkasan dan grafik untuk pembaca layar. Gaya ringkasan berada di [dashboard-summary.css](../css/dashboard.md), sedangkan gaya katalog berada di [dashboard.css](../css/dashboard.md).

**Buka file source langsung:** [frontend/js/dashboard-view.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/dashboard-view.js)
