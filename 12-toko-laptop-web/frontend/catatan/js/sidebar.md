# `sidebar.js` — Menu Desktop dan Drawer Ponsel

> **Navigasi:** [Indeks JavaScript](README.md) · [Source](../../js/sidebar.js) · [Markup](dashboard-view.md) · [CSS sidebar](../css/dashboard.md) · [Aturan mobile](../css/responsive.md)

Modul ini mengelola menu aktif, sidebar ringkas desktop, dan drawer navigasi ponsel.

## Menentukan ukuran layout

`MOBILE_LAYOUT` berisi media query `(max-width: 620px)`. `isMobileLayout()` menanyakan nilainya ke `window.matchMedia()`. Angka ini harus cocok dengan breakpoint pada [responsive.css](../css/responsive.md).

`updateToggleLabel()` memperbarui `aria-expanded`, `aria-label`, dan `title` pada kontrol sidebar. Ia juga menyinkronkan `inert` dan `aria-hidden` sidebar, serta menonaktifkan area utama saat drawer terbuka. Jika ukuran window berubah dari drawer terbuka ke desktop, class drawer dan scroll lock dibersihkan.

## Buka dan tutup drawer

Di ponsel, tombol teks **Menu** memanggil `toggleSidebar()`, yang menambah/menghapus class `open` pada sidebar dan backdrop, mengunci scroll lewat `body.sidebar-open`, lalu memindahkan fokus ke tombol tutup atau tombol pembuka. Di desktop, tombol chevron di baris tersendiri di bawah brand membuka atau menciutkan sidebar. Ikon chevron menunjukkan arah yang sesuai: `>` ketika ciut dan `<` ketika terbuka. Sidebar tidak berubah saat pointer diarahkan ke logo, menu, atau area kosong; hanya tombol chevron yang mengubah ukurannya.

Pilihan sidebar ciut disimpan di `localStorage`, sehingga tetap digunakan setelah halaman dashboard dibuka ulang. Baris chevron tidak menimpa logo maupun item navigasi.

Drawer dapat ditutup lewat tombol X, backdrop, tombol Escape, atau memilih tautan navigasi. Setelah ditutup, fokus dikembalikan ke tombol menu. Event delegation pada `document` menjaga listener tetap bekerja setelah dashboard dirender ulang.

## Keyboard dan aksesibilitas

- Saat drawer terbuka, tombol Escape memanggil `closeMobileSidebar()`.
- Listener Tab membatasi perpindahan fokus pada tautan dan tombol di drawer. `event.shiftKey` memeriksa arah Shift+Tab; jika fokus melewati ujung daftar, fokus dipindahkan ke ujung satunya.
- `inert` membuat elemen dan turunan tidak bisa difokuskan atau diaktifkan. `aria-hidden` menyampaikan state tersembunyi kepada teknologi bantu.
- `aria-current="page"` menandai tautan aktif.

## Perubahan ukuran window

Listener `resize` memanggil `updateToggleLabel()` agar status drawer, label aksesibel, dan interaksi tetap sesuai saat ukuran browser berubah.

