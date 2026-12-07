# Struktur Redis untuk autentikasi

> **Navigasi:** [Modul auth](mod.md) · [Middleware](middleware.md) · [Session](session.md)

Redis dipakai untuk session cookie dan registry JWT aktif. Akses JWT terpusat di [`token_store.rs`](../../../../backend/src/auth/token_store.rs), sedangkan session diakses melalui `tower-sessions`.

## Key yang disimpan

| Key | Nilai | Masa simpan |
| --- | --- | --- |
| `rizzshop:auth:jwt:{jti}` | ID akun pemilik JWT | Sampai klaim `exp` JWT. |
| `{session_id}` | Record session MessagePack dari `tower-sessions`, termasuk `username` dan `jwt_id` | Mengikuti expiry session. |

JWT utuh tidak disimpan di Redis. Nilai `jti` adalah ID acak yang ada di JWT; middleware memeriksa bahwa key tersebut masih ada dan nilainya cocok dengan `sub`. Key JWT dapat dibedakan dengan mudah dari key session melalui prefix `rizzshop:auth:jwt:`.

## Mencari dan mencabut token

Jalankan perintah berikut dari folder `backend`. Daftar key JWT aktif:

```bash
docker compose exec redis redis-cli --scan --pattern 'rizzshop:auth:jwt:*'
```

Detail satu token:

```bash
docker compose exec redis redis-cli GET 'rizzshop:auth:jwt:<jti>'
docker compose exec redis redis-cli TTL 'rizzshop:auth:jwt:<jti>'
```

Cabut satu token:

```bash
docker compose exec redis redis-cli DEL 'rizzshop:auth:jwt:<jti>'
```

Setelah key dihapus, request berikutnya dengan JWT itu mendapat `401`. Session cookie yang menyimpan `jti` yang sama ikut dibersihkan saat diperiksa. Dashboard melakukan pemeriksaan session setiap 15 detik ketika tab aktif; bila token dicabut dari Redis, browser diarahkan ke login pada pemeriksaan berikutnya.

Logout melalui API memakai operasi `JwtTokenStore::cabut` lalu menghapus session aktif. Key JWT juga kedaluwarsa otomatis, jadi key lama tidak menumpuk. Penghapusan key JWT tidak memengaruhi akun, laptop, atau pembelian di PostgreSQL.

## Hubungan dengan source

- [`token_store.rs`](../../../../backend/src/auth/token_store.rs) membuat key, menyimpan TTL, memeriksa status, dan mencabut token.
- [`middleware.rs`](../../../../backend/src/auth/middleware.rs) memeriksa registry untuk JWT maupun session cookie.
- [`session.rs`](../../../../backend/src/auth/session.rs) menyimpan username dan `jwt_id` pada session server-side.
- [Dashboard watcher](../../../../frontend/js/dashboard.js) memeriksa status session agar logout terlihat di UI tanpa menunggu klik berikutnya.
