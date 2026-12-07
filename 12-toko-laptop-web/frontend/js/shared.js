// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/shared.md
import { icons } from "./icons.js";

export { icons };

// State aplikasi, request API, sanitasi, dan komponen bersama.
export const app = document.querySelector("#app");
export const dialog = document.querySelector("#dialog");
const toastRegion = document.querySelector("#toast-region");

// State frontend. Token bertahan selama tab terbuka; cookie dikirim oleh browser.
const TOKEN_KEY = "toko-laptop.access-token";
const SIDEBAR_COLLAPSED_KEY = "toko-laptop.sidebar-collapsed";
let sidebarCollapsed = false;
try {
  sidebarCollapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "true";
} catch (_) {}

export const state = {
  user: null,
  laptops: [],
  search: "",
  stockFilter: "all",
  productSort: "default",
  sidebarCollapsed,
};

export function setSidebarCollapsed(collapsed) {
  state.sidebarCollapsed = Boolean(collapsed);
  try {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(state.sidebarCollapsed));
  } catch (_) {}
}

// Tag helper supaya markup dinamis bisa diformat dengan aturan HTML.
export const html = String.raw;

// Ikon SVG dipusatkan agar komponen memakai nama yang konsisten.
// Error API menyimpan status HTTP untuk penanganan 401 dan 403.
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export const token = () => sessionStorage.getItem(TOKEN_KEY);
export const saveToken = (value) =>
  value
    ? sessionStorage.setItem(TOKEN_KEY, value)
    : sessionStorage.removeItem(TOKEN_KEY);
export const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
export const roleName = (role) =>
  ({ admin: "Administrator", buyer: "Pembeli", restocker: "Petugas Stok" })[
    role
  ] ||
  role ||
  "Pengguna";

// Semua request memakai cookie session dan bearer token bila tersedia.
export async function api(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !headers.has("Content-Type"))
    headers.set("Content-Type", "application/json");
  if (token()) headers.set("Authorization", `Bearer ${token()}`);
  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers,
      credentials: "include",
    });
  } catch (_) {
    throw new ApiError(
      "Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.",
      0,
    );
  }
  let body = {};
  try {
    body = await response.json();
  } catch (_) {
    /* response tanpa JSON */
  }
  if (response.status === 401 && options.auth !== false) {
    saveToken(null);
    if (location.pathname !== "/login") {
      location.assign("/login?session=expired");
    }
  }
  if (!response.ok) {
    throw new ApiError(
      body.message || `Permintaan gagal (HTTP ${response.status}).`,
      response.status,
    );
  }
  return body;
}

export function toast(message, isError = false) {
  const node = document.createElement("div");
  node.className = `toast${isError ? " error" : ""}`;
  node.textContent = message;
  toastRegion.append(node);
  window.setTimeout(() => node.remove(), 4200);
}

export function reportError(error) {
  if (error.status === 403)
    toast(
      "Akses ditolak. Role akun ini tidak dapat menjalankan aksi tersebut.",
      true,
    );
  else toast(error.message || "Terjadi kesalahan. Silakan coba lagi.", true);
}

export function brand(extraClass = "") {
  return html`<div class="brand ${extraClass}">
    <span class="brand-mark">${icons.laptop}</span
    ><span class="brand-name">Laptop<span class="brand-accent">Ku</span></span>
  </div>`;
}
