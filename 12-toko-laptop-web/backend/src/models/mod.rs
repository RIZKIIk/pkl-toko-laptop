//! Model dan payload request yang digunakan bersama oleh lapisan backend.
// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/models/mod.md
pub mod laptop;
pub mod purchase;

pub use laptop::{CreateLaptopPayload, Laptop, UpdateLaptopPayload};
pub use purchase::PurchaseReceipt;
