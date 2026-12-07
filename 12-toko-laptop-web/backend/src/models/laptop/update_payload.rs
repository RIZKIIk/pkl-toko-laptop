//! Body JSON dengan field opsional untuk mengubah sebagian data laptop.
// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/models/laptop/update-payload.md
use serde::Deserialize;

/// Data parsial yang diterima oleh `PATCH /api/laptops/{id}`.
#[derive(Debug, Deserialize)]
pub struct UpdateLaptopPayload {
    /// Nama baru; `None` berarti nilai lama dipertahankan.
    pub nama: Option<String>,
    /// Merek baru; `None` berarti nilai lama dipertahankan.
    pub merek: Option<String>,
    /// Deskripsi baru; `None` berarti nilai lama dipertahankan.
    pub deskripsi: Option<String>,
    /// Harga baru; `None` berarti nilai lama dipertahankan.
    pub harga: Option<i64>,
    /// Stok baru; `None` berarti nilai lama dipertahankan.
    pub stok: Option<i32>,
}
