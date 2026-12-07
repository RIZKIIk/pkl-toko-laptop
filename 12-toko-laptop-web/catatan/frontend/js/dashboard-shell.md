# `dashboard-shell.js` — Kerangka Dashboard

> **Navigasi:** [Indeks JavaScript](README.md) · [Data dashboard](dashboard.md) · [Sidebar](sidebar.md)

## Gambaran besar

`renderAppShell(pageTitle, page, content)` membungkus konten halaman dashboard dengan header, navigasi, ringkasan akun, dan area utama. Modul ini menyatukan struktur yang digunakan halaman dashboard, inventaris, admin, dan profil tanpa mengulang shell.

## Sintaks JavaScript

- `export function` membuat renderer tersedia untuk modul lain.
- Parameter `pageTitle`, `page`, dan `content` memisahkan judul, route aktif, dan isi halaman.
- `Intl.DateTimeFormat("id-ID", ...)` memformat tanggal sesuai locale Indonesia.
- `window.matchMedia(...)` membaca breakpoint agar label tombol sesuai tampilan mobile/desktop.
- `String(...)`, `trim()`, `charAt(0)`, dan `toUpperCase()` membentuk inisial avatar dengan aman untuk nilai kosong.
- Template `html` membentuk markup; data pengguna harus di-escape sebelum dimasukkan sebagai HTML.

Kerangka navigasi disinkronkan dengan event dan state pada [`sidebar.js`](sidebar.md), serta dengan selector di [layout CSS](../css/layout.md). Isi ringkasan berasal dari [`dashboard-view.js`](dashboard-view.md).

**Buka source:** [dashboard-shell.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/dashboard-shell.js)
