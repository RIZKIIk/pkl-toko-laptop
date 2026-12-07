# `src/presenters/mod.rs`

> **Navigasi:** [Indeks catatan](../../README.md) · [README proyek](../../../../backend/README.md) · [Endpoint API](../../../../backend/endpoin.md)

![Ilustrasi: Modul presenter mengekspos formatter](../../ilustrasi/halaman/35-mod.svg "Modul presenter mengekspos formatter")


[Buka source `presenters/mod.rs`](../../../../backend/src/presenters/mod.rs)

## Tujuan

File ini menyusun modul presenter. Presenter mengubah entity internal menjadi nilai yang akan dikirim sebagai JSON, tetapi tidak memilih status HTTP dan tidak menjalankan query database.

## Deklarasi modul

```rust
pub mod laptop_response;

mod rupiah;
```

| Deklarasi | Lokasi implementasi | Visibilitas | Kegunaan |
| --- | --- | --- | --- |
| `pub mod laptop_response;` | `laptop_response.rs` | Bisa diakses handler melalui `presenters::laptop_response`. | Mengubah `Laptop` menjadi array atau object JSON. |
| `mod rupiah;` | `rupiah.rs` | Detail internal modul presenter. | Mengubah integer harga menjadi teks Rupiah. |

Kata `mod` mendaftarkan file sebagai modul. Kata `pub` pada `laptop_response` membuka jalur modul untuk handler. `rupiah` tetap privat; meskipun fungsi `formatkan_rupiah` sendiri bertanda `pub`, modul induknya tidak diekspor, sehingga pemanggil dari luar `presenters` tidak dapat mengaksesnya lewat jalur crate.

## Hubungan antar-presenter

```text
Laptop dari repository
       ↓
laptop_response::laptop_ke_array / laptop_ke_objek
       ↓ memakai
rupiah::formatkan_rupiah
       ↓
serde_json::Value untuk handler
```

`pub mod` dan `pub fn` mengatur visibilitas, sedangkan `mod rupiah` membatasi jalur modul. `use` di file lain dapat mempersingkat jalur nama, tetapi tidak mengubah visibilitasnya. Kedua fungsi presenter menerima `&Laptop` (pinjaman, bukan mengambil alih entity) dan mengembalikan `serde_json::Value`; macro `json!` menyusun array/object JSON dari field model.

GET daftar, GET detail, dan PATCH memakai array berurutan `[id, nama, merek, harga, stok, deskripsi]`. POST memakai object dengan nama field. Perbedaan tersebut adalah kontrak API saat ini; handler menentukan kapan setiap presenter dipakai.

## File terkait

- [Presenter laptop](laptop-response.md) menjelaskan pemetaan field dan bentuk JSON.
- [Formatter Rupiah](rupiah.md) menjelaskan tanda dan pemisah ribuan.
- [Handler create](../handlers/laptops/create.md) memakai object response.
- [Handler read](../handlers/laptops/read.md) dan [update](../handlers/laptops/update.md) memakai array response.

**Buka file source langsung:** [backend/src/presenters/mod.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/presenters/mod.rs)
