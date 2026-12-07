// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/endpoin-modules.md
//! Endpoint login publik.
use axum::{Router, routing::post};
use sqlx::PgPool;

use crate::handlers::auth;

pub(super) fn router() -> Router<PgPool> {
    Router::<PgPool>::new().route("/api/auth/login", post(auth::masuk))
}
