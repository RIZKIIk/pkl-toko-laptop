// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/admin-view.md
// Markup halaman pengelolaan akun untuk admin.
import { esc, html, icons, roleName, state } from "./shared.js";
import { renderAppShell } from "./dashboard-shell.js";

// Form pembuatan akun ditampilkan di halaman khusus dari menu admin.
export function renderCreateUserPage(roles, errorMessage = "") {
  document.title = "Tambah akun · LaptopKu";
  const content = html`<div class="welcome-row">
      <div>
        <p class="eyebrow eyebrow-compact">Pengelolaan pengguna</p>
        <h1>Tambah akun</h1>
        <p>Buat akun baru dan pilih akses yang sesuai untuk pengguna toko.</p>
      </div>
    </div>
    <section
      class="inventory-panel admin-user-panel"
      aria-labelledby="admin-user-title"
    >
      <div class="panel-heading">
        <div>
          <h2 id="admin-user-title">Informasi akun</h2>
          <p>Isi username, password awal, dan role akun.</p>
        </div>
      </div>
      <div class="admin-user-page-body">
        ${errorMessage
          ? html`<p class="dialog-message visible" role="alert">
                ${esc(errorMessage)}
              </p>
              <button
                class="secondary-button"
                type="button"
                data-action="retry-account"
              >
                Coba lagi
              </button>`
          : html`<form class="admin-user-form" id="admin-user-form">
              <div class="field">
                <label for="admin-username">Username</label>
                <input
                  id="admin-username"
                  name="username"
                  autocomplete="off"
                  maxlength="100"
                  placeholder="Contoh: petugas-toko"
                  required
                />
              </div>
              <div class="field">
                <label for="admin-password">Password awal</label>
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  autocomplete="new-password"
                  placeholder="Buat password untuk akun ini"
                  required
                />
              </div>
              <div class="field">
                <label for="admin-user-role">Role akun</label>
                <select id="admin-user-role" name="role" required>
                  ${roles
                    .map(
                      (role) =>
                        html`<option value="${esc(role.value)}">${esc(role.label)}</option>`,
                    )
                    .join("")}
                </select>
                <small
                  class="role-description"
                  id="admin-role-description"
                  >${esc(roles[0]?.description || "Role menentukan akses akun di toko.")}</small
                >
              </div>
              <p class="dialog-message" id="admin-user-message" role="alert" aria-live="polite"></p>
              <div class="admin-user-page-actions">
                <a class="secondary-button" href="/dashboard">Batal</a>
                <button class="primary-button" id="admin-user-submit" type="submit">Buat akun</button>
              </div>
            </form>`}
      </div>
    </section>`;

  renderAppShell("Tambah akun", "users", content);
}

// Menampilkan semua akun dan membuka kontrol filter serta ubah role admin.
export function renderAdminUsersPage(users, roles, errorMessage = "") {
  document.title = "Kelola akun · LaptopKu";
  const userRows = users
    .map((user) => {
      const isCurrentUser = Number(user.id) === Number(state.user.id);
      const initial = (user.username || "U").trim().charAt(0).toUpperCase();
      const roleControl = user.role === "admin"
        ? html`<span class="admin-user-role-note">Diatur dari konfigurasi server</span>`
        : isCurrentUser
          ? html`<span class="admin-user-role-note">Role akun aktif tidak dapat diubah</span>`
          : html`<select
              class="tool-select admin-user-role-select"
              data-action="admin-user-role"
              data-username="${esc(user.username)}"
              data-current-role="${esc(user.role)}"
              aria-label="Ubah role ${esc(user.username)}"
            >
              ${roles
                .map(
                  (role) =>
                    html`<option
                      value="${esc(role.value)}"
                      ${role.value === user.role ? "selected" : ""}
                    >${esc(role.label)}</option>`,
                )
                .join("")}
            </select>`;

      return html`<li
        class="admin-user-row"
        data-admin-user-row
        data-username="${esc(user.username.toLocaleLowerCase())}"
        data-role="${esc(user.role)}"
      >
        <div class="admin-user-identity">
          <span class="admin-user-avatar">${esc(initial)}</span>
          <span class="admin-user-copy">
            <strong>${esc(user.username)}</strong>
            <small>ID akun · #${esc(user.id)}</small>
          </span>
        </div>
        <div class="admin-user-current-role">
          <span class="admin-user-mobile-label">Role saat ini</span>
          <span class="role-badge ${esc(user.role)}">
            ${esc(roleName(user.role))}
          </span>
        </div>
        <div class="admin-user-role-control">
          <span class="admin-user-mobile-label">Ubah role</span>
          ${roleControl}
        </div>
        <div class="admin-user-actions">
          ${user.role === "admin"
            ? html`<span class="admin-user-protected">Admin dilindungi</span>`
            : isCurrentUser
              ? html`<span class="admin-user-protected">Akun aktif</span>`
              : html`<button
                  class="secondary-button button-danger admin-user-delete"
                  type="button"
                  data-action="admin-user-delete"
                  data-username="${esc(user.username)}"
                  aria-label="Hapus akun ${esc(user.username)}"
                  title="Hapus akun"
                >${icons.trash}<span>Hapus</span></button>`}
        </div>
      </li>`;
    })
    .join("");
  const content = html`<div class="welcome-row admin-users-welcome">
      <div>
        <p class="eyebrow eyebrow-compact">Pengelolaan pengguna</p>
        <h1>Kelola akun</h1>
        <p>Cari akun, atur role, atau hapus pengguna yang tidak lagi digunakan.</p>
      </div>
      <a class="primary-button" href="/dashboard/users/new">
        ${icons.plus}<span>Tambah akun</span>
      </a>
    </div>
    <section
      class="inventory-panel admin-users-panel"
      aria-labelledby="admin-users-title"
    >
      <div class="panel-heading admin-users-heading">
        <div>
          <h2 id="admin-users-title">Daftar pengguna</h2>
          <p>${errorMessage
            ? "Daftar akun belum dapat dimuat."
            : "Perubahan role tersimpan otomatis. Penghapusan akun meminta konfirmasi."}</p>
        </div>
      </div>
      ${errorMessage
        ? html`<div class="admin-users-error" role="alert">
            <p>${esc(errorMessage)}</p>
            <a class="secondary-button" href="/dashboard/users">Coba lagi</a>
          </div>`
        : html`<div class="admin-user-toolbar">
            <label class="search-box admin-user-search">
              ${icons.search}
              <input
                id="admin-user-search"
                type="search"
                aria-label="Cari berdasarkan username"
                placeholder="Cari username..."
                autocomplete="off"
              />
            </label>
            <label class="admin-user-filter">
              <span>Role</span>
              <select class="tool-select" id="admin-user-filter">
                <option value="all">Semua role</option>
                <option value="admin">Admin</option>
                <option value="buyer">Pembeli</option>
                <option value="restocker">Petugas stok</option>
              </select>
            </label>
          </div>
          <ul class="admin-user-list" id="admin-user-list" aria-label="Daftar pengguna">
            ${userRows}
          </ul>
          <div class="admin-users-empty" id="admin-users-empty" hidden>
            <strong>Tidak ada akun yang cocok</strong>
            <span>Coba kata kunci atau filter role yang berbeda.</span>
          </div>
          <div class="admin-users-footer" role="status" aria-live="polite">
            <span id="admin-users-count">Menampilkan ${users.length} akun</span>
            <span>Role admin dikelola melalui konfigurasi server</span>
          </div>`}
    </section>`;

  renderAppShell("Kelola akun", "manage-users", content);
}

