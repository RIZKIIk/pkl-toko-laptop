// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/user-actions.md
// Daftar akun admin, perubahan role, dan form admin untuk membuat akun.
import { api, dialog, esc, html, icons, roleName, state, toast } from "./shared.js";
import { renderAdminUsersPage, renderCreateUserPage } from "./admin-view.js";

// Memuat daftar akun dan role yang tersedia bagi admin.
export async function openAdminUsersPage() {
  if (state.user?.role !== "admin") {
    toast("Hanya admin yang dapat mengelola akun pengguna.", true);
    location.replace("/dashboard");
    return;
  }

  try {
    const [userResult, roleResult] = await Promise.all([
      api("/api/admin/users"),
      api("/api/admin/roles"),
    ]);
    const users = userResult.data || [];
    const roles = roleResult.data?.roles || [];
    renderAdminUsersPage(users, roles);
    bindAdminUsersPage(users, roles);
  } catch (error) {
    renderAdminUsersPage([], [], error.message || "Daftar akun belum dapat dimuat.");
  }
}

function bindAdminUsersPage(users, roles) {
  let rows = Array.from(document.querySelectorAll("[data-admin-user-row]"));
  const search = document.querySelector("#admin-user-search");
  const roleFilter = document.querySelector("#admin-user-filter");
  const emptyState = document.querySelector("#admin-users-empty");
  const count = document.querySelector("#admin-users-count");

  function applyFilters() {
    const query = search.value.trim().toLocaleLowerCase();
    const selectedRole = roleFilter.value;
    let visibleCount = 0;
    for (const row of rows) {
      const matchesUsername = row.dataset.username.includes(query);
      const matchesRole = selectedRole === "all" || row.dataset.role === selectedRole;
      row.hidden = !matchesUsername || !matchesRole;
      if (!row.hidden) visibleCount += 1;
    }
    emptyState.hidden = visibleCount > 0;
    count.textContent = `Menampilkan ${visibleCount} dari ${rows.length} akun`;
  }

  search?.addEventListener("input", applyFilters);
  roleFilter?.addEventListener("change", applyFilters);

  document.querySelectorAll('[data-action="admin-user-role"]').forEach((select) => {
    select.addEventListener("change", async () => {
      const username = select.dataset.username;
      const previousRole = select.dataset.currentRole;
      const nextRole = select.value;
      const row = select.closest("[data-admin-user-row]");
      if (!row || nextRole === previousRole) return;

      select.disabled = true;
      row.setAttribute("aria-busy", "true");
      try {
        const result = await api(
          `/api/admin/users/${encodeURIComponent(username)}/role`,
          {
            method: "PATCH",
            body: JSON.stringify({ role: nextRole }),
          },
        );
        const selectedRole = roles.find((role) => role.value === nextRole);
        const badge = row.querySelector(".role-badge");
        badge.classList.remove("admin", "buyer", "restocker");
        badge.classList.add(nextRole);
        badge.textContent = selectedRole?.label || nextRole;
        row.dataset.role = nextRole;
        select.dataset.currentRole = nextRole;
        const user = users.find((item) => item.username === username);
        if (user) user.role = nextRole;
        toast(
          result.message || `Role ${username} diperbarui menjadi ${selectedRole?.label || nextRole}.`,
        );
        applyFilters();
      } catch (error) {
        select.value = previousRole;
        toast(error.message || "Role belum dapat diperbarui.", true);
      } finally {
        select.disabled = false;
        row.removeAttribute("aria-busy");
      }
    });
  });

  document.querySelectorAll('[data-action="admin-user-delete"]').forEach((button) => {
    button.addEventListener("click", () => {
      const username = button.dataset.username;
      const user = users.find((item) => item.username === username);
      const row = button.closest("[data-admin-user-row]");
      if (user && row) showDeleteUserDialog(user, row);
    });
  });

  applyFilters();

  function showDeleteUserDialog(user, row) {
    const role = roleName(user.role);
    const initial = (user.username || "U").trim().charAt(0).toUpperCase();
    const wasOpen = dialog.open;
    dialog.classList.remove("receipt-dialog");
    dialog.innerHTML = html`<div class="dialog-head">
        <div>
          <h2 id="admin-delete-title">Hapus akun pengguna?</h2>
          <p>Tinjau akun ini sebelum melanjutkan.</p>
        </div>
        <button
          class="dialog-close"
          data-action="close-dialog"
          type="button"
          aria-label="Tutup dialog"
          title="Tutup dialog"
        >${icons.close}</button>
      </div>
      <div class="dialog-body">
        <form class="admin-delete-form" id="admin-delete-user-form">
          <div class="admin-delete-summary">
            <span class="admin-user-avatar">${esc(initial)}</span>
            <div class="admin-delete-summary-copy">
              <strong>${esc(user.username)}</strong>
              <span>Akun #${esc(user.id)} · ${esc(role)}</span>
            </div>
          </div>
          <p class="admin-delete-instruction" id="admin-delete-instruction">
            Akun akan dihapus dari daftar dan tidak bisa dipakai untuk login lagi.
            Riwayat transaksi tetap tersimpan tanpa keterkaitan ke akun ini.
            Untuk memastikan, ketik <strong>${esc(user.username)}</strong> di bawah.
          </p>
          <div class="field">
            <label for="admin-delete-confirm-username">Konfirmasi username</label>
            <input
              class="admin-delete-confirm-input"
              id="admin-delete-confirm-username"
              name="username"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              required
              aria-describedby="admin-delete-hint"
            />
            <small class="field-hint" id="admin-delete-hint">
              Penulisan harus sama persis dengan username akun.
            </small>
          </div>
          <p class="dialog-message" id="admin-delete-message" role="alert" aria-live="polite"></p>
          <div class="dialog-actions">
            <button class="secondary-button" data-action="close-dialog" type="button">Batal</button>
            <button
              class="primary-button button-danger admin-delete-submit"
              id="admin-delete-submit"
              type="submit"
              disabled
            >
              ${icons.trash}<span>Hapus akun</span>
            </button>
          </div>
        </form>
      </div>`;
    dialog.setAttribute("aria-labelledby", "admin-delete-title");
    dialog.setAttribute("aria-describedby", "admin-delete-instruction");
    if (!wasOpen) dialog.showModal();

    const form = dialog.querySelector("#admin-delete-user-form");
    const confirmation = form.elements.username;
    const submit = form.querySelector("#admin-delete-submit");
    const message = form.querySelector("#admin-delete-message");
    confirmation.focus({ preventScroll: true });

    confirmation.addEventListener("input", () => {
      submit.disabled = confirmation.value !== user.username;
      message.classList.remove("visible");
      message.textContent = "";
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (confirmation.value !== user.username) {
        confirmation.focus();
        return;
      }

      const cancelButtons = form.querySelectorAll('[data-action="close-dialog"]');
      confirmation.disabled = true;
      submit.disabled = true;
      cancelButtons.forEach((cancel) => (cancel.disabled = true));
      form.setAttribute("aria-busy", "true");
      submit.querySelector("span").textContent = "Menghapus…";
      try {
        const result = await api(
          `/api/admin/users/${encodeURIComponent(user.username)}`,
          { method: "DELETE" },
        );
        dialog.close();
        row.remove();
        rows = rows.filter((item) => item !== row);
        const userIndex = users.findIndex((item) => Number(item.id) === Number(user.id));
        if (userIndex >= 0) users.splice(userIndex, 1);
        applyFilters();
        toast(result.message || `Akun ${user.username} berhasil dihapus.`);
      } catch (error) {
        message.textContent = error.message || "Akun belum dapat dihapus.";
        message.classList.add("visible");
        confirmation.disabled = false;
        cancelButtons.forEach((cancel) => (cancel.disabled = false));
        submit.querySelector("span").textContent = "Hapus akun";
        submit.disabled = confirmation.value !== user.username;
      } finally {
        form.removeAttribute("aria-busy");
      }
    });
  }
}

export async function openCreateUserPage() {
  if (state.user?.role !== "admin") {
    toast("Hanya admin yang dapat membuat akun pengguna.", true);
    location.replace("/dashboard");
    return;
  }

  try {
    const result = await api("/api/admin/roles");
    const roles = result.data?.roles || [];
    if (!roles.length) {
      renderCreateUserPage([], "Belum ada role yang tersedia untuk akun baru.");
      return;
    }

    renderCreateUserPage(roles);
    bindCreateUserForm(roles);
  } catch (error) {
    renderCreateUserPage([], error.message || "Daftar role belum dapat dimuat.");
  }
}

function bindCreateUserForm(roles) {
  const form = document.querySelector("#admin-user-form");
  if (!form) return;

  const roleSelect = form.elements.role;
  const roleDescription = document.querySelector("#admin-role-description");
  const message = document.querySelector("#admin-user-message");
  const submit = document.querySelector("#admin-user-submit");

  form.elements.username.focus({ preventScroll: true });
  roleSelect.addEventListener("change", () => {
    const selectedRole = roles.find((role) => role.value === roleSelect.value);
    roleDescription.textContent =
      selectedRole?.description || "Role menentukan akses akun di toko.";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.classList.remove("visible");
    submit.disabled = true;
    submit.textContent = "Membuat akun...";

    const username = form.elements.username.value.trim();
    const password = form.elements.password.value;
    const role = roleSelect.value;
    if (!username) {
      message.textContent = "Username wajib diisi.";
      message.classList.add("visible");
      form.elements.username.focus();
      submit.disabled = false;
      submit.textContent = "Buat akun";
      return;
    }

    try {
      const result = await api("/api/admin/users", {
        method: "POST",
        body: JSON.stringify({ username, password, role }),
      });
      const selectedRole = roles.find((item) => item.value === role);
      toast(
        `${result.message || "Akun berhasil dibuat"}: ${username} (${selectedRole?.label || role}).`,
      );
      form.reset();
      roleDescription.textContent =
        roles[0].description || "Role menentukan akses akun di toko.";
      form.elements.username.focus({ preventScroll: true });
    } catch (error) {
      message.textContent = error.message || "Akun belum dapat dibuat.";
      message.classList.add("visible");
    } finally {
      submit.disabled = false;
      submit.textContent = "Buat akun";
    }
  });
}
