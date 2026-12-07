// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/profile-actions.md
// Menangani perubahan username dan password pada halaman profil.
import { api, app, icons, state, toast } from "./shared.js";
import { renderProfilePage } from "./profile-view.js";

function setFeedback(form, message, kind = "") {
  const output = form.querySelector(".profile-form-message");
  if (!output) return;
  output.textContent = message;
  output.classList.toggle("error", kind === "error");
  output.classList.toggle("success", kind === "success");
}

function setBusy(form, busy) {
  const submit = form.querySelector('button[type="submit"]');
  form.querySelectorAll("input, button").forEach((field) => {
    field.disabled = busy;
  });
  form.setAttribute("aria-busy", String(busy));
  if (!submit) return;

  if (busy) {
    submit.dataset.idleMarkup = submit.innerHTML;
    submit.textContent = "Menyimpan…";
  } else if (submit.dataset.idleMarkup) {
    submit.innerHTML = submit.dataset.idleMarkup;
    delete submit.dataset.idleMarkup;
  }
}

async function simpanNama(form) {
  const username = form.elements.username.value.trim();
  if (!username) {
    setFeedback(form, "Nama pengguna wajib diisi.", "error");
    form.elements.username.focus();
    return;
  }
  if (username.length > 100) {
    setFeedback(form, "Nama pengguna maksimal 100 karakter.", "error");
    form.elements.username.focus();
    return;
  }
  if (username === state.user?.username) {
    setFeedback(form, "Nama pengguna masih sama.", "success");
    return;
  }

  setFeedback(form, "");
  setBusy(form, true);
  try {
    const result = await api("/api/auth/profile", {
      method: "PATCH",
      body: JSON.stringify({ username }),
    });
    state.user.username = result.data.username;
    renderProfilePage();
    document.querySelector("#profile-username")?.focus({ preventScroll: true });
    toast(result.message || "Nama pengguna berhasil diperbarui.");
  } catch (error) {
    setFeedback(form, error.message || "Nama pengguna gagal diperbarui.", "error");
  } finally {
    setBusy(form, false);
  }
}

async function simpanPassword(form) {
  const currentPassword = form.elements.current_password.value;
  const newPassword = form.elements.new_password.value;
  const confirmPassword = form.elements.confirm_password.value;

  if (newPassword !== confirmPassword) {
    setFeedback(form, "Konfirmasi password baru tidak sama.", "error");
    form.elements.confirm_password.focus();
    return;
  }

  setFeedback(form, "");
  setBusy(form, true);
  try {
    const result = await api("/api/auth/password", {
      method: "PATCH",
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      }),
    });
    form.reset();
    form.querySelectorAll('[data-action="toggle-profile-password"]').forEach((toggle) => {
      const input = document.getElementById(toggle.getAttribute("aria-controls"));
      if (!(input instanceof HTMLInputElement)) return;
      input.type = "password";
      toggle.innerHTML = icons.eye;
      toggle.setAttribute(
        "aria-label",
        `Tampilkan ${input.labels?.[0]?.textContent?.toLowerCase() || "password"}`,
      );
      toggle.title = "Tampilkan password";
    });
    setFeedback(form, result.message || "Password berhasil diperbarui.", "success");
  } catch (error) {
    setFeedback(form, error.message || "Password gagal diperbarui.", "error");
  } finally {
    setBusy(form, false);
  }
}

export function initProfileActions() {
  app.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (
      form.id !== "profile-username-form" &&
      form.id !== "profile-password-form"
    )
      return;

    event.preventDefault();
    if (form.id === "profile-username-form") simpanNama(form);
    else simpanPassword(form);
  });

  app.addEventListener("input", (event) => {
    const form = event.target.closest?.("#profile-username-form, #profile-password-form");
    if (form) setFeedback(form, "");
  });

  app.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const toggle = event.target.closest('[data-action="toggle-profile-password"]');
    if (!toggle) return;

    const input = document.getElementById(toggle.getAttribute("aria-controls"));
    if (!(input instanceof HTMLInputElement)) return;
    const visible = input.type === "password";
    input.type = visible ? "text" : "password";
    toggle.innerHTML = visible ? icons.eyeOff : icons.eye;
    toggle.setAttribute(
      "aria-label",
      `${visible ? "Sembunyikan" : "Tampilkan"} ${input.labels?.[0]?.textContent?.toLowerCase() || "password"}`,
    );
    toggle.title = visible ? "Sembunyikan password" : "Tampilkan password";
    input.focus({ preventScroll: true });
  });
}
