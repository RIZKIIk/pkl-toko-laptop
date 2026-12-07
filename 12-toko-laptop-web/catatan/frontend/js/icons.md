# `icons.js` — Ikon Bersama

> **Navigasi:** [Indeks JavaScript](README.md) · [Helper bersama](shared.md)

## Gambaran besar

File ini menyimpan markup SVG ikon yang digunakan ulang oleh tombol, navigasi, dan komponen lain. Dengan satu katalog, nama ikon dan atribut aksesibilitas tidak perlu disalin di setiap renderer.

## Sintaks JavaScript dan SVG

- `const html = String.raw` menyiapkan template tag untuk mempertahankan teks SVG.
- `export const icons = { ... }` mengekspor object bernama; pemanggil memilih ikon berdasarkan key.
- Value template string adalah markup SVG, bukan image eksternal; atribut seperti `viewBox`, `stroke`, dan `aria-hidden` menentukan geometri dan aksesibilitas.
- Saat menambah key, gunakan nama konsisten dan hindari memasukkan input pengguna mentah ke SVG.

Objek ini diekspor kembali oleh [`shared.js`](shared.md) agar modul UI dapat menggunakan satu jalur import.

**Buka source:** [icons.js](file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/frontend/js/icons.js)
