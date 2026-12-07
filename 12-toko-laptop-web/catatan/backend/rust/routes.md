# Endpoint backend (`src/endpoin/`)

> **Navigasi:** [Indeks catatan](../README.md) · [README proyek](../../../backend/README.md) · [Endpoint API](../../../backend/endpoin.md)

![URL bertemu handler dan policy](../ilustrasi/halaman/42-routes.svg "Route publik dan terlindungi")

Folder `src/endpoin/` berisi pendaftaran URL dan method HTTP. Setiap file mengelompokkan route berdasarkan fitur, sedangkan handler tetap berada di `src/handlers/`.

## Peta modul

| File | Tanggung jawab |
| --- | --- |
| [`mod.rs`](../../../backend/src/endpoin/mod.rs) | Menggabungkan router fitur, memasang middleware autentikasi untuk endpoint privat, lalu memasang state, JWT, dan session. |
| [`login.rs`](../../../backend/src/endpoin/login.rs) | `POST /api/auth/login`; endpoint publik. |
| [`session.rs`](../../../backend/src/endpoin/session.rs) | `GET /api/auth/session` dan `POST /api/auth/logout`; perlu login. |
| [`profile.rs`](../../../backend/src/endpoin/profile.rs) | `PATCH /api/auth/profile` dan `PATCH /api/auth/password`; pengguna mengubah akun sendiri. |
| [`laptops.rs`](../../../backend/src/endpoin/laptops.rs) | Daftar, detail, tambah, ubah, hapus, dan beli laptop. |
| [`admin.rs`](../../../backend/src/endpoin/admin.rs) | Daftar role, membuat akun, dan mengubah role akun. Middleware role membatasi akses ke admin. |
| [`health.rs`](../../../backend/src/endpoin/health.rs) | `GET /health`. |
| [`pages.rs`](../../../backend/src/endpoin/pages.rs) | Halaman login, lupa password, dashboard, kelola/tambah akun, serta redirect dari `/` dan `/register`. |
| [`assets.rs`](../../../backend/src/endpoin/assets.rs) | File CSS, JavaScript, dan gambar dari allowlist compile-time. |

`src/routes.rs` hanya menjadi jalur kompatibilitas yang me-re-export `endpoin::buat_router`. Kode server menggunakan `endpoin::buat_router` langsung.

## Cara router dirangkai

`buat_router(...)` di `mod.rs` membangun dua grup:

1. Router publik menggabungkan halaman frontend, aset, health check, dan login.
2. Router privat menggabungkan sesi, profil, laptop, serta admin. Middleware `wajibkan_autentikasi` dipasang pada grup ini saja.
3. Router akhir memasang `JwtService`, `JwtTokenStore` Redis, `SessionManagerLayer` Redis, dan `PgPool` sebagai state bersama.

Dengan susunan ini, route baru cukup ditambahkan pada modul fitur yang sesuai, lalu routernya digabungkan di `mod.rs`. Handler tidak perlu dipindahkan atau dicampur dengan deklarasi URL.

## Peta endpoint

| Method | URL | Modul route | Handler |
| --- | --- | --- | --- |
| GET | `/health` | `health.rs` | `cek_kesehatan` |
| POST | `/api/auth/login` | `login.rs` | `masuk` |
| GET | `/api/auth/session` | `session.rs` | `pengguna_saat_ini` |
| POST | `/api/auth/logout` | `session.rs` | `keluar` |
| PATCH | `/api/auth/profile` | `profile.rs` | `ubah_profil` |
| PATCH | `/api/auth/password` | `profile.rs` | `ubah_password` |
| GET | `/api/admin/users` | `admin.rs` | `daftar_pengguna` |
| POST | `/api/admin/users` | `admin.rs` | `buat_pengguna` |
| GET | `/api/admin/roles` | `admin.rs` | `daftar_peran_admin` |
| PATCH | `/api/admin/users/{username}/role` | `admin.rs` | `ubah_peran_pengguna` |
| DELETE | `/api/admin/users/{username}` | `admin.rs` | `hapus_pengguna` |
| GET / POST | `/api/laptops` | `laptops.rs` | `daftar_laptop` / `tambah_laptop` |
| GET / PATCH / DELETE | `/api/laptops/{id}` | `laptops.rs` | `ambil_laptop` / `ubah_laptop` / `hapus_laptop` |
| POST | `/api/laptops/{id}/buy` | `laptops.rs` | `beli_laptop` |
| GET | `/`, `/login`, `/forgot-password`, `/dashboard`, `/dashboard/users`, `/dashboard/profile`, `/dashboard/users/new` | `pages.rs` | Halaman frontend / redirect |
| GET | `/register` | `pages.rs` | Redirect ke `/login`; pendaftaran publik ditutup |
| GET | `/assets/{*path}` | `assets.rs` | Allowlist aset frontend |

## Hubungan dengan file lain

- [`main.rs`](main.md) memanggil `endpoin::buat_router` setelah konfigurasi, database, dan Redis siap.
- [`handlers/`](handlers.md) menjalankan alur request yang ditunjuk oleh route.
- [`auth/middleware.rs`](auth/middleware.md) memeriksa identitas dan izin role pada grup privat.
- [Dokumentasi endpoint API](../../../backend/endpoin.md) menjelaskan payload dan response untuk client.

**Buka file source langsung:** [backend/src/routes.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/routes.rs)
