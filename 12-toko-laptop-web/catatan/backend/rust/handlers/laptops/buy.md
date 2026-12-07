# `buy.rs` — Pembelian Laptop

> **Navigasi:** [Handler laptop](mod.md) · [Repository laptop](../../repositories/laptop-repository.md) · [Struk response](../../presenters/purchase-response.md)

**Buka source:** [buy.rs](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/backend/src/handlers/laptops/buy.rs)

## Gambaran besar

`beli_laptop` menangani `POST /api/laptops/{id}/buy`. Handler menerima `PgPool`, identitas pengguna, ID dari path, dan payload jumlah/metode pembayaran. Handler meneruskan validasi input serta pembelian atomik ke repository, lalu membentuk JSON struk melalui presenter.

Pembayaran adalah simulasi: tidak ada gateway eksternal atau pemindahan uang. Server memeriksa stok dan membuat record pembelian dalam transaksi database.

## Sintaks dan alur

- `#[derive(Deserialize)]` membuat `BuyLaptopPayload` dapat dibuat dari body JSON.
- Axum extractor `State`, `Extension`, `Path`, dan `Json` membongkar bagian request ke parameter fungsi.
- `async fn` menunggu query; `.await` menunggu repository; `?` meneruskan error ke `ApiError`.
- Tipe `Result<Json<Value>, ApiError>` membedakan response JSON berhasil dari error HTTP.

```text
POST + id + {jumlah, metode_pembayaran}
→ validasi payload
→ repository transaksi cek stok + kurangi stok + insert purchases
→ presenter struk
→ JSON 201
```

Field receipt memakai snapshot username, nama/merek laptop, harga satuan, jumlah, total, dan metode pembayaran. Bentuk table/constraint dijelaskan di [skema database](../../database/initial-schema.md).
