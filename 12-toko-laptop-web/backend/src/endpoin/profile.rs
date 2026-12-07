// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/endpoin-modules.md
//! Endpoint untuk mengubah username dan password akun sendiri.
use axum::{Router, routing::patch};
use sqlx::PgPool;

use crate::handlers::auth;

pub(super) fn router() -> Router<PgPool> {
    Router::<PgPool>::new()
        .route("/api/auth/profile", patch(auth::ubah_profil))
        .route("/api/auth/password", patch(auth::ubah_password))
}
