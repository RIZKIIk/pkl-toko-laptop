# `admin-view.js` — Tampilan Administrasi

> **Navigasi:** [Indeks JavaScript](README.md) · [Aksi akun](user-actions.md) · [CSS akun](../css/accounts.md)

## Gambaran besar

File ini hanya menghasilkan markup untuk form pembuatan akun dan daftar pengguna admin. Data serta role diterima melalui parameter; pemuatan API, filter, submit, dan penghapusan akun ditangani [`user-actions.js`](user-actions.md).

## Sintaks JavaScript

- `export function renderCreateUserPage(roles, errorMessage = "")` memakai parameter default agar pesan error opsional.
- `users.map(...)` mengubah setiap record menjadi markup baris.
- `html` adalah template tag HTML; `esc()` perlu diterapkan pada nilai dinamis seperti username.
- `roleName` mengubah kode role menjadi label tampilan.
- `aria-*` dan label form menjaga kontrol dapat dipakai teknologi bantu.

Kondisi tombol di frontend membantu menyesuaikan UI, tetapi pembatasan admin tetap dilakukan endpoint backend.

**Buka source:** [admin-view.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/admin-view.js)
