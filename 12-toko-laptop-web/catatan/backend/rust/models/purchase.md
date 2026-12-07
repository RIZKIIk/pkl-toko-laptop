# `purchase.rs` — Model Struk Pembelian

> **Navigasi:** [Indeks model](../../../../README.md) · [Handler pembelian](../handlers/laptops/buy.md) · [Presenter struk](../presenters/purchase-response.md)

**Buka source:** [purchase.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/models/purchase.rs)

## Gambaran besar

`PurchaseReceipt` merepresentasikan satu baris hasil pembelian yang dikembalikan query repository. Model ini adalah struktur data internal antara SQLx dan presenter, bukan HTML dan bukan payload request.

## Sintaks Rust

- `pub struct` membuat tipe dapat dipakai modul lain dalam crate.
- `#[derive(sqlx::FromRow)]` meminta SQLx memetakan kolom hasil query ke field struct berdasarkan nama dan tipe.
- Field bertipe `Option<T>` menyatakan foreign key terkait dapat kosong setelah akun atau laptop dihapus.
- Tipe integer (`i64`, `i32`) dipakai untuk nilai uang/jumlah bulat, bukan floating-point.

Repository mengisi model ini melalui query `RETURNING`; [presenter struk](../presenters/purchase-response.md) membentuk JSON publik dan [migration](../database/initial-schema.md) menetapkan constraint data.
