//! Handler HTTP dikelompokkan menurut resource dan operasi request.
// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/handlers/mod.md
pub mod auth;
pub mod laptops;
pub mod system;

// Jalur lama dipertahankan agar pemakai crate tidak perlu bermigrasi sekaligus.
pub use auth::{
    buat_pengguna, daftar_pengguna, daftar_peran_admin, hapus_pengguna, keluar, masuk,
    pengguna_saat_ini, ubah_password, ubah_peran_pengguna, ubah_profil,
};
pub use laptops::{
    ambil_laptop, beli_laptop, daftar_laptop, hapus_laptop, tambah_laptop, ubah_laptop,
};
pub use system::cek_kesehatan;
