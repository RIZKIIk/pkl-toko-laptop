# `accounts.css` — Administrasi Akun

> **Navigasi:** [Indeks CSS](README.md) · [Tampilan admin](../js/admin-view.md) · [Aksi akun](../js/user-actions.md)

## Gambaran besar

`accounts.css` memberi gaya untuk halaman pengelolaan akun admin: daftar pengguna, pencarian/filter, informasi role, form pembuatan akun, dan keadaan kosong. File ini hanya bertanggung jawab pada presentasi; izin admin dan data role tetap ditentukan backend.

## Sintaks dan hubungan markup

- Class `.admin-*` membatasi aturan pada area administrasi akun.
- Selector turunan seperti `.admin-users ...` hanya menargetkan komponen yang berada di halaman tersebut.
- Flex/grid merapikan toolbar dan daftar; `overflow` digunakan untuk menjaga tabel tetap terbaca.
- Pseudo-class dan atribut ARIA menampilkan state hover, fokus, atau menu yang terbuka.

Nama class harus tetap cocok dengan markup di [`admin-view.js`](../../../frontend/js/admin-view.js) dan event di [`user-actions.js`](../js/user-actions.md). Lihat [responsive CSS](responsive.md#responsif-akun) untuk aturan ponsel.

**Buka source:** [accounts.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/accounts.css)
