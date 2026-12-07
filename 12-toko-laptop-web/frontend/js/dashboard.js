// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/dashboard.md
// Memuat data dashboard yang hanya tersedia setelah autentikasi.
import { ApiError, api, app, esc, html, reportError, state } from "./shared.js";
import { renderLogin } from "./login.js";
import { normalizeLaptop } from "./inventory-view.js";
import { renderDashboard } from "./dashboard-view.js";
import { renderProfilePage } from "./profile-view.js";
import { openAdminUsersPage, openCreateUserPage } from "./user-actions.js";

const SESSION_CHECK_INTERVAL_MS = 15_000;
let sessionCheckTimer;
let sessionCheckInProgress = false;

export async function loadLaptops() {
  const result = await api("/api/laptops");
  state.laptops = (result.data || []).map(normalizeLaptop);
}

async function checkActiveSession() {
  if (sessionCheckInProgress || document.visibilityState === "hidden") return;
  sessionCheckInProgress = true;
  try {
    await api("/api/auth/session");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      stopSessionWatch();
    }
  } finally {
    sessionCheckInProgress = false;
  }
}

function startSessionWatch() {
  if (sessionCheckTimer) return;
  sessionCheckTimer = window.setInterval(
    checkActiveSession,
    SESSION_CHECK_INTERVAL_MS,
  );
  document.addEventListener("visibilitychange", checkActiveSession);
}

function stopSessionWatch() {
  if (sessionCheckTimer) window.clearInterval(sessionCheckTimer);
  sessionCheckTimer = undefined;
  document.removeEventListener("visibilitychange", checkActiveSession);
}

// Memastikan session valid sebelum memuat data dashboard.
export async function openDashboard() {
  const isCreateUserPage = location.pathname === "/dashboard/users/new";
  const isAdminUsersPage = location.pathname === "/dashboard/users";
  const isProfilePage = location.pathname === "/dashboard/profile";
  if (
    location.pathname !== "/dashboard" &&
    !isCreateUserPage &&
    !isAdminUsersPage &&
    !isProfilePage
  ) {
    try {
      await api("/api/auth/session");
      location.replace("/dashboard");
    } catch (_) {
      renderLogin();
    }
    return;
  }
  try {
    const result = await api("/api/auth/session");
    state.user = result.data;
    startSessionWatch();
    if (isCreateUserPage) {
      if (state.user.role !== "admin") {
        location.replace("/dashboard");
        return;
      }
      await openCreateUserPage();
      return;
    }
    if (isAdminUsersPage) {
      if (state.user.role !== "admin") {
        location.replace("/dashboard");
        return;
      }
      await openAdminUsersPage();
      return;
    }
    if (isProfilePage) {
      renderProfilePage();
      return;
    }
    await loadLaptops();
    renderDashboard();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      renderLogin();
      return;
    }
    reportError(error);
    app.innerHTML = html`<div class="error-state error-state-page">
      <strong>${isCreateUserPage
        ? "Halaman tambah akun belum dapat dimuat"
        : isAdminUsersPage
          ? "Halaman kelola akun belum dapat dimuat"
          : isProfilePage
            ? "Profil belum dapat dimuat"
            : "Dashboard belum dapat dimuat"}</strong>
      <p>${esc(error.message)}</p>
      <button class="secondary-button" data-action="${isCreateUserPage
        ? "retry-account"
        : "retry"}">Coba lagi</button>
    </div>`;
  }
}

export async function refreshDashboard() {
  try {
    await loadLaptops();
    renderDashboard();
  } catch (error) {
    reportError(error);
  }
}
