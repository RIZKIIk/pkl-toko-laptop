# `auth-pages.js` — Lupa Password dan Daftar

> **Navigasi:** [Indeks JavaScript](README.md) · [Login](login.md) · [Gambaran frontend](../01-gambaran-frontend.md)

## Gambaran besar

Modul ini merender halaman bantuan lupa password dan tampilan pendaftaran, lalu memasang listener form setelah markup dimasukkan. Halaman bantuan menjelaskan bahwa pemulihan memerlukan admin; halaman daftar menjelaskan aturan akun. Pendaftaran mandiri tidak membuat akun baru karena API pembuatan akun hanya tersedia untuk admin.

## Sintaks JavaScript

- `export function renderForgotPassword()` dan `export function renderRegister()` adalah ekspor bernama yang dipanggil entry point.
- `html` adalah template tag internal berbasis `String.raw`; nilai dinamis tetap harus di-escape.
- `querySelector()` mengambil form setelah render; `form.addEventListener("submit", ...)` memasang perilaku.
- `event.preventDefault()` menghentikan submit browser biasa agar validasi dan navigasi dapat dikontrol.
- `form.elements.namaField` membaca kontrol berdasarkan atribut `name`.
- `trim()` membersihkan spasi di tepi teks, sementara password dipertahankan apa adanya.

Pilih halaman lewat [`app.js`](app.md), dengan form login terpisah di [`login.js`](login.md). Gaya halaman berada di [login.css](../css/login.md) dan [responsive CSS](../css/responsive.md).

**Buka source:** [auth-pages.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/auth-pages.js)
