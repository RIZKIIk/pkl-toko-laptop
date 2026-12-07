// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/profile-view.md
// Markup halaman profil pengguna.
import { esc, html, icons, roleName, state } from "./shared.js";
import { renderAppShell } from "./dashboard-shell.js";

// Menampilkan identitas akun dan aksesnya untuk semua role pengguna.
export function renderProfilePage() {
  const user = state.user;
  const username = user.username || "Pengguna";
  const initial = username.trim().charAt(0).toUpperCase() || "P";
  const accessDescription = {
    admin: "Mengelola produk, akun pengguna, dan aktivitas toko.",
    buyer: "Melihat katalog laptop dan melakukan simulasi pembelian.",
    restocker: "Melihat katalog laptop dan memperbarui stok produk.",
  }[user.role] || "Akses akun mengikuti role yang diberikan admin toko.";

  document.title = "Profil · LaptopKu";
  const content = html`<div class="welcome-row profile-welcome">
      <div>
        <p class="eyebrow eyebrow-compact">Akun LaptopKu</p>
        <h1>Profil saya</h1>
        <p>Kelola identitas akun dan pastikan akses tetap aman.</p>
      </div>
    </div>
    <section class="profile-overview" aria-labelledby="profile-name">
      <div class="profile-overview-head">
        <span class="avatar profile-avatar">${esc(initial)}</span>
        <div class="profile-identity">
          <span class="profile-kicker">PROFIL AKUN</span>
          <h2 id="profile-name">${esc(username)}</h2>
          <span class="profile-identity-note">
            <i aria-hidden="true"></i> Username digunakan untuk masuk ke LaptopKu
          </span>
        </div>
        <div class="profile-role-group">
          <span class="profile-role-label">ROLE AKUN</span>
          <span class="role-badge ${esc(user.role)}">${esc(roleName(user.role))}</span>
        </div>
      </div>
      <div class="profile-details-grid">
        <div class="profile-detail">
          <span>ID akun</span>
          <strong>#${esc(user.id)}</strong>
        </div>
        <div class="profile-detail">
          <span>Status sesi</span>
          <strong class="profile-session-status"><i aria-hidden="true"></i>Aktif</strong>
        </div>
        <div class="profile-detail profile-access-detail">
          <span>Akses akun</span>
          <strong>${esc(accessDescription)}</strong>
        </div>
      </div>
    </section>
    <div class="profile-settings-grid">
      <section
        class="inventory-panel profile-settings-card"
        aria-labelledby="profile-username-heading"
      >
        <div class="panel-heading profile-section-heading">
          <span class="profile-section-icon profile-identity-icon">${icons.profile}</span>
          <div>
            <span class="profile-section-eyebrow">IDENTITAS</span>
            <h2 id="profile-username-heading">Nama pengguna</h2>
            <p>Nama ini tampil di profil dan digunakan untuk login.</p>
          </div>
        </div>
        <div class="profile-settings-body">
          <form class="profile-form" id="profile-username-form">
            <div class="field">
              <label for="profile-username">Username baru</label>
              <input
                id="profile-username"
                name="username"
                value="${esc(username)}"
                autocomplete="username"
                maxlength="100"
                required
              />
              <small class="field-hint">Maksimal 100 karakter dan harus tersedia.</small>
            </div>
            <p
              class="profile-form-message"
              id="profile-username-message"
              role="status"
              aria-live="polite"
            ></p>
            <div class="profile-form-actions">
              <button class="primary-button" type="submit">
                ${icons.pencil}<span>Simpan perubahan</span>
              </button>
            </div>
          </form>
        </div>
      </section>
      <section
        class="inventory-panel profile-settings-card"
        aria-labelledby="profile-password-heading"
      >
        <div class="panel-heading profile-section-heading">
          <span class="profile-section-icon profile-security-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
            </svg>
          </span>
          <div>
            <span class="profile-section-eyebrow">KEAMANAN AKUN</span>
            <h2 id="profile-password-heading">Perbarui password</h2>
            <p>Verifikasi dengan password saat ini untuk menyimpan yang baru.</p>
          </div>
        </div>
        <div class="profile-settings-body">
          <form class="profile-form profile-password-form" id="profile-password-form">
            <div class="profile-password-fields">
              <div class="field">
                <label for="profile-current-password">Password saat ini</label>
                <div class="input-wrap">
                  <input
                    class="password-input"
                    id="profile-current-password"
                    name="current_password"
                    type="password"
                    autocomplete="current-password"
                    required
                  />
                  <button
                    class="text-button password-toggle"
                    type="button"
                    data-action="toggle-profile-password"
                    aria-label="Tampilkan password saat ini"
                    aria-controls="profile-current-password"
                    title="Tampilkan password"
                  >${icons.eye}</button>
                </div>
              </div>
              <div class="field">
                <label for="profile-new-password">Password baru</label>
                <div class="input-wrap">
                  <input
                    class="password-input"
                    id="profile-new-password"
                    name="new_password"
                    type="password"
                    autocomplete="new-password"
                    minlength="8"
                    maxlength="128"
                    required
                  />
                  <button
                    class="text-button password-toggle"
                    type="button"
                    data-action="toggle-profile-password"
                    aria-label="Tampilkan password baru"
                    aria-controls="profile-new-password"
                    title="Tampilkan password"
                  >${icons.eye}</button>
                </div>
                <small class="field-hint">Gunakan minimal 8 karakter.</small>
              </div>
              <div class="field">
                <label for="profile-confirm-password">Ulangi password baru</label>
                <div class="input-wrap">
                  <input
                    class="password-input"
                    id="profile-confirm-password"
                    name="confirm_password"
                    type="password"
                    autocomplete="new-password"
                    minlength="8"
                    maxlength="128"
                    required
                  />
                  <button
                    class="text-button password-toggle"
                    type="button"
                    data-action="toggle-profile-password"
                    aria-label="Tampilkan ulang password baru"
                    aria-controls="profile-confirm-password"
                    title="Tampilkan password"
                  >${icons.eye}</button>
                </div>
              </div>
            </div>
            <p
              class="profile-form-message"
              id="profile-password-message"
              role="status"
              aria-live="polite"
            ></p>
            <div class="profile-form-actions">
              <button class="primary-button" type="submit">
                Perbarui password
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>`;

  renderAppShell("Profil", "profile", content);
}
