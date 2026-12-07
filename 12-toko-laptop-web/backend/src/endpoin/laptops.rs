// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/endpoin-modules.md
//! Endpoint katalog dan operasi inventaris laptop.
use axum::{
    Router,
    routing::{get, post},
};
use sqlx::PgPool;

use crate::handlers::laptops;

pub(super) fn router() -> Router<PgPool> {
    Router::<PgPool>::new()
        .route(
            "/api/laptops",
            get(laptops::daftar_laptop).post(laptops::tambah_laptop),
        )
        .route(
            "/api/laptops/{id}",
            get(laptops::ambil_laptop)
                .patch(laptops::ubah_laptop)
                .delete(laptops::hapus_laptop),
        )
        .route("/api/laptops/{id}/buy", post(laptops::beli_laptop))
}
