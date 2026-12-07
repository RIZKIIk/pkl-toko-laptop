# `database.rs` — Menjalankan Migration SQLx

> **Navigasi:** [Indeks backend](../README.md) · [Startup](main.md) · [Skema database](database/initial-schema.md)

**Buka source:** [database.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/database.rs)

## Gambaran besar

`jalankan_migrasi(pool)` memanggil runner migration SQLx untuk semua berkas di `backend/database/migrations`. Fungsi ini menerima pool yang sudah dibuat konfigurasi, lalu mengembalikan error ke caller bila salah satu migration gagal. `main.rs` menjalankannya sebelum aplikasi menerima request.

## Sintaks yang digunakan

- `async fn ... -> Result<(), Box<dyn Error + Send + Sync>>` adalah fungsi asynchronous dengan hasil sukses tanpa nilai tambahan atau error.
- `&PgPool` meminjam pool koneksi tanpa mengambil alih ownership.
- `.await` menunggu kerja I/O SQLx; `?` mengembalikan error dari fungsi pada pemanggil.
- `sqlx::migrate!` menanamkan migration saat kompilasi dan `.run(pool)` menerapkannya ke database.

## Urutan sistem

```text
AppConfig → PgPool → jalankan_migrasi → upgrade password lama → router
```

Skema target, urutan migration, constraint, dan backup dijelaskan di [skema database final](database/initial-schema.md). File migration yang sudah berjalan tidak boleh diedit; perubahan berikutnya perlu migration baru.
