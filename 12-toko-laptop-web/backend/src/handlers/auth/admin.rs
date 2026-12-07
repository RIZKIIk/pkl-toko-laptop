// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/handlers/auth-modules.md
//! Handler administrasi akun dan role pengguna.
use axum::{
    Json,
    extract::{Extension, Path, State},
    http::StatusCode,
    response::{IntoResponse, Response},
};
use serde_json::json;
use sqlx::PgPool;

use crate::auth::{self, middleware::AuthIdentity, response, role::UserRole};
use crate::repositories::user_repository;

use super::{
    payload::{CreateUserPayload, UpdateUserRolePayload},
    shared::validasi_nama_pengguna,
};

/// Mengambil seluruh akun untuk ditampilkan pada halaman admin.
pub async fn daftar_pengguna(State(pool): State<PgPool>) -> Response {
    match user_repository::daftar_pengguna(&pool).await {
        Ok(users) => response::respons_berhasil(json!({
            "status": "success",
            "data": users
                .into_iter()
                .map(|(id, username, role)| json!({
                    "id": id,
                    "username": username,
                    "role": role,
                }))
                .collect::<Vec<_>>()
        })),
        Err(error) => {
            eprintln!("Gagal mengambil daftar pengguna: {error}");
            response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat memuat daftar pengguna",
            )
        }
    }
}

/// Membuat akun buyer/restocker melalui endpoint khusus admin.
pub async fn buat_pengguna(
    State(pool): State<PgPool>,
    Json(payload): Json<CreateUserPayload>,
) -> Response {
    let username = match validasi_nama_pengguna(&payload.username) {
        Ok(username) => username,
        Err(message) => return response::respons_gagal(StatusCode::BAD_REQUEST, message),
    };
    if payload.password.is_empty() {
        return response::respons_gagal(StatusCode::BAD_REQUEST, "Password wajib diisi");
    }
    if payload.role == UserRole::Admin {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Role admin hanya dapat ditetapkan melalui konfigurasi server",
        );
    }

    match auth::daftarkan_pengguna_dengan_peran(&pool, username, &payload.password, payload.role)
        .await
    {
        Ok(true) => (
            StatusCode::CREATED,
            Json(json!({
                "status": "success",
                "message": "Akun berhasil dibuat",
                "data": { "username": username, "role": payload.role }
            })),
        )
            .into_response(),
        Ok(false) => response::respons_gagal(StatusCode::CONFLICT, "Username sudah digunakan"),
        Err(error) => {
            eprintln!("Gagal membuat akun dengan role: {error}");
            response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat membuat akun",
            )
        }
    }
}

/// Memberi UI admin daftar role yang dapat dipilih saat membuat akun.
pub async fn daftar_peran_admin() -> Response {
    let roles = UserRole::dapat_dibuat_admin()
        .iter()
        .map(|role| {
            json!({
                "value": role.sebagai_teks(),
                "label": role.nama_tampilan(),
                "description": role.deskripsi()
            })
        })
        .collect::<Vec<_>>();

    response::respons_berhasil(json!({
        "status": "success",
        "data": { "roles": roles }
    }))
}

/// Mengubah role pengguna menjadi buyer/restocker tanpa membatalkan JWT aktif.
pub async fn ubah_peran_pengguna(
    State(pool): State<PgPool>,
    Extension(identity): Extension<AuthIdentity>,
    Path(username): Path<String>,
    Json(payload): Json<UpdateUserRolePayload>,
) -> Response {
    let username = match validasi_nama_pengguna(&username) {
        Ok(username) => username,
        Err(message) => return response::respons_gagal(StatusCode::BAD_REQUEST, message),
    };
    if username == identity.username {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Role akun yang sedang digunakan tidak dapat diubah",
        );
    }
    if payload.role == UserRole::Admin {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Role admin hanya dapat ditetapkan melalui konfigurasi server",
        );
    }

    match auth::ubah_peran_pengguna(&pool, username, payload.role).await {
        Ok(true) => response::respons_berhasil(json!({
            "status": "success",
            "message": "Role pengguna berhasil diperbarui",
            "data": { "username": username, "role": payload.role }
        })),
        Ok(false) => response::respons_gagal(StatusCode::NOT_FOUND, "Pengguna tidak ditemukan"),
        Err(error) => {
            eprintln!("Gagal mengubah role pengguna: {error}");
            response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat mengubah role pengguna",
            )
        }
    }
}

/// Menghapus akun buyer/restocker setelah memeriksa akun aktif dan target role.
pub async fn hapus_pengguna(
    State(pool): State<PgPool>,
    Extension(identity): Extension<AuthIdentity>,
    Path(username): Path<String>,
) -> Response {
    let username = match validasi_nama_pengguna(&username) {
        Ok(username) => username,
        Err(message) => return response::respons_gagal(StatusCode::BAD_REQUEST, message),
    };

    let target = match user_repository::cari_identitas_pengguna_berdasarkan_nama(&pool, username)
        .await
    {
        Ok(Some(target)) => target,
        Ok(None) => return response::respons_gagal(StatusCode::NOT_FOUND, "Akun tidak ditemukan"),
        Err(error) => {
            eprintln!("Gagal memeriksa akun sebelum penghapusan: {error}");
            return response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat memeriksa akun",
            );
        }
    };

    if target.0 == identity.user_id {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Akun yang sedang digunakan tidak dapat dihapus",
        );
    }
    if target.1 == UserRole::Admin {
        return response::respons_gagal(
            StatusCode::BAD_REQUEST,
            "Akun admin tidak dapat dihapus dari halaman ini",
        );
    }

    match user_repository::hapus_pengguna(&pool, target.0, identity.user_id).await {
        Ok(true) => response::respons_berhasil(json!({
            "status": "success",
            "message": "Akun berhasil dihapus",
            "data": { "id": target.0, "username": username }
        })),
        Ok(false) => response::respons_gagal(StatusCode::NOT_FOUND, "Akun tidak ditemukan"),
        Err(error) => {
            eprintln!("Gagal menghapus akun pengguna: {error}");
            response::respons_gagal(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Terjadi kesalahan saat menghapus akun",
            )
        }
    }
}
