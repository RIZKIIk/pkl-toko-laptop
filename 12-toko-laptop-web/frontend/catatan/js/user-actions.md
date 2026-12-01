# `user-actions.js` — Pembuatan Akun oleh Admin

> **Navigasi:** [Indeks JavaScript](README.md) · [Source](../../js/user-actions.js) · [Dashboard](dashboard-view.md) · [Endpoint akun](../../../backend/endpoin.md)

Modul ini memuat halaman kelola akun sekaligus form admin untuk membuat akun. Halaman kelola meminta `GET /api/admin/users` dan `GET /api/admin/roles`, lalu menyediakan pencarian username, filter role, serta perubahan role otomatis melalui `PATCH /api/admin/users/{username}/role`. Form pembuatan akun mengirim username, password, dan role pilihan ke `POST /api/admin/users`.

## Memuat pilihan role

`openCreateUser()` memeriksa role pengguna di `state.user` sebelum membuka form. Backend tetap menjadi pemeriksa akses utama. Request daftar role ditangani dengan `try/catch`; jika gagal atau daftar kosong, pesan toast ditampilkan.

Opsi `<select>` dibuat dari array `roles` memakai `map(...).join("")`. `esc()` meloloskan value dan label sebelum dimasukkan ke template HTML. Deskripsi role berubah saat pilihan berganti, memakai event `change` dan `Array.find()`.

Frontend tidak menulis daftar role tetap di JavaScript. Setelah role baru ditambahkan ke model role, izin akses, dan constraint database backend, admin dapat memasukkannya ke daftar role yang boleh dibuat; dropdown akan menerima pilihan itu dari response API.

## Mengirim form

Handler `submit` mencegah reload halaman, menonaktifkan tombol selama request, memangkas spasi username, lalu membuat body JSON dengan `JSON.stringify()`. Jika berhasil, dialog ditutup dan toast mengonfirmasi akun. Jika gagal, pesan API ditampilkan di dalam dialog dan tombol diaktifkan lagi.

Password hanya dikirim ke backend melalui HTTPS di deployment sungguhan. Backend melakukan hashing; frontend tidak menyimpan password baru ke storage browser.

## Relasi dengan backend

Endpoint `GET /api/admin/users`, `GET /api/admin/roles`, `POST /api/admin/users`, dan `PATCH /api/admin/users/{username}/role` dilindungi autentikasi admin. Admin tidak dapat mengubah role akun yang sedang dipakai atau menetapkan role admin lewat UI. Tidak ada endpoint pendaftaran publik. Role baru juga memerlukan definisi izin di backend; menambahkannya ke dropdown saja tidak memberi akses API.

