// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/endpoin-modules.md
//! Endpoint administrasi akun dan daftar role.
use axum::{
    Router,
    routing::{delete, get, patch},
};
use sqlx::PgPool;

use crate::handlers::auth;

pub(super) fn router() -> Router<PgPool> {
    Router::<PgPool>::new()
        .route("/api/admin/roles", get(auth::daftar_peran_admin))
        .route(
            "/api/admin/users",
            get(auth::daftar_pengguna).post(auth::buat_pengguna),
        )
        .route(
            "/api/admin/users/{username}/role",
            patch(auth::ubah_peran_pengguna),
        )
        .route("/api/admin/users/{username}", delete(auth::hapus_pengguna))
}
