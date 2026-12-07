//! Query database khusus untuk tabel `users`.
// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/repositories/user-repository.md
use sqlx::PgPool;

use crate::auth::role::UserRole;

fn decode_role(role: String) -> Result<UserRole, sqlx::Error> {
    role.parse::<UserRole>().map_err(|error| {
        sqlx::Error::Decode(std::io::Error::new(std::io::ErrorKind::InvalidData, error).into())
    })
}

/// Mengambil hash password yang tersimpan untuk username.
pub async fn cari_hash_kata_sandi(
    pool: &PgPool,
    username: &str,
) -> Result<Option<String>, sqlx::Error> {
    sqlx::query_scalar("SELECT password_hash FROM public.users WHERE username = $1")
        .bind(username)
        .fetch_optional(pool)
        .await
}

/// Memeriksa apakah database sudah memiliki akun admin.
pub async fn ada_pengguna_admin(pool: &PgPool) -> Result<bool, sqlx::Error> {
    sqlx::query_scalar("SELECT EXISTS (SELECT 1 FROM public.users WHERE role = 'admin')")
        .fetch_one(pool)
        .await
}

/// Mengambil password lama yang belum di-hash untuk proses upgrade startup.
pub async fn cari_kata_sandi_lama(pool: &PgPool) -> Result<Vec<(i64, String)>, sqlx::Error> {
    sqlx::query_as(
        "SELECT id, legacy_password FROM public.users \
         WHERE password_hash IS NULL AND legacy_password IS NOT NULL ORDER BY id",
    )
    .fetch_all(pool)
    .await
}

/// Memeriksa apakah upgrade skema password lama masih perlu diselesaikan.
pub async fn punya_kolom_kata_sandi_lama(pool: &PgPool) -> Result<bool, sqlx::Error> {
    sqlx::query_scalar(
        "SELECT EXISTS ( \
             SELECT 1 FROM information_schema.columns \
             WHERE table_schema = 'public' \
               AND table_name = 'users' \
               AND column_name = 'legacy_password' \
         )",
    )
    .fetch_one(pool)
    .await
}

/// Mengganti password lama dengan hash tanpa menimpa hasil migrasi paralel.
pub async fn perbarui_hash_kata_sandi_lama(
    pool: &PgPool,
    id: i64,
    password_hash: &str,
) -> Result<(), sqlx::Error> {
    sqlx::query(
        "UPDATE public.users \
         SET password_hash = $2, legacy_password = NULL \
         WHERE id = $1 AND password_hash IS NULL",
    )
    .bind(id)
    .bind(password_hash)
    .execute(pool)
    .await?;

    Ok(())
}

/// Memastikan semua akun memiliki hash dan menghapus kolom legacy.
pub async fn tuntaskan_migrasi_hash_kata_sandi(pool: &PgPool) -> Result<(), sqlx::Error> {
    sqlx::query("ALTER TABLE public.users ALTER COLUMN password_hash SET NOT NULL")
        .execute(pool)
        .await?;
    sqlx::query("ALTER TABLE public.users DROP COLUMN legacy_password")
        .execute(pool)
        .await?;

    Ok(())
}

/// Mengambil ID dan role aktif untuk username session.
pub async fn cari_identitas_pengguna_berdasarkan_nama(
    pool: &PgPool,
    username: &str,
) -> Result<Option<(i64, UserRole)>, sqlx::Error> {
    let user: Option<(i64, String)> =
        sqlx::query_as("SELECT id, role FROM public.users WHERE username = $1")
            .bind(username)
            .fetch_optional(pool)
            .await?;

    user.map(|(user_id, role)| decode_role(role).map(|role| (user_id, role)))
        .transpose()
}

/// Mengambil username dan role terbaru berdasarkan ID pengguna.
pub async fn cari_pengguna_berdasarkan_id(
    pool: &PgPool,
    user_id: i64,
) -> Result<Option<(String, UserRole)>, sqlx::Error> {
    let user = sqlx::query_as::<_, (String, String)>(
        "SELECT username, role FROM public.users WHERE id = $1",
    )
    .bind(user_id)
    .fetch_optional(pool)
    .await?;

    user.map(|(username, role)| decode_role(role).map(|role| (username, role)))
        .transpose()
}

/// Mengambil seluruh akun beserta role untuk halaman administrasi pengguna.
pub async fn daftar_pengguna(pool: &PgPool) -> Result<Vec<(i64, String, UserRole)>, sqlx::Error> {
    let users: Vec<(i64, String, String)> =
        sqlx::query_as("SELECT id, username, role FROM public.users ORDER BY id ASC")
            .fetch_all(pool)
            .await?;

    users
        .into_iter()
        .map(|(id, username, role)| Ok((id, username, decode_role(role)?)))
        .collect()
}

/// Mengubah role tanpa membatalkan JWT yang sudah diterbitkan.
pub async fn ubah_peran_pengguna(
    pool: &PgPool,
    username: &str,
    role: UserRole,
) -> Result<bool, sqlx::Error> {
    let updated_username: Option<String> = sqlx::query_scalar(
        "UPDATE public.users SET role = $2 WHERE username = $1 RETURNING username",
    )
    .bind(username)
    .bind(role.sebagai_teks())
    .fetch_optional(pool)
    .await?;

    Ok(updated_username.is_some())
}

/// Mengubah username akun aktif; `None` berarti ID akun tidak ditemukan.
pub async fn ubah_nama_pengguna(
    pool: &PgPool,
    user_id: i64,
    username: &str,
) -> Result<Option<String>, sqlx::Error> {
    sqlx::query_scalar("UPDATE public.users SET username = $2 WHERE id = $1 RETURNING username")
        .bind(user_id)
        .bind(username)
        .fetch_optional(pool)
        .await
}

/// Mengganti hash password akun berdasarkan ID.
pub async fn ubah_hash_kata_sandi(
    pool: &PgPool,
    user_id: i64,
    password_hash: &str,
) -> Result<bool, sqlx::Error> {
    let result = sqlx::query("UPDATE public.users SET password_hash = $2 WHERE id = $1")
        .bind(user_id)
        .bind(password_hash)
        .execute(pool)
        .await?;

    Ok(result.rows_affected() > 0)
}

/// Menghapus akun non-admin kecuali akun yang sedang digunakan.
pub async fn hapus_pengguna(
    pool: &PgPool,
    target_user_id: i64,
    active_user_id: i64,
) -> Result<bool, sqlx::Error> {
    let deleted_id: Option<i64> = sqlx::query_scalar(
        "DELETE FROM public.users \
         WHERE id = $1 AND id <> $2 AND role <> 'admin' \
         RETURNING id",
    )
    .bind(target_user_id)
    .bind(active_user_id)
    .fetch_optional(pool)
    .await?;

    Ok(deleted_id.is_some())
}

/// Memasukkan atau memperbarui akun admin awal dari konfigurasi environment.
pub async fn simpan_atau_perbarui_pengguna(
    pool: &PgPool,
    username: &str,
    password_hash: &str,
    role: UserRole,
) -> Result<(), sqlx::Error> {
    sqlx::query(
        "INSERT INTO public.users (username, password_hash, role) \
         VALUES ($1, $2, $3) \
         ON CONFLICT (username) DO UPDATE \
         SET password_hash = EXCLUDED.password_hash, \
             role = EXCLUDED.role",
    )
    .bind(username)
    .bind(password_hash)
    .bind(role.sebagai_teks())
    .execute(pool)
    .await?;

    Ok(())
}

/// Membuat akun baru; `false` berarti username sudah digunakan.
pub async fn simpan_pengguna_baru(
    pool: &PgPool,
    username: &str,
    password_hash: &str,
    role: UserRole,
) -> Result<bool, sqlx::Error> {
    // ON CONFLICT menghindari race antara pengecekan username dan proses insert.
    let inserted_username: Option<String> = sqlx::query_scalar(
        "INSERT INTO public.users (username, password_hash, role) VALUES ($1, $2, $3) \
         ON CONFLICT (username) DO NOTHING RETURNING username",
    )
    .bind(username)
    .bind(password_hash)
    .bind(role.sebagai_teks())
    .fetch_optional(pool)
    .await?;

    Ok(inserted_username.is_some())
}
