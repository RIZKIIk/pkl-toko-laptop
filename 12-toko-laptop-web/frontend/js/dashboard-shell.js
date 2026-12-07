// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/dashboard-shell.md
// Kerangka navigasi bersama untuk halaman dashboard.
import { app, esc, html, icons, roleName, state } from "./shared.js";
import { themeToggleMarkup } from "./theme.js";

export function renderAppShell(pageTitle, page, content) {
  const user = state.user;
  const dateText = new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());
  const initial = (user.username || "U").trim().charAt(0).toUpperCase();
  const isMobile = window.matchMedia("(max-width: 620px)").matches;
  const toggleLabel = isMobile
    ? "Buka menu"
    : state.sidebarCollapsed
      ? "Besarkan sidebar"
      : "Kecilkan sidebar";
  const edgeToggleLabel = state.sidebarCollapsed
    ? "Buka sidebar"
    : "Ciutkan sidebar";
  const toggleExpanded = String(isMobile ? false : !state.sidebarCollapsed);
  app.innerHTML = html` <div class="sidebar-shade" id="sidebar-shade"></div>
    <div class="app-layout${state.sidebarCollapsed ? " sidebar-collapsed" : ""}">
      <aside
        class="sidebar"
        id="sidebar"
        aria-label="Navigasi utama"
        aria-hidden="${isMobile}"
        ${isMobile ? "inert" : ""}
      >
        <div class="sidebar-header">
          <div class="sidebar-brand-slot">
            <span class="brand">
              <span class="brand-mark">${icons.laptop}</span>
              <span class="brand-name">Laptop<span class="brand-accent">Ku</span></span>
            </span>
          </div><button
            class="sidebar-dismiss"
            type="button"
            data-action="menu-close"
            aria-label="Tutup menu navigasi"
            title="Tutup menu"
          >
            ${icons.close}
          </button>
        </div>
        <p class="sidebar-label">Menu utama</p>
        <nav class="sidebar-nav" aria-label="Menu utama">
          <a
            class="nav-link${page === "dashboard" ? " active" : ""}"
            href="${page === "dashboard" || page === "products" ? "#dashboard-top" : "/dashboard"}"
            data-action="nav-dashboard"
            aria-label="Dashboard"
            ${page === "dashboard" ? 'aria-current="page"' : ""}
            title="Dashboard"
          >
            <span class="nav-icon">${icons.grid}</span>
            <span class="nav-label">Dashboard</span>
          </a>
          <a
            class="nav-link${page === "products" ? " active" : ""}"
            href="${page === "dashboard" || page === "products" ? "#products" : "/dashboard#products"}"
            data-action="nav-products"
            aria-label="Produk laptop"
            ${page === "products" ? 'aria-current="page"' : ""}
            title="Produk laptop"
          >
            <span class="nav-icon">${icons.laptop}</span>
            <span class="nav-label">Produk laptop</span>
          </a>
          <a
            class="nav-link${page === "profile" ? " active" : ""}"
            href="/dashboard/profile"
            data-action="nav-profile"
            aria-label="Profil"
            ${page === "profile" ? 'aria-current="page"' : ""}
            title="Profil"
          >
            <span class="nav-icon">${icons.profile}</span>
            <span class="nav-label">Profil</span>
          </a>
          ${user.role === "admin"
            ? html`<a
                  class="nav-link${page === "manage-users" || page === "users" ? " active" : ""}"
                  href="/dashboard/users"
                  data-action="nav-manage-users"
                  aria-label="Kelola akun"
                  ${page === "manage-users" || page === "users" ? 'aria-current="page"' : ""}
                  title="Kelola akun"
                >
                  <span class="nav-icon">${icons.users}</span>
                  <span class="nav-label">Kelola akun</span>
                </a>`
            : ""}
        </nav>
        <div class="sidebar-bottom">
          <div class="profile-mini">
            <span class="avatar">${esc(initial)}</span>
            <div class="profile-copy">
              <strong>${esc(user.username)}</strong
              ><span>${esc(roleName(user.role))}</span>
            </div>
          </div>
          <button class="sidebar-logout" type="button" data-action="logout">
            ${icons.logout}<span>Keluar</span>
          </button>
        </div>
      </aside>
      <button
        class="sidebar-edge-toggle"
        type="button"
        data-action="sidebar-edge-toggle"
        aria-controls="sidebar"
        aria-expanded="${toggleExpanded}"
        aria-label="${edgeToggleLabel}"
        title="${edgeToggleLabel}"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <section class="main-area">
        <header class="topbar">
          <button
            class="sidebar-toggle"
            type="button"
            data-action="menu"
            aria-controls="sidebar"
            aria-label="${toggleLabel}"
            aria-expanded="${toggleExpanded}"
            title="${toggleLabel}"
          >
            <span class="menu-toggle-label">Menu</span>
          </button>
          <div class="breadcrumb">
            <span>LaptopKu</span><span aria-hidden="true">/</span
            ><strong>${esc(pageTitle)}</strong>
          </div>
          <div class="topbar-right">
            ${themeToggleMarkup()}
            <div class="account-menu">
              <button
                class="account-trigger"
                type="button"
                data-action="profile-menu-toggle"
                aria-expanded="false"
                aria-controls="account-menu"
                aria-label="Profil ${esc(user.username)}"
                title="Profil ${esc(user.username)}"
              >
                <span class="avatar top-avatar">${esc(initial)}</span>
                <span class="account-trigger-copy">
                  <strong>${esc(user.username)}</strong>
                  <small>${esc(roleName(user.role))}</small>
                </span>
                <span class="account-trigger-chevron">${icons.chevronDown}</span>
              </button>
              <div class="account-popover" id="account-menu" aria-label="Menu akun" hidden>
                <div class="account-popover-summary">
                  <span class="avatar account-popover-avatar">${esc(initial)}</span>
                  <span class="account-popover-copy">
                    <strong>${esc(user.username)}</strong>
                    <small>${esc(roleName(user.role))}</small>
                  </span>
                </div>
                <span class="account-popover-id">ID akun · #${esc(user.id)}</span>
                <a class="account-menu-link" href="/dashboard/profile">
                  ${icons.profile}<span>Lihat profil</span>
                </a>
                <button class="account-menu-logout" type="button" data-action="logout">
                  ${icons.logout}<span>Keluar dari akun</span>
                </button>
              </div>
            </div>
            <span class="date-chip">${esc(dateText)}</span>
          </div>
        </header>
        <main class="content" id="dashboard-top">${content}</main>
      </section>
    </div>`;
}

