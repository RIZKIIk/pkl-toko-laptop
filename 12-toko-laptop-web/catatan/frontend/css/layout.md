# `layout.css` dan `layout-overrides.css` — Kerangka Aplikasi

> **Navigasi:** [Indeks CSS](README.md) · [Shell dashboard](../js/dashboard-shell.md) · [Perilaku sidebar](../js/sidebar.md)

## Gambaran besar

`layout.css` menyusun kerangka dashboard setelah login: area kerja, header, sidebar, konten utama, dan transisi antara layout desktop dan drawer. `layout-overrides.css` berisi penyesuaian lanjutan untuk navigasi dan keadaan interaktif. Pemisahan ini menjaga aturan kerangka utama tidak tercampur dengan detail katalog atau halaman profil.

## Source dan tanggung jawab

| File | Tanggung jawab |
| --- | --- |
| [`layout.css`](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/layout.css) | Grid/flex shell, header, sidebar, area konten, dan elemen navigasi. |
| [`layout-overrides.css`](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/layout-overrides.css) | Aturan tambahan untuk state sidebar, drawer, dan penyesuaian shell. |

## Sintaks yang digunakan

- `.app-layout` memilih shell dashboard; `.app-layout.sidebar-collapsed` memilih shell dalam keadaan sidebar diciutkan.
- `.sidebar .nav-link` menargetkan tautan navigasi di dalam sidebar.
- `display: grid` atau `display: flex` menyusun area; `min-width: 0` mencegah konten tabel memaksa kolom melebar.
- Pseudo-class seperti `:hover` dan atribut seperti `[aria-expanded="true"]` menata state interaksi yang disetel JavaScript.
- `@media (...)` menimpa aturan desktop pada ukuran viewport yang lebih kecil.

Jika mengubah class shell, samakan nama class di [`dashboard-shell.js`](../../../frontend/js/dashboard-shell.js) dan [`sidebar.js`](../../../frontend/js/sidebar.js). Aturan breakpoint lanjutan dijelaskan di [responsive CSS](responsive.md).

**Kembali ke source:** [layout.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/layout.css) · [layout-overrides.css](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/css/layout-overrides.css)
