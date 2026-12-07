// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/auth-pages.md
// Tampilan bantuan akun dan formulir pendaftaran.
import { app, brand, html } from "./shared.js";
import { themeToggleMarkup } from "./theme.js";

export function renderForgotPassword() {
  document.title = "Lupa password · LaptopKu";
  app.innerHTML = html`<section class="login-page">
    <div class="login-shell recovery-shell">
      <aside class="login-aside">
        ${brand()}
        <div class="login-promo">
          <p class="eyebrow">Bantuan akun</p>
          <h1>Butuh bantuan masuk ke Laptop<span>Ku</span>?</h1>
          <p>
            Pulihkan akses akunmu melalui bantuan admin toko LaptopKu.
          </p>
          <div class="login-art" aria-hidden="true">
            <img
              class="login-illustration"
              src="/assets/images/laptopku-hero.svg"
              width="560"
              height="300"
              alt=""
            />
          </div>
        </div>
        <div class="login-foot">
          © ${new Date().getFullYear()} LaptopKu · Toko laptop
        </div>
      </aside>
      <section class="login-form-side">
        <div class="auth-top">
          ${brand("mobile-brand")}${themeToggleMarkup()}
        </div>
        <p class="eyebrow">Pemulihan akun</p>
        <h2>Lupa password?</h2>
        <p class="form-intro">
          Masukkan email yang terdaftar. Kami akan membantu mengarahkan
          pemulihan akunmu.
        </p>
        <div id="recovery-message" class="login-error" role="status"></div>
        <form id="recovery-form" novalidate>
          <div class="field">
            <label for="recovery-email">Email terdaftar</label>
            <input
              id="recovery-email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="nama@email.com"
              required
              maxlength="254"
            />
            <small class="field-hint">
              Untuk saat ini, pemulihan password dibantu oleh admin toko.
            </small>
          </div>
          <button class="primary-button login-submit" type="submit">
            Kirim tautan reset
          </button>
        </form>
        <p class="login-help">
          <a class="auth-link" href="/login">← Kembali ke login</a>
        </p>
      </section>
    </div>
  </section>`;

  const form = document.querySelector("#recovery-form");
  const message = document.querySelector("#recovery-message");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = form.elements.email.value.trim();
    if (!email || !form.elements.email.validity.valid) {
      message.textContent = "Masukkan alamat email dengan format yang benar.";
      message.classList.remove("success", "info");
      message.classList.add("visible");
      form.elements.email.focus();
      return;
    }
    message.textContent =
      "Reset lewat email belum tersedia. Hubungi admin toko untuk memulihkan password.";
    message.classList.remove("success");
    message.classList.add("visible", "info");
  });
}

// Form mengikuti desain pendaftaran di PDF; pembuatan akun mandiri belum
// tersedia karena akun baru saat ini dikelola melalui admin toko.
export function renderRegister() {
  document.title = "Daftar · LaptopKu";
  app.innerHTML = html`<section class="login-page">
    <div class="login-shell register-shell">
      <aside class="login-aside">
        ${brand()}
        <div class="login-promo">
          <p class="eyebrow">Katalog LaptopKu</p>
          <h1>Mau cari laptop? Cari di Laptop<span>Ku</span>.</h1>
          <p>Daftar untuk menjelajahi katalog laptop yang tersedia.</p>
          <div class="login-art" aria-hidden="true">
            <img
              class="login-illustration"
              src="/assets/images/laptopku-hero.svg"
              width="560"
              height="300"
              alt=""
            />
          </div>
        </div>
        <div class="login-foot">
          © ${new Date().getFullYear()} LaptopKu · Toko laptop
        </div>
      </aside>
      <section class="login-form-side">
        <div class="auth-top">
          ${brand("mobile-brand")}${themeToggleMarkup()}
        </div>
        <p class="eyebrow">Akun LaptopKu</p>
        <h2>Buat akun baru</h2>
        <p class="form-intro">
          Lengkapi data di bawah untuk membuat akun kamu.
        </p>
        <div id="register-message" class="login-error" role="status"></div>
        <form id="register-form" novalidate>
          <div class="field">
            <label for="register-username">Username</label>
            <div class="input-wrap input-with-icon">
              <span class="input-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                </svg>
              </span>
              <input
                class="icon-input"
                id="register-username"
                name="username"
                autocomplete="username"
                placeholder="Masukkan username"
                required
                maxlength="100"
              />
            </div>
          </div>
          <div class="field">
            <label for="register-email">Email</label>
            <div class="input-wrap input-with-icon">
              <span class="input-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <input
                class="icon-input"
                id="register-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="nama@email.com"
                required
                maxlength="254"
              />
            </div>
          </div>
          <div class="field">
            <label for="register-password">Password</label>
            <div class="input-wrap input-with-icon">
              <span class="input-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                </svg>
              </span>
              <input
                class="icon-input"
                id="register-password"
                name="password"
                type="password"
                autocomplete="new-password"
                placeholder="Minimal 8 karakter"
                required
                minlength="8"
              />
            </div>
          </div>
          <div class="field">
            <label for="register-confirm-password">Konfirmasi password</label>
            <div class="input-wrap input-with-icon">
              <span class="input-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                </svg>
              </span>
              <input
                class="icon-input"
                id="register-confirm-password"
                name="confirmPassword"
                type="password"
                autocomplete="new-password"
                placeholder="Masukkan ulang password"
                required
                minlength="8"
              />
            </div>
          </div>
          <button class="primary-button login-submit" type="submit">
            Daftar <span aria-hidden="true">→</span>
          </button>
        </form>
        <p class="login-help">
          Sudah punya akun?
          <a class="auth-link" href="/login">Masuk</a>
        </p>
      </section>
    </div>
  </section>`;

  const form = document.querySelector("#register-form");
  const message = document.querySelector("#register-message");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = form.elements.username.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    const confirmPassword = form.elements.confirmPassword.value;
    if (!username || !email || !form.elements.email.validity.valid) {
      message.textContent =
        "Lengkapi username dan email dengan format yang benar.";
      message.classList.remove("success", "info");
      message.classList.add("visible");
      (!username ? form.elements.username : form.elements.email).focus();
      return;
    }
    if (password.length < 8) {
      message.textContent = "Password harus terdiri dari minimal 8 karakter.";
      message.classList.remove("success", "info");
      message.classList.add("visible");
      form.elements.password.focus();
      return;
    }
    if (password !== confirmPassword) {
      message.textContent = "Konfirmasi password belum sama.";
      message.classList.remove("success", "info");
      message.classList.add("visible");
      form.elements.confirmPassword.focus();
      return;
    }
    message.textContent =
      "Pendaftaran mandiri belum tersedia. Akun baru dapat dibuat oleh admin toko.";
    message.classList.remove("success");
    message.classList.add("visible", "info");
  });
}
