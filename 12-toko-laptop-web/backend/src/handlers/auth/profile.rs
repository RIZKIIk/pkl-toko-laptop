// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/handlers/auth-modules.md
//! Handler perubahan nama profil dan password akun aktif.
use axum::{Extension, Json, extract::State, http::StatusCode, response::Response};
use serde_json::json;
use sqlx::PgPool;
use tower_sessions::Session;

use crate::{
    auth::{
        self,
        middleware::AuthIdentity,
        response,
        session::{self as session_service, SESSION_USERNAME_KEY},
    },
    repositories::user_repository,
};

use super::{
    payload::{UpdatePasswordPayload, UpdateProfilePayload},
    shared::validasi_nama_pengguna,
};

const PASSWORD_MIN_LENGTH: usize = 8;
const PASSWORD_MAX_LENGTH: usize = 128;

/// Mengubah username milik akun yang sedang terautentikasi.
pub async fn ubah_profil(
    State(pool): State<PgPool>,
    Extension(identity): Extension<AuthIdentity>,
    session: Session,
    Json(payload): Json<UpdateProfilePayload>,
) -> Response {
    let username = match validasi_nama_pengguna(&payload.username) {
        Ok(username) => username,
        Err(message) => return response::respons_gagal(StatusCode::BAD_REQUEST, message),
    };

    if username == identity.username {
        return response::respons_berhasil(json!({
            "status": "success",
            "message": "Nama pengguna tidak berubah",
            "data": { "username": identity.username }
        }));
    }

    match user_repository::ubah_nama_pengguna(&pool, identity.user_id, username).await {
        Ok(Some(username)) => {
            match session_service::identitas_sesi(&session).await {
                Ok(Some(session_identity)) if session_identity.username == identity.username => {
                    if let Err(error) = session.insert(SESSION_USERNAME_KEY, &username).await {
                        eprintln!("Gagal menyelaraskan username pada session: {error}");
                    }
                }
                Ok(Some(_)) => {}
                Ok(None) => {}
                Err(error) => {
                    eprintln!("Gagal memeriksa session saat mengganti username: {error}");
                }
            }
            response::respons_berhasil(json!({
                "status": "success",
                "message": "Nama pengguna berhasil diperbarui",
                "data": { "username": username }
            }))
        }
        Ok(None) => response::respons_gagal(StatusCode::NOT_FOUND, "Akun tidak ditemukan"),
        Err(sqlx::Error::Database(error)) if error.code().as_deref() == Some("23505") => {
            response::respons_gagal(StatusCode::CONFLICT, "Nama pengguna sudah digunakan")
        }
        Err(error) => {
            eprintln!("Gagal mengubah username akun: {error}");
            response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat mengubah nama pengguna",
            )
        }
    }
}

/// Mengganti password setelah password saat ini terverifikasi.
pub async fn ubah_password(
    State(pool): State<PgPool>,
    Extension(identity): Extension<AuthIdentity>,
    Json(payload): Json<UpdatePasswordPayload>,
) -> Response {
    if payload.current_password.is_empty() {
        return response::respons_gagal(StatusCode::BAD_REQUEST, "Password saat ini wajib diisi");
    }

    let new_password_length = payload.new_password.chars().count();
    if new_password_length < PASSWORD_MIN_LENGTH {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Password baru minimal 8 karakter",
        );
    }
    if new_password_length > PASSWORD_MAX_LENGTH {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Password baru maksimal 128 karakter",
        );
    }
    if payload.new_password != payload.confirm_password {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Konfirmasi password baru tidak sama",
        );
    }
    if payload.new_password == payload.current_password {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Password baru harus berbeda dari password saat ini",
        );
    }

    match auth::ubah_kata_sandi(
        &pool,
        identity.user_id,
        &identity.username,
        &payload.current_password,
        &payload.new_password,
    )
    .await
    {
        Ok(true) => response::respons_berhasil(json!({
            "status": "success",
            "message": "Password berhasil diperbarui"
        })),
        Ok(false) => {
            response::respons_gagal(StatusCode::BAD_REQUEST, "Password saat ini tidak sesuai")
        }
        Err(error) => {
            eprintln!("Gagal mengubah password akun: {error}");
            response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat mengubah password",
            )
        }
    }
}
