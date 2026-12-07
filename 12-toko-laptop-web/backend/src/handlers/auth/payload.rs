// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/handlers/auth-modules.md
//! Bentuk body JSON untuk endpoint autentikasi dan akun.
use serde::Deserialize;

/// Kredensial login.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CredentialsPayload {
    pub(super) username: String,
    pub(super) password: String,
}

/// Payload endpoint login.
pub type LoginPayload = CredentialsPayload;

/// Body JSON untuk membuat akun buyer atau restocker oleh admin.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CreateUserPayload {
    pub(super) username: String,
    pub(super) password: String,
    pub(super) role: crate::auth::role::UserRole,
}

/// Body JSON untuk mengubah role akun.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct UpdateUserRolePayload {
    pub(super) role: crate::auth::role::UserRole,
}

/// Body JSON untuk mengubah nama akun sendiri.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct UpdateProfilePayload {
    pub(super) username: String,
}

/// Body JSON untuk mengganti password dengan verifikasi password saat ini.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct UpdatePasswordPayload {
    pub(super) current_password: String,
    pub(super) new_password: String,
    pub(super) confirm_password: String,
}
