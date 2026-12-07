# `src/auth/response.rs`

> **Navigasi:** [Indeks catatan](../../README.md) · [README proyek](../../../../backend/README.md) · [Endpoint API](../../../../backend/endpoin.md)

![Ilustrasi pembentukan response autentikasi](../../ilustrasi/halaman/53-auth-response.svg "Helper menghasilkan JSON sukses atau error dengan status HTTP")

[Buka source `response.rs`](../../../../backend/src/auth/response.rs)

## Tanggung jawab

Modul ini menyediakan helper pembentuk response HTTP JSON untuk handler dan middleware autentikasi.

| Helper | Dipakai saat | Status |
| --- | --- | --- |
| `respons_gagal(status, message)` | Proses gagal | Ditentukan pemanggil |
| `respons_berhasil(body)` | Proses berhasil | `200 OK` |

Kedua fungsi mengubah data menjadi `axum::response::Response`. Helper error menghasilkan JSON dengan field `status: "error"` dan `message`; helper sukses mengirim nilai JSON yang diberikan. Bentuk response ini dipertahankan agar perubahan lokasi modul tidak mengubah kontrak API.

**Buka file source langsung:** [backend/src/auth/response.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/auth/response.rs)
