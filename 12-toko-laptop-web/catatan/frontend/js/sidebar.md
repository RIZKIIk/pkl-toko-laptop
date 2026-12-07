# `sidebar.js` — Menu Desktop dan Drawer Ponsel

> **Navigasi:** [Indeks JavaScript](README.md) · [Source](../../../frontend/js/sidebar.js) · [Markup](dashboard-view.md) · [CSS sidebar](../css/dashboard.md) · [Aturan mobile](../css/responsive.md)

Modul ini mengelola menu aktif, sidebar ringkas desktop, dan drawer navigasi ponsel.

## Menentukan ukuran layout

`MOBILE_LAYOUT` berisi media query `(max-width: 620px)`. `isMobileLayout()` menanyakan nilainya ke `window.matchMedia()`. Angka ini harus cocok dengan breakpoint pada [responsive.css](../css/responsive.md).

`updateToggleLabel()` memperbarui `aria-expanded`, `aria-label`, dan `title` pada kontrol sidebar. Ia juga menyinkronkan `inert` dan `aria-hidden` sidebar, serta menonaktifkan area utama saat drawer terbuka. Jika ukuran window berubah dari drawer terbuka ke desktop, class drawer dan scroll lock dibersihkan.

## Buka dan tutup drawer

Di ponsel, tombol teks **Menu** memanggil `toggleSidebar()`, yang menambah/menghapus class `open` pada sidebar dan backdrop, mengunci scroll lewat `body.sidebar-open`, lalu memindahkan fokus ke tombol tutup atau tombol pembuka. Di desktop, tombol berbentuk pegangan menempel di tepi sidebar sejajar dengan logo; posisinya mengikuti lebar sidebar saat animasi buka/tutup. Ikon berputar mengikuti aksi: `>` untuk membuka dan `<` untuk menciutkan. Saat sidebar ciut, mengarahkan pointer ke area kosong di dalam sidebar membukanya sementara; sidebar kembali ciut saat pointer keluar. Klik di area kosong atau tombol pegangan mengganti state tersimpan.

Pilihan sidebar ciut disimpan di `localStorage`, sehingga tetap digunakan setelah halaman dashboard dibuka ulang. Jika sidebar dibuka sementara lewat hover, klik area kosong akan mempertahankan keadaan terbuka; klik area kosong saat sidebar terbuka akan menciutkannya. Pegangan memiliki area klik 40 × 40px dengan permukaan visual 32 × 32px, fokus keyboard yang terlihat, dan tooltip tindakan; tombol tidak menambah ruang pada menu atau menutupi tautan navigasi. Pada layar ponsel, kontrol desktop disembunyikan dan tombol Menu/X dipakai sebagai gantinya.

Drawer dapat ditutup lewat tombol X, backdrop, tombol Escape, atau memilih tautan navigasi. Setelah ditutup, fokus dikembalikan ke tombol menu. Event delegation pada `document` menjaga listener tetap bekerja setelah dashboard dirender ulang.

## Keyboard dan aksesibilitas

- Saat drawer terbuka, tombol Escape memanggil `closeMobileSidebar()`.
- Listener Tab membatasi perpindahan fokus pada tautan dan tombol di drawer. `event.shiftKey` memeriksa arah Shift+Tab; jika fokus melewati ujung daftar, fokus dipindahkan ke ujung satunya.
- `inert` membuat elemen dan turunan tidak bisa difokuskan atau diaktifkan. `aria-hidden` menyampaikan state tersembunyi kepada teknologi bantu.
- `aria-current="page"` menandai tautan aktif.

## Perubahan ukuran window

Listener `resize` memanggil `updateToggleLabel()` agar status drawer, label aksesibel, dan interaksi tetap sesuai saat ukuran browser berubah.

**Buka file source langsung:** [frontend/js/sidebar.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/sidebar.js)
