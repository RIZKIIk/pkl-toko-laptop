# `profile-view.js` — Tampilan Profil

> **Navigasi:** [Indeks JavaScript](README.md) · [Aksi profil](profile-actions.md) · [CSS profil](../css/profile.md)

## Gambaran besar

`renderProfilePage()` membaca identitas pengguna dari state dan merender informasi profil serta form untuk mengganti username/password. Modul ini tidak mengirim request; event form dipasang oleh [`profile-actions.js`](profile-actions.md).

## Sintaks JavaScript

- `state.user` adalah sumber identitas yang telah diperoleh setelah session diverifikasi.
- `const username = user.username || "Pengguna"` menyediakan label tampilan saat nilai kosong; nilai fallback tidak mengubah data backend.
- Object mapping role-ke-deskripsi membuat label UI mudah dibaca.
- `charAt(0).toUpperCase()` membuat inisial avatar; string kosong mendapat inisial cadangan.
- Template `html` menyusun form; semua nilai dinamis harus di-escape.

Nama `id`, class, dan `name` pada form harus cocok dengan selector dan `form.elements` di modul aksi.

**Buka source:** [profile-view.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/profile-view.js)
