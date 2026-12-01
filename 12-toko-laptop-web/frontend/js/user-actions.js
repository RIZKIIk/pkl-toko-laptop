// Daftar akun admin, perubahan role, dan form admin untuk membuat akun.
import { api, state, toast } from "./shared.js";
import { renderAdminUsersPage, renderCreateUserPage } from "./dashboard-view.js";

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
  const rows = Array.from(document.querySelectorAll("[data-admin-user-row]"));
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

  applyFilters();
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
