# Dokumentasi Endpoint API

> **Navigasi:** [README proyek](README.md) · [Indeks catatan](../catatan/backend/README.md) · [Panduan curl](../catatan/backend/curl.md)

![Ilustrasi peta endpoint dan hak akses](../catatan/backend/ilustrasi/halaman/49-endpoints.svg "Ringkasan endpoint publik, admin, dan operasi laptop berdasarkan role")

## Base URL

Alamat server mengikuti `APP_HOST` dan `APP_PORT` di `.env` pada root proyek. Pada konfigurasi yang sedang berjalan, server tersedia di [http://127.0.0.1:3001](http://127.0.0.1:3001). Jika port atau host berubah, sesuaikan URL request dan variabel `baseUrl` di environment Postman. `APP_HOST` default-nya `127.0.0.1`, sedangkan `APP_PORT` wajib diatur.

Endpoint laptop memerlukan login terlebih dahulu. Akun admin berasal dari environment; hanya admin yang dapat membuat akun buyer/restocker dan mengubah role akun melalui endpoint admin. Login mengirim cookie session dan JWT untuk request selanjutnya. Route terlindungi menerima cookie session atau header `Authorization: Bearer <token>`. Contoh URL di bawah memakai server lokal pada port `3001`.

Untuk seluruh contoh perintah terminal dan penjelasan opsi seperti `-X`, `-d`, `-b`, dan `-c`, lihat [panduan curl](../catatan/backend/curl.md).

> [!WARNING]
> Password di-hash dengan Argon2id dan session disimpan di Redis. Tetap gunakan konfigurasi rahasia dan deployment yang sesuai sebelum aplikasi dipakai di luar lingkungan belajar lokal.

## Ringkasan Endpoint

| Method | Endpoint | Kegunaan | Akses | Sukses |
| --- | --- | --- | --- | --- |
| `GET` | [`/health`](http://127.0.0.1:3001/health) | Memeriksa apakah server merespons | Publik | `200 OK` |
| `POST` | `/api/auth/login` | Login, membuat session, dan menerbitkan JWT | Publik | `200 OK` |
| `GET` | `/api/auth/session` | Melihat pengguna pada session atau JWT aktif | Wajib login | `200 OK` |
| `POST` | `/api/auth/logout` | Menghapus session aktif dan mencabut JWT yang dipakai | Wajib login | `200 OK` |
| `PATCH` | `/api/auth/profile` | Mengubah username akun aktif | Wajib login | `200 OK` |
| `PATCH` | `/api/auth/password` | Mengganti password setelah verifikasi password saat ini | Wajib login | `200 OK` |
| `GET` | `/api/admin/users` | Melihat semua akun pengguna | Admin | `200 OK` |
| `GET` | `/api/admin/roles` | Mengambil role yang dapat diberikan admin pada akun baru | Admin | `200 OK` |
| `POST` | `/api/admin/users` | Membuat akun dengan role yang tersedia | Admin | `201 Created` |
| `PATCH` | `/api/admin/users/{username}/role` | Mengubah role menjadi buyer/restocker | Admin | `200 OK` |
| `DELETE` | `/api/admin/users/{username}` | Menghapus akun buyer/restocker selain akun admin dan akun aktif | Admin | `200 OK` |
| `GET` | [`/api/laptops`](http://127.0.0.1:3001/api/laptops) | Melihat semua laptop | Admin, buyer, restocker | `200 OK` |
| `POST` | `/api/laptops` | Menambah laptop | Admin | `201 Created` |
| `GET` | `/api/laptops/{id}` | Melihat detail laptop | Admin, buyer, restocker | `200 OK` |
| `POST` | `/api/laptops/{id}/buy` | Membeli laptop dan mengurangi stok | Admin, buyer | `200 OK` |
| `PATCH` | `/api/laptops/{id}` | Mengubah sebagian field laptop | Admin, restocker | `200 OK` |
| `DELETE` | `/api/laptops/{id}` | Menghapus laptop | Admin | `200 OK` |

`{id}` harus berupa ID positif laptop yang ada di database. Collection Postman menyediakan request login admin, pembuatan akun melalui admin, login buyer, dan operasi laptop.

Setiap operasi INSERT, UPDATE, atau DELETE pada `laptops` dicatat otomatis oleh trigger PostgreSQL ke `laptop_logs`. Untuk request backend, actor berasal dari identitas yang telah diverifikasi middleware. Penghapusan laptop menyimpan snapshot lama dan mempertahankan seluruh log.

**Urutan mencoba API:** periksa `/health` → siapkan akun admin dari environment → login → buat akun melalui endpoint admin bila perlu → kirim request laptop → logout setelah selesai. Contoh siap salin tersedia di [panduan curl](../catatan/backend/curl.md); skenario tersedia di [panduan Postman](../catatan/backend/postman.md).

### Quick flow

```text
/health
  -> admin login dan membuat akun bila diperlukan
  -> login sebagai admin/buyer/restocker
  -> cookie session dan/atau JWT bearer
  -> GET /api/laptops
  -> POST /api/laptops/{id}/buy (buyer)
  -> POST/PATCH/DELETE /api/laptops (admin/restocker)
  -> logout
```

## Login, Session, dan JWT

### Perubahan profil

Semua role dapat mengubah username miliknya sendiri melalui `PATCH /api/auth/profile` dengan body `{"username":"nama-baru"}`. Nama dipangkas dari whitespace di awal/akhir, wajib terisi, maksimal 100 karakter, dan harus unik. Response sukses mengembalikan username terbaru.

Password akun diganti melalui `PATCH /api/auth/password`. Password saat ini wajib cocok; password baru minimal 8 dan maksimal 128 karakter, dan harus sama dengan konfirmasi.

```json
{
  "current_password": "password-lama",
  "new_password": "password-baru-yang-kuat",
  "confirm_password": "password-baru-yang-kuat"
}
```

Password baru disimpan sebagai hash Argon2id. Password yang salah menghasilkan `400 Bad Request`; nama pengguna yang sudah terdaftar menghasilkan `409 Conflict`.

### Pengelolaan akun — admin

Jika database belum memiliki admin, server membuat akun admin awal dari `ADMIN_USERNAME` dan `ADMIN_PASSWORD`. Setelah itu, perubahan username atau password di halaman profil bertahan saat server dimulai ulang. Halaman Kelola akun mengambil semua akun melalui `GET /api/admin/users`, menyediakan filter username/role, menyimpan perubahan role melalui `PATCH /api/admin/users/{username}/role`, dan menghapus akun buyer/restocker melalui `DELETE /api/admin/users/{username}`. Penghapusan meminta username diketik ulang sebagai konfirmasi; backend melindungi akun admin dan akun yang sedang digunakan. Halaman Tambah akun meminta daftar pilihan role dari `GET /api/admin/roles`, lalu mengirim username, password, dan role terpilih ke `POST /api/admin/users`:

```bash
curl -i -b cookies.txt \
  -H 'Content-Type: application/json' \
  -d '{"username":"petugas-stok","password":"password-lokal","role":"restocker"}' \
  http://127.0.0.1:3001/api/admin/users
```

Role akun yang sudah ada dapat diubah dengan `PATCH /api/admin/users/{username}/role`, memakai body `{"role":"buyer"}` atau `{"role":"restocker"}`. Role `admin` hanya dapat ditetapkan melalui konfigurasi startup, dan admin tidak dapat mengubah role akunnya sendiri. Perubahan role langsung mengubah izin request berikutnya; JWT aktif tetap diterima dengan role terbaru sampai dicabut atau kedaluwarsa.

`GET /api/admin/users` mengembalikan array akun berisi ID, username, dan role. `GET /api/admin/roles` mengembalikan daftar `{value, label, description}` yang dipakai oleh filter dan dropdown. Endpoint daftar, perubahan role, penghapusan akun, dan pembuatan akun berada di belakang middleware admin; penghapusan hanya berlaku untuk buyer/restocker. Tidak ada endpoint pendaftaran publik. Jika role baru ditambahkan, backend dan database perlu mengenali role tersebut, menentukan izin aksesnya, label/deskripsi, constraint migration, serta apakah role itu boleh dibuat admin. UI kemudian menampilkannya dari response API.

Role menentukan akses endpoint laptop: buyer dapat `GET` dan membeli melalui `/api/laptops/{id}/buy`, restocker dapat `GET` dan `PATCH`, sedangkan admin dapat melakukan semua operasi. Semua role yang sudah login dapat membaca session, logout, serta mengubah username dan password akunnya sendiri. Request terautentikasi tanpa izin mendapat `403 Forbidden`.

`POST /api/auth/login` menerima JSON username dan password dari akun yang dibuat admin atau sesuai `ADMIN_USERNAME` dan `ADMIN_PASSWORD` di environment server:

```bash
curl -i -c cookies.txt \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"GANTI_DENGAN_ADMIN_PASSWORD"}' \
  http://127.0.0.1:3001/api/auth/login
```

Response sukses mengembalikan nama pengguna, role, header `Set-Cookie` untuk session, dan `data.access_token` berupa JWT HMAC-SHA256. Token berlaku satu jam (`expires_in: 3600`) dan dapat dipakai pada header `Authorization: Bearer <token>`. Cookie bersifat `HttpOnly`; pada HTTPS juga atur `SESSION_COOKIE_SECURE=true`.

Untuk autentikasi cookie, gunakan cookie jar yang sama:

```bash
curl -i -b cookies.txt http://127.0.0.1:3001/api/laptops
curl -i -b cookies.txt http://127.0.0.1:3001/api/auth/session
curl -i -b cookies.txt -X POST http://127.0.0.1:3001/api/auth/logout
```

Untuk autentikasi JWT, salin token dari response login dan kirim header bearer:

```bash
TOKEN='SALIN_ACCESS_TOKEN_DARI_RESPONSE_LOGIN'
curl -i -H "Authorization: Bearer $TOKEN" http://127.0.0.1:3001/api/laptops
curl -i -H "Authorization: Bearer $TOKEN" http://127.0.0.1:3001/api/auth/session
```

Kredensial salah, token tidak valid/kedaluwarsa/tidak aktif di Redis, atau request terlindungi tanpa session maupun JWT menghasilkan `401 Unauthorized`. Jangan membagikan atau commit file cookie maupun token. Session dan registry ID JWT disimpan di Redis sehingga dapat dipakai bersama oleh beberapa instance backend. Logout menghapus session aktif dan mencabut JWT yang dipakai; client tetap perlu membuang salinan token lokal.

## Pemeriksaan Layanan

### `GET /health`

Buka [http://127.0.0.1:3001/health](http://127.0.0.1:3001/health). Endpoint ini memeriksa server HTTP tanpa mengakses database.

```json
{
  "status": "ok",
  "service": "toko-laptop-app"
}
```

## Operasi Laptop

### 1. Melihat semua laptop

**Request:** [GET http://127.0.0.1:3001/api/laptops](http://127.0.0.1:3001/api/laptops)

Tidak membutuhkan request body.

**Contoh response `200 OK`:**

```json
{
  "status": "success",
  "data": [
    [1, "ThinkPad E14", "Lenovo", "Rp 12.500.000", 5, "Laptop untuk kerja dan belajar."]
  ]
}
```

Setiap laptop pada `data` berbentuk array dengan urutan `[id, nama, merek, harga, stok, deskripsi]`. Harga response berupa string Rupiah. Jika belum ada laptop, `data` berupa array kosong.

### 2. Menambah laptop

**Request:** `POST http://127.0.0.1:3001/api/laptops` dengan header `Content-Type: application/json`.

```json
{
  "nama": "ThinkPad E14",
  "merek": "Lenovo",
  "deskripsi": "Laptop ringkas untuk kerja, belajar, dan mobilitas harian.",
  "harga": 12500000,
  "stok": 5
}
```

`nama`, `merek`, dan `deskripsi` wajib berupa teks yang tidak kosong setelah spasi di awal/akhir dibuang. Panjang maksimum `nama` 150 karakter, `merek` 100 karakter, dan `deskripsi` 1.000 karakter. `harga` wajib bilangan bulat nol atau lebih yang muat dalam `i64`; `stok` wajib bilangan bulat nol atau lebih yang muat dalam `i32`.

**Contoh response `201 Created`:**

```json
{
  "status": "success",
  "message": "Laptop berhasil ditambahkan",
  "data": {
    "id": 1,
    "nama": "ThinkPad E14",
    "merek": "Lenovo",
    "deskripsi": "Laptop ringkas untuk kerja, belajar, dan mobilitas harian.",
    "harga": "Rp 12.500.000",
    "stok": 5
  }
}
```

Berbeda dari endpoint GET, `data` pada response tambah berbentuk objek dengan nama field.

### 3. Melihat detail laptop

Ganti `1` pada [http://127.0.0.1:3001/api/laptops/1](http://127.0.0.1:3001/api/laptops/1) dengan ID laptop yang ingin dilihat. Request ini tidak membutuhkan body.

**Contoh response `200 OK`:**

```json
{
  "status": "success",
  "data": [1, "ThinkPad E14", "Lenovo", "Rp 12.500.000", 5, "Laptop untuk kerja dan belajar."]
}
```

### 4. Membeli laptop

Buyer yang sudah login dapat membeli satu atau beberapa unit. Ganti `1` dengan ID laptop yang tersedia. Pembelian langsung mengurangi stok di database; jika stok tidak cukup, stok tidak berubah dan server mengembalikan `409 Conflict`.

**Request:** `POST http://127.0.0.1:3001/api/laptops/1/buy` dengan header `Content-Type: application/json`.

```json
{
  "jumlah": 1,
  "metode_pembayaran": "qris"
}
```

`jumlah` harus bilangan bulat lebih dari nol. `metode_pembayaran` dapat bernilai `qris`, `cash`, `bank_transfer`, atau `debit_card`. Semuanya hanya simulasi; tidak ada pembayaran sungguhan. PostgreSQL mengurangi stok dan menyimpan snapshot struk dalam satu transaksi agar stok tidak terjual ganda.

**Contoh response `200 OK`:**

```json
{
  "status": "success",
  "message": "Pembelian berhasil",
  "data": {
    "laptop": {
      "id": 1,
      "nama": "ThinkPad E14",
      "merek": "Lenovo",
      "deskripsi": "Laptop ringkas untuk kerja, belajar, dan mobilitas harian.",
      "harga": "Rp 12.500.000",
      "stok": 4
    },
    "jumlah_dibeli": 1,
    "struk": {
      "nomor": "LK-00000001",
      "username": "pembeli",
      "nama_laptop": "ThinkPad E14",
      "merek_laptop": "Lenovo",
      "harga_satuan": 12500000,
      "jumlah": 1,
      "total": 12500000,
      "metode_pembayaran": "qris",
      "status": "simulated_paid",
      "dibuat_pada": 1764200000
    }
  }
}
```

ID yang tidak ditemukan menghasilkan `404 Not Found`, jumlah atau metode pembayaran tidak valid menghasilkan `400 Bad Request`, dan stok tidak cukup menghasilkan `409 Conflict`.

### 5. Mengubah laptop

**Request:** `PATCH http://127.0.0.1:3001/api/laptops/1` dengan header `Content-Type: application/json`. Kirim satu atau beberapa field; field yang tidak dikirim tidak berubah. Minimal satu field harus dikirim.

```json
{
  "nama": "ThinkPad E14 Gen 5",
  "harga": 13500000
}
```

Field teks yang dikirim mengikuti aturan panjang dan isi yang sama seperti request tambah. `harga` dan `stok` yang dikirim harus bilangan bulat nol atau lebih.

**Contoh response `200 OK`:**

```json
{
  "status": "success",
  "message": "Laptop berhasil diperbarui",
  "data": [1, "ThinkPad E14 Gen 5", "Lenovo", "Rp 13.500.000", 5, "Laptop ringkas untuk kerja dan belajar."]
}
```

### 6. Menghapus laptop

**Request:** `DELETE http://127.0.0.1:3001/api/laptops/1`. Ganti `1` dengan ID laptop yang ingin dihapus. Request ini tidak membutuhkan body.

**Contoh response `200 OK`:**

```json
{
  "status": "success",
  "message": "Laptop berhasil dihapus",
  "id": 1
}
```

## Error

Error aplikasi menggunakan JSON berikut:

```json
{
  "status": "error",
  "message": "Pesan error"
}
```

Status error aplikasi yang umum:

| Status | Penyebab |
| --- | --- |
| `400 Bad Request` | ID tidak positif, teks tidak valid, nilai negatif, atau body PATCH tidak berisi field yang dapat diubah |
| `404 Not Found` | Laptop dengan ID tersebut tidak ditemukan |
| `409 Conflict` | Username sudah digunakan atau stok laptop tidak mencukupi |
| `401 Unauthorized` | Kredensial login salah atau request memerlukan session/JWT valid |
| `500 Internal Server Error` | Query atau koneksi database gagal; detail internal tidak dikirim ke client |

Request dengan JSON yang tidak valid, tipe konten yang salah, atau ID path yang tidak dapat dibaca sebagai angka dapat ditolak oleh Axum sebelum handler dijalankan. Bentuk response untuk penolakan tersebut mengikuti format bawaan Axum dan tidak selalu memakai JSON error aplikasi di atas.
