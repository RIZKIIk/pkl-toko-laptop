# `responsive.css` — Tablet dan Ponsel

> **Navigasi:** [Indeks CSS](README.md) · [Perilaku drawer](../js/sidebar.md)

`responsive.css` menangani shell, katalog, dan layout umum. Penyesuaian khusus halaman berada di `responsive-profile.css`, `responsive-accounts.css`, dan `responsive-auth.css`. Semuanya dimuat setelah stylesheet dasar agar aturan layar kecil dapat menimpa layout desktop.

## Breakpoint yang ada

- `@media (max-width: 820px)` menyesuaikan dashboard dan konten untuk tablet atau jendela sempit.
- `@media (max-width: 620px)` mengubah dashboard menjadi satu kolom dan sidebar menjadi drawer.
- `responsive-auth.css` merapikan form akun saat layar lebih sempit dari 900px.
- `responsive-profile.css` dan `responsive-accounts.css` menyusun kartu profil dan daftar pengguna untuk ponsel.
- Pada ponsel, `.sidebar` menjadi `position: fixed` dan bergeser keluar layar menggunakan `transform: translateX(-110%)`. Class `.open` menggesernya masuk.
- `.sidebar-shade` menutupi konten saat drawer dibuka; `.sidebar-shade.open` membuatnya terlihat.
- Aturan ponsel yang lebih baru menyempurnakan lebar drawer, scroll internal, ukuran tombol menu/tutup, jarak navigasi, dan tampilan ketika state desktop sebelumnya tersimpan.

## Mengubah breakpoint

Breakpoint CSS harus sejalan dengan `MOBILE_LAYOUT` di [sidebar.js](../js/sidebar.md), yang menentukan kapan tombol menjadi drawer ponsel. Jika angka hanya diubah pada satu sisi, tampilan dan perilaku bisa berbeda di sekitar batas tersebut.

## Tautan source dan catatan per area

- **Dashboard umum:** [responsive.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/responsive.css)
- **Autentikasi:** [responsive-auth.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/responsive-auth.css)
- **Akun:** [responsive-accounts.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/responsive-accounts.css) · [CSS akun](accounts.md)
- **Profil:** [responsive-profile.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/responsive-profile.css) · [CSS profil](profile.md)

Setiap file berisi `@media` dan selector biasa. Deklarasi di dalam breakpoint hanya aktif pada rentang viewport yang ditentukan; properti yang sama mengikuti cascade, specificity, dan urutan pemuatan seperti CSS lainnya.

## Responsif akun

`responsive-accounts.css` menata baris pengguna dan toolbar pada breakpoint 820px, lalu mengubah kontrol role, label, dan tombol aksi menjadi susunan yang lebih padat pada 620px.

## Responsif profil

`responsive-profile.css` mengubah header profil, grid detail, tombol form, dan field password menjadi susunan yang muat pada layar selebar 620px atau kurang.

## Responsif autentikasi

`responsive-auth.css` menyesuaikan layout promosi dan form pada 900px, kemudian mengatur padding dan lebar konten pada 420px.

## Responsif dashboard

`responsive.css` menangani breakpoint utama dashboard, sidebar drawer, katalog, dan komponen umum. Untuk perubahan menu, cek juga nilai breakpoint dan perilaku di [`sidebar.js`](../js/sidebar.md).

