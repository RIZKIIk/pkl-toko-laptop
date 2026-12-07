# `purchase_response.rs` — JSON Struk

> **Navigasi:** [Indeks presenter](../../../../README.md) · [Model pembelian](../models/purchase.md) · [Handler pembelian](../handlers/laptops/buy.md)

**Buka source:** [purchase_response.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/presenters/purchase_response.rs)

## Gambaran besar

`struk_ke_objek(receipt)` mengubah `PurchaseReceipt` menjadi object JSON dengan nama field yang menjadi kontrak response endpoint pembelian. Lapisan presenter mencegah handler menyusun JSON secara manual dan memisahkan bentuk database dari bentuk API.

## Sintaks Rust dan JSON

- Parameter `&PurchaseReceipt` meminjam model agar tidak memindahkan ownership.
- Return `serde_json::Value` cocok untuk menyusun object JSON dinamis.
- `json!({ ... })` membuat object JSON; ekspresi Rust di dalam value dievaluasi menjadi field JSON.
- Nilai snapshot, jumlah, harga, status pembayaran, dan timestamp dipetakan ke key yang dibaca frontend.

Pastikan perubahan nama key disinkronkan dengan receipt renderer frontend dan contoh response di [dokumentasi endpoint](../../../../backend/endpoin.md).
