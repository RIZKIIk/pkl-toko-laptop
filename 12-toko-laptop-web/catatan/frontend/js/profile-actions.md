# `profile-actions.js` — Pengaturan Profil

> **Navigasi:** [Indeks JavaScript](README.md) · [Source](../../../frontend/js/profile-actions.js) · [Markup profil](../../../frontend/js/profile-view.js) · [Endpoint API](../../../backend/endpoin.md)

Modul ini menangani dua form pada halaman profil: perubahan nama pengguna dan perubahan password. Listener dipasang pada `#app`, sehingga tetap berlaku setelah halaman dirender ulang.

## Mengubah nama pengguna

Form `#profile-username-form` mengirim `PATCH /api/auth/profile` dengan `{ "username": "nama-baru" }`. Backend membersihkan dan memvalidasi nama, menolak nama yang sudah dipakai, lalu menyelaraskan identitas di session. Setelah sukses, frontend memperbarui `state.user.username` dan merender ulang halaman agar nama pada profil, sidebar, dan menu akun ikut berubah.

## Mengubah password

Form `#profile-password-form` mengirim password saat ini, password baru, dan konfirmasinya ke `PATCH /api/auth/password`. Frontend membantu memeriksa konfirmasi dan menampilkan pesan di dekat form. Backend mengulangi validasi, memverifikasi password saat ini, lalu menyimpan hash Argon2id untuk password baru. Password tidak disimpan ke `localStorage` atau `sessionStorage`; form dikosongkan setelah berhasil.

Tombol mata hanya mengubah tampilan input antara `password` dan `text`. `aria-controls` menghubungkan tombol ke input, sedangkan label aksesibelnya berubah mengikuti status tampil/sembunyi.

Halaman profil membagi identitas akun dan keamanan menjadi kartu terpisah, menampilkan role serta status sesi, dan menyesuaikan layout pada layar kecil maupun tema gelap. Schema pengguna saat ini hanya menyediakan username sebagai nama akun.

**Buka file source langsung:** [frontend/js/profile-actions.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/profile-actions.js)
