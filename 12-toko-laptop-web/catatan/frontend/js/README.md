# Indeks Catatan JavaScript

> **Navigasi:** [Pusat frontend](../README.md) · [Sintaks dasar](../02-sintaks-dasar.md)

JavaScript dibagi menurut tanggung jawab dan halaman. Semua file memakai ES module; file dapat mengekspor fungsi dengan `export` dan mengambil fungsi lain dengan `import`.

| Urutan belajar | Source | Tanggung jawab |
| --- | --- | --- |
| 1 | [app.js](app.md) | Entry point: memilih halaman dan memasang listener global. |
| 2 | [shared.js](shared.md) · [icons.js](icons.md) | State, API, sanitasi, dan kumpulan ikon bersama. |
| 3 | [theme-init.js](theme-init.md) · [theme.js](theme.md) | Menerapkan preferensi tema awal dan mengganti tema. |
| 4 | [login.js](login.md) · [auth-pages.js](auth-pages.md) | Login, lupa password, dan register. |
| 5 | [dashboard.js](dashboard.md) · [dashboard-view.js](dashboard-view.md) | Memeriksa session dan merender ringkasan dashboard. |
| 6 | [dashboard-shell.js](dashboard-shell.md) · [inventory-view.js](inventory-view.md) | Kerangka navigasi dan tabel inventaris. |
| 7 | [admin-view.js](admin-view.md) · [profile-view.js](profile-view.md) | Tampilan kelola akun admin dan profil. |
| 8 | [laptop-actions.js](laptop-actions.md) | Operasi tambah, detail, ubah, hapus, dan beli produk. |
| 9 | [user-actions.js](user-actions.md) | Aksi akun admin: filter, ubah role, buat, dan hapus akun. |
| 10 | [profile-actions.js](profile-actions.md) | Mengubah username dan password akun sendiri. |
| 11 | [sidebar.js](sidebar.md) | Navigasi aktif, sidebar ringkas, dan drawer ponsel. |

## Peta hubungan

```text
app.js ── memakai ── shared.js
  ├── login.js / auth-pages.js
  ├── dashboard.js ── dashboard-view.js
  │       ├── dashboard-shell.js
  │       └── inventory-view.js
  ├── user-actions.js ── admin-view.js ── API akun
  ├── profile-actions.js ── profile-view.js ── API profil/password
  ├── laptop-actions.js ── inventory-view.js
  ├── sidebar.js
  └── theme.js ── shared.js ── icons.js

index.html → theme-init.js (lebih awal dari CSS)
```

Listener klik utama menggunakan `data-action` agar tetap berfungsi walau `#app` dirender ulang. Untuk alur browser ke backend, baca [gambaran frontend](../01-gambaran-frontend.md).

