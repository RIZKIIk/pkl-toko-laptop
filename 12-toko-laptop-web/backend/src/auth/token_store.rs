// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/backend/rust/auth/internal.md
//! Registry access token JWT di Redis; token hanya berlaku selama record aktif.
use std::time::{SystemTime, UNIX_EPOCH};

use tower_sessions_redis_store::fred::{
    interfaces::KeysInterface, prelude::Pool, types::Expiration,
};

use super::jwt::Claims;

/// Prefix key JWT agar registry auth mudah dibedakan dan dihapus di Redis.
pub const JWT_KEY_PREFIX: &str = "rizzshop:auth:jwt:";

#[derive(Clone)]
pub struct JwtTokenStore {
    redis: Pool,
}

impl JwtTokenStore {
    pub fn baru(redis: Pool) -> Self {
        Self { redis }
    }

    /// Menyimpan ID token di Redis sampai waktu kedaluwarsa JWT.
    pub async fn daftarkan(
        &self,
        claims: &Claims,
    ) -> Result<(), Box<dyn std::error::Error + Send + Sync>> {
        let now = SystemTime::now().duration_since(UNIX_EPOCH)?.as_secs();
        let ttl = claims.exp.saturating_sub(now);
        if ttl == 0 {
            return Err("JWT kedaluwarsa sebelum sempat disimpan".into());
        }
        let ttl = i64::try_from(ttl)?;

        let _: String = self
            .redis
            .set(
                Self::key(&claims.jti),
                claims.sub.to_string(),
                Some(Expiration::EX(ttl)),
                None,
                false,
            )
            .await?;
        Ok(())
    }

    /// Memastikan token sudah diterbitkan dan belum dicabut atau kedaluwarsa.
    pub async fn aktif(
        &self,
        claims: &Claims,
    ) -> Result<bool, Box<dyn std::error::Error + Send + Sync>> {
        self.aktif_untuk_pengguna(&claims.jti, claims.sub).await
    }

    /// Memastikan session cookie masih terhubung ke JWT yang aktif.
    pub async fn aktif_untuk_pengguna(
        &self,
        jti: &str,
        expected_user_id: i64,
    ) -> Result<bool, Box<dyn std::error::Error + Send + Sync>> {
        let user_id: Option<String> = self.redis.get(Self::key(jti)).await?;
        let expected_user_id = expected_user_id.to_string();
        Ok(user_id.as_deref() == Some(expected_user_id.as_str()))
    }

    /// Mencabut satu token aktif dari Redis.
    pub async fn cabut(&self, jti: &str) -> Result<(), Box<dyn std::error::Error + Send + Sync>> {
        let _: i64 = self.redis.del(Self::key(jti)).await?;
        Ok(())
    }

    fn key(jti: &str) -> String {
        format!("{JWT_KEY_PREFIX}{jti}")
    }
}
