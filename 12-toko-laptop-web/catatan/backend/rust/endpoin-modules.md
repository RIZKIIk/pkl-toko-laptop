# Modul Endpoint Axum

> **Navigasi:** [Indeks backend](../README.md) · [Peta routes](routes.md) · [Handler](handlers.md) · [Kontrak API](../../../backend/endpoin.md)

Folder `src/endpoin/` hanya menghubungkan URL dan method HTTP ke handler. Tiap file fitur membentuk `Router`; `mod.rs` menggabungkan router tersebut dan memasang state serta middleware.

## Source dan fungsi tiap file

| File | Tanggung jawab |
| --- | --- |
| [mod.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/mod.rs) | Menyatukan router publik/private, session layer Redis, state PostgreSQL, JWT dan middleware autentikasi. |
| [login.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/login.rs) | Mendaftarkan `POST /api/auth/login` sebagai endpoint publik. |
| [session.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/session.rs) | Mendaftarkan pembacaan session dan logout. |
| [profile.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/profile.rs) | Mendaftarkan perubahan username dan password pengguna terautentikasi. |
| [laptops.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/laptops.rs) | Mendaftarkan daftar/detail/CRUD laptop dan pembelian. |
| [admin.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/admin.rs) | Mendaftarkan operasi akun dan daftar role untuk dashboard admin. |
| [health.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/health.rs) | Mendaftarkan pemeriksaan health publik. |
| [pages.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/pages.rs) | Menyajikan aplikasi frontend dan redirect halaman. |
| [assets.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/endpoin/assets.rs) | Menyajikan CSS/JS/SVG yang di-allowlist dari asset frontend. |

## Sintaks routing

```rust
Router::new()
    .route("/health", get(system::cek_kesehatan))
```

`Router::new()` membuat router; `.route(path, ...)` menghubungkan URL ke handler; `get`, `post`, `patch`, dan `delete` memilih method. `merge()` menggabungkan router fitur. `with_state(...)` memasang state bersama, sedangkan `.layer(...)` menambahkan middleware/layer. Handler dan pemeriksaan bisnis berada di `src/handlers/`, bukan di file routes.

## Batas akses

Login, halaman frontend, aset, dan health check berada di router publik. Route API lain dimasukkan ke router privat yang diberi middleware. Role spesifik diperiksa policy auth. Daftar method, URL, payload, dan status response ada di [dokumentasi endpoint](../../../backend/endpoin.md).

### Ilustrasi route

![URL bertemu handler dan policy](../ilustrasi/halaman/42-routes.svg "Route publik dan terlindungi")
