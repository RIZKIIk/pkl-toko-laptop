# Submodul Handler Autentikasi

> **Navigasi:** [Indeks backend](../../README.md) · [Handler auth](auth.md) · [Modul autentikasi](../auth/mod.md) · [Endpoint](../../../../backend/endpoin.md)

`handlers/auth.rs` menjadi pintu masuk modul; implementasi fitur yang lebih besar berada pada direktori `handlers/auth/`.

## File implementasi

| File | Peran |
| --- | --- |
| [admin.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/auth/admin.rs) | Daftar akun, pembuatan akun, daftar role, perubahan role, dan penghapusan akun admin. |
| [login.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/auth/login.rs) | Memvalidasi payload login, memeriksa kredensial, lalu menerbitkan JWT dan session. |
| [payload.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/auth/payload.rs) | Struct request JSON untuk kredensial, buat user, perubahan role, profil, dan password. |
| [profile.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/auth/profile.rs) | Mengubah username atau password milik identitas aktif dan memperbarui session/token bila diperlukan. |
| [session.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/auth/session.rs) | Mengembalikan identitas aktif dan menangani logout. |
| [shared.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/auth/shared.rs) | Helper validasi/response yang digunakan beberapa handler auth. |

## Cara membaca handler Axum

- `State(pool): State<PgPool>` mengambil pool database yang dipasang pada router.
- `Extension(identity): Extension<AuthIdentity>` mengambil identitas yang telah diverifikasi middleware.
- `Json(payload): Json<SomePayload>` mendeserialisasi JSON request ke struct.
- `Path(username): Path<String>` atau `Path(id): Path<i64>` mengambil parameter URL.
- `Response` dan `StatusCode` menentukan body serta status HTTP; `Result<..., ApiError>` memungkinkan jalur gagal diterjemahkan secara konsisten.
- `#[derive(Deserialize)]` membuat struct dapat dibaca dari JSON; nama field dipetakan dari key JSON.

Handler menyusun alur HTTP, sedangkan password, session, role, dan query tetap dipisahkan ke auth service, session/JWT, serta repository. Kontrak API lengkap ada di [endpoin.md](../../../../backend/endpoin.md).
