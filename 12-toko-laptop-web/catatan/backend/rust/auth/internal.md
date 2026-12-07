# Implementasi Internal Autentikasi

> **Navigasi:** [Indeks backend](../../README.md) · [Modul auth](mod.md) · [Repository user](../repositories/user-repository.md)

Halaman ini menjelaskan file implementasi internal autentikasi yang dipisah menurut tugasnya. `auth/mod.rs` mengekspor jalur publik; kode di bawah menangani akun, migrasi password lama, hashing, aturan role, dan registry JWT Redis.

## `accounts.rs` — operasi akun

**Source:** [accounts.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/auth/accounts.rs)

`siapkan_pengguna_admin` membuat admin awal bila belum ada; `daftarkan_pengguna_dengan_peran` membuat akun dengan role yang diizinkan; `verifikasi_kredensial` memeriksa password hash; fungsi autentikasi lain mengubah role, username, atau password. Semua query diteruskan ke `user_repository`; password baru di-hash sebelum penyimpanan.

Sintaks penting: `async fn` menunggu operasi database/Argon2; `Result<T, E>` memisahkan sukses dan kegagalan; `?` meneruskan `Err`; `Option<T>` menyatakan hasil yang mungkin tidak ditemukan.

## `migration.rs` — upgrade password legacy

**Source:** [migration.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/auth/migration.rs)

Modul memeriksa kolom password legacy, mengambil advisory lock PostgreSQL agar proses startup paralel tidak menjalankan migrasi yang sama, meng-hash data lama, lalu meminta repository menyelesaikan migrasi kolom. Error migrasi dan error saat melepas lock ditangani eksplisit.

Sintaks utama: `match` menangani hasil migrasi dan unlock secara terpisah; `?` meneruskan error; fungsi async memakai `.await` untuk query.

## `password.rs` — hashing Argon2id

**Source:** [password.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/auth/password.rs)

Fungsi privat membuat hash dengan salt acak dan memverifikasi password terhadap hash. Operasi CPU dipindahkan ke `tokio::task::spawn_blocking` agar tidak menghambat executor async. Hash disimpan dalam format encoded yang juga menyertakan salt dan parameter algoritma.

`move` memindahkan nilai yang dibutuhkan ke closure; `.await??` menunggu task lalu meneruskan error task dan error Argon2. `PasswordHasher`/`PasswordVerifier` adalah trait yang menyediakan method hashing/verifikasi.

## `role.rs` — parsing dan policy role

**Source:** [role.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/auth/role.rs)

`UserRole` mewakili `Admin`, `Buyer`, dan `Restocker`. Implementasi `FromStr` mengubah teks request/database menjadi enum tervalidasi; `Display` membuat representasi teks; method policy menentukan apakah role boleh mengakses method/path tertentu.

`enum` membatasi nilai ke varian yang dikenal; `impl Trait for Type` mengimplementasikan perilaku trait; `Result<Self, Self::Err>` dapat menyatakan teks role yang tidak valid sebagai error.

## `token_store.rs` — registry JWT Redis

**Source:** [token_store.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/auth/token_store.rs)

`JwtTokenStore` menyimpan ID token (`jti`) bersama ID pengguna dengan TTL sesuai expiry claim. Middleware hanya menerima JWT yang signature/claim-nya valid dan registry-nya cocok. Logout menghapus registry token; JWT mentah tidak disimpan di Redis.

`SystemTime::now().duration_since(UNIX_EPOCH)` mengubah waktu saat ini menjadi detik Unix; tipe `Duration` dan `u64` digunakan untuk menghitung TTL. Detail key dan perintah inspeksi ada di [catatan Redis](redis.md).

## Alur hubungan

```text
login → accounts/verifikasi → password
      → jwt::terbitkan + token_store::simpan → response/session
request → middleware → token_store + role → handler
logout → token_store::cabut + session::hapus
```

Seluruh kebijakan akses tetap diperiksa backend, walaupun frontend menyembunyikan kontrol yang tidak sesuai role.
