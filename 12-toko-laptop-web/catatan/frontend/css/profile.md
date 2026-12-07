# `profile.css` — Tampilan Profil

> **Navigasi:** [Indeks CSS](README.md) · [Tampilan profil](../js/profile-view.md) · [Aksi profil](../js/profile-actions.md)

## Gambaran besar

File ini mengatur halaman profil pengguna di dashboard, termasuk ringkasan identitas, detail akun, form perubahan username/password, dan feedback form. Markup disusun oleh `profile-view.js`; submit form ditangani `profile-actions.js`.

## Komponen dan aturan

- Selector `.profile-*` mengelompokkan bagian profil agar tidak menimpa form autentikasi atau dashboard.
- Grid/flex mengatur identitas dan detail akun; ukuran minimum dan `gap` memberi jarak konsisten.
- Class state seperti `.error` dan `.success` membedakan feedback validasi tanpa mengubah struktur form.
- Warna menggunakan custom properties agar kontras dan tema mengikuti variabel global.

Saat menambah field, pertahankan label yang terhubung ke kontrol dan cek versi layar kecil di [responsive-profile.css](responsive.md#responsif-profil).

**Buka source:** [profile.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/profile.css)
