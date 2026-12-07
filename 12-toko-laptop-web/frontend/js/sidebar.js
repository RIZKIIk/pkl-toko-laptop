// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/sidebar.md
// Interaksi sidebar: menu aktif, drawer ponsel, dan mode ringkas desktop.
import { setSidebarCollapsed, state } from "./shared.js";

const MOBILE_LAYOUT = "(max-width: 620px)";
let hoverExpandedSidebar = false;

function isMobileLayout() {
  return window.matchMedia(MOBILE_LAYOUT).matches;
}

function isEmptySidebarArea(target) {
  if (!(target instanceof Element)) return false;
  const sidebar = target.closest("#sidebar");
  if (!sidebar) return false;
  return !target.closest(
    "a, button, input, select, textarea, .sidebar-label, .sidebar-brand-slot, .profile-mini",
  );
}

function setDesktopSidebarCollapsed(collapsed, persist = true) {
  const layout = document.querySelector(".app-layout");
  if (!layout) return;

  state.sidebarCollapsed = Boolean(collapsed);
  layout.classList.toggle("sidebar-collapsed", state.sidebarCollapsed);
  if (persist) setSidebarCollapsed(state.sidebarCollapsed);
  updateToggleLabel();
}

function updateToggleLabel() {
  const button = document.querySelector('[data-action="menu"]');
  const sidebar = document.querySelector("#sidebar");
  const edgeButton = document.querySelector('[data-action="sidebar-edge-toggle"]');
  if (!button || !sidebar) return;

  const mobile = isMobileLayout();
  const wasOpenOnMobile = !mobile && sidebar.classList.contains("open");
  if (!mobile) {
    sidebar.classList.remove("open");
    document.querySelector("#sidebar-shade")?.classList.remove("open");
    document.querySelector(".main-area")?.removeAttribute("inert");
    document.body.classList.remove("sidebar-open");
  }
  const expanded = mobile
    ? sidebar.classList.contains("open")
    : !state.sidebarCollapsed;
  const label = mobile
    ? expanded
      ? "Tutup menu"
      : "Buka menu"
    : expanded
      ? "Kecilkan sidebar"
      : "Besarkan sidebar";

  button.setAttribute("aria-expanded", String(expanded));
  button.setAttribute("aria-label", label);
  button.title = label;
  const edgeLabel = expanded ? "Ciutkan sidebar" : "Buka sidebar";
  edgeButton?.setAttribute("aria-expanded", String(expanded));
  edgeButton?.setAttribute("aria-label", edgeLabel);
  if (edgeButton) edgeButton.title = edgeLabel;
  const visibleToggleLabel = button.querySelector(".menu-toggle-label");
  if (visibleToggleLabel)
    visibleToggleLabel.textContent = expanded ? "Tutup" : "Menu";
  sidebar.toggleAttribute("inert", mobile && !expanded);
  sidebar.setAttribute("aria-hidden", String(mobile && !expanded));
  const mainArea = document.querySelector(".main-area");
  if (mainArea) mainArea.toggleAttribute("inert", mobile && expanded);
  if (wasOpenOnMobile) button.focus({ preventScroll: true });
}

function closeMobileSidebar() {
  const wasOpen = document.querySelector("#sidebar")?.classList.contains("open");
  document.querySelector("#sidebar")?.classList.remove("open");
  document.querySelector("#sidebar-shade")?.classList.remove("open");
  document.querySelector(".main-area")?.removeAttribute("inert");
  document.body.classList.remove("sidebar-open");
  updateToggleLabel();
  if (wasOpen)
    document
      .querySelector('[data-action="menu"]')
      ?.focus({ preventScroll: true });
}

function activateLink(link) {
  document.querySelectorAll(".nav-link").forEach((item) => {
    const active = item === link;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  if (isMobileLayout()) closeMobileSidebar();
}

function toggleSidebar() {
  const layout = document.querySelector(".app-layout");
  const sidebar = document.querySelector("#sidebar");
  if (!layout || !sidebar) return;

  if (isMobileLayout()) {
    const isOpen = sidebar.classList.toggle("open");
    document.querySelector("#sidebar-shade")?.classList.toggle("open", isOpen);
    document.querySelector(".main-area")?.toggleAttribute("inert", isOpen);
    document.body.classList.toggle("sidebar-open", isOpen);
    updateToggleLabel();
    document
      .querySelector(isOpen ? ".sidebar-dismiss" : '[data-action="menu"]')
      ?.focus({ preventScroll: true });
  } else {
    hoverExpandedSidebar = false;
    setDesktopSidebarCollapsed(!state.sidebarCollapsed);
  }
}

// Event delegation tetap bekerja setelah dashboard dirender ulang.
export function initSidebarControls() {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    if (event.target.id === "sidebar-shade") {
      closeMobileSidebar();
      return;
    }

    if (!isMobileLayout() && isEmptySidebarArea(event.target)) {
      if (hoverExpandedSidebar) {
        hoverExpandedSidebar = false;
        setDesktopSidebarCollapsed(false);
      } else {
        toggleSidebar();
      }
      return;
    }

    const control = event.target.closest("[data-action]");
    if (!control) return;

    if (control.dataset.action === "sidebar-edge-toggle") {
      toggleSidebar();
      return;
    }
    if (control.dataset.action === "menu") toggleSidebar();
    if (control.dataset.action === "menu-close") closeMobileSidebar();
    if (
      [
        "nav-dashboard",
        "nav-products",
        "nav-manage-users",
        "nav-create-user",
        "nav-profile",
      ].includes(control.dataset.action)
    )
      activateLink(control);
  });

  document.addEventListener("pointerover", (event) => {
    if (
      isMobileLayout() ||
      event.pointerType === "touch" ||
      !state.sidebarCollapsed ||
      !isEmptySidebarArea(event.target)
    )
      return;

    hoverExpandedSidebar = true;
    setDesktopSidebarCollapsed(false, false);
  });

  document.addEventListener("pointerout", (event) => {
    if (!hoverExpandedSidebar || isMobileLayout()) return;
    const staysInSidebar = (target) =>
      target instanceof Element &&
      (target.closest("#sidebar") || target.closest(".sidebar-edge-toggle"));
    if (staysInSidebar(event.relatedTarget)) return;

    hoverExpandedSidebar = false;
    setDesktopSidebarCollapsed(true, false);
  });

  document.addEventListener("keydown", (event) => {
    const sidebar = document.querySelector("#sidebar");
    if (!sidebar?.classList.contains("open") || !isMobileLayout()) return;

    if (event.key === "Escape") {
      closeMobileSidebar();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = Array.from(
      sidebar.querySelectorAll('a[href], button:not([disabled])'),
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (isMobileLayout() && hoverExpandedSidebar) {
      hoverExpandedSidebar = false;
      setDesktopSidebarCollapsed(true, false);
    }
    updateToggleLabel();
  });
}
