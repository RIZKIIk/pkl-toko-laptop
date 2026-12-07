# Indeks Catatan CSS

> **Navigasi:** [Pusat frontend](../README.md) · [Sintaks dasar](../02-sintaks-dasar.md)

Urutan stylesheet di [index.html](../../../frontend/index.html) menentukan bagaimana aturan dasar dan penyesuaian bertumpuk.

| Urutan | Source | Tanggung jawab |
| --- | --- | --- |
| 1 | [base.css](base.md) | Variabel warna, reset ringan, font, fokus keyboard, dan loader. |
| 2 | [login.css](login.md) | Komponen dan tata letak dasar halaman autentikasi. |
| 3 | [layout.css dan layout-overrides.css](layout.md) | Kerangka aplikasi, header, sidebar, dan state navigasi. |
| 4 | [profile.css](profile.md) | Kartu profil dan form pengaturan akun. |
| 5 | [dashboard.css](dashboard.md) | Tabel inventaris, pencarian, filter, dan aksi produk. |
| 6 | [dashboard-summary.css](dashboard.md) | Ringkasan metrik, daftar peringatan, dan grafik status stok. |
| 7 | [accounts.css](accounts.md) | Daftar pengguna dan form kelola akun admin. |
| 8 | [components.css](components.md) | Dialog, toast, dan komponen global. |
| 9 | [responsive.css](responsive.md) · `responsive-profile.css` · `responsive-accounts.css` · `responsive-auth.css` | Aturan layar tablet dan ponsel per area halaman. |
| 10 | [theme.css](theme.md) | Override warna dan komponen untuk mode gelap. |

## Cara membaca selector

- `.sidebar` memilih semua elemen ber-class `sidebar`.
- `.sidebar .nav-link` berarti `.nav-link` yang berada di dalam `.sidebar`.
- `.nav-link.active` berarti satu elemen yang memiliki kedua class sekaligus.
- `:root` mewakili elemen akar dokumen; variabel yang ditulis di sana dapat dipakai banyak komponen.
- `:root[data-theme="dark"]` memilih dokumen ketika JavaScript mengatur `data-theme="dark"` pada elemen `<html>`.
- `@media (max-width: 620px)` mengaktifkan aturan saat viewport 620 piksel atau lebih kecil.

Untuk perubahan visual sidebar, periksa bersama-sama `layout.css`, `layout-overrides.css`, [responsive.css](responsive.md), markup di [dashboard-shell.js](../../../frontend/js/dashboard-shell.js), dan perilaku di [sidebar.js](../js/sidebar.md).

