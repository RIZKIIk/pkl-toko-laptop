# `handlers/system.rs`

> **Navigasi:** [Indeks catatan](../../README.md) · [README proyek](../../../../backend/README.md) · [Endpoint API](../../../../backend/endpoin.md)

![Ilustrasi: Health check: sinyal HTTP saja](../../ilustrasi/halaman/24-system.svg "Health check: sinyal HTTP saja")


[Buka source `system.rs`](../../../../backend/src/handlers/system.rs)

## Tujuan

Berisi health check publik untuk memastikan server HTTP merespons. Fungsi ini tidak mengubah data dan **tidak** memeriksa koneksi database.

## Ilustrasi request

```text
GET /health → health() → JSON status → 200 OK
```

## Import

| Sintaks | Arti di file ini |
| --- | --- |
| `use axum::Json;` | Mengimpor pembungkus response JSON dari Axum. |
| `use serde_json::{Value, json};` | Mengimpor tipe JSON dinamis `Value` dan macro `json!` untuk membuat object JSON. Kurung kurawal mengimpor beberapa nama dari modul yang sama. |

## Fungsi

### `cek_kesehatan()`

Deklarasi `pub async fn cek_kesehatan() -> Json<Value>` dibaca seperti ini:

- `pub` membuat fungsi dapat dipanggil dari modul route.
- `async` menandai fungsi asynchronous agar cocok dengan handler Axum. Fungsi ini tidak memiliki `.await` karena tidak menunggu operasi lain.
- `fn cek_kesehatan()` mendeklarasikan fungsi tanpa argumen. Karena tidak ada `State`, parameter path, atau payload, handler ini tidak membaca database maupun body request.
- `-> Json<Value>` menyatakan tipe hasil: JSON Axum yang berisi nilai JSON umum, bukan struct khusus.
- `Json(json!({...}))` membuat object dari macro `json!`, lalu membungkusnya sebagai response JSON. Field `status` dan `service` adalah pasangan nama dan nilai.

Fungsi ini langsung mengembalikan `{"status":"ok","service":"toko-laptop-app"}`.

| Hasil | Makna |
| --- | --- |
| `200 OK` dengan `status: "ok"` | Proses server menerima dan menjawab request HTTP. |
| Tidak ada hasil dari database | Database bisa saja bermasalah meskipun endpoint ini tetap sukses. |

Pemeriksaan koneksi PostgreSQL dilakukan saat startup. Jika dibutuhkan health check database, perilaku tersebut belum tersedia pada endpoint ini.

## Route

Fungsi ini dipasang sebagai `GET /health` di [`endpoin/health.rs`](../../../../backend/src/endpoin/health.rs).

**Buka file source langsung:** [backend/src/handlers/system.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/system.rs)
