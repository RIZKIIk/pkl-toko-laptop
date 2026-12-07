// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/dashboard-view.md
// Ringkasan dashboard dan status persediaan.
import { esc, html, icons, state } from "./shared.js";
import { inventoryMarkup } from "./inventory-view.js";
import { renderAppShell } from "./dashboard-shell.js";

function dashboardMetric(label, value, description) {
  return html`<article class="dashboard-metric-card">
    <span class="dashboard-metric-label">${label}</span>
    <strong class="dashboard-metric-value">${value}</strong>
    <span class="dashboard-metric-description">${description}</span>
  </article>`;
}

function stockStatusRow(label, count, total, tone) {
  const width = total ? Math.round((count / total) * 100) : 0;
  return html`<div class="stock-status-row">
    <div class="stock-status-label">
      <strong>${label}</strong><span>${count} model</span>
    </div>
    <div
      class="stock-status-track"
      role="img"
      aria-label="${label}: ${count} dari ${total} model"
    >
      <span class="stock-status-fill ${tone}" style="width: ${width}%"></span>
    </div>
  </div>`;
}

function stockAlertRow(item) {
  const stock = Number(item.stok || 0);
  const out = stock === 0;
  const productName = esc(item.nama);
  return html`<tr>
    <td>
      <div class="dashboard-product-name">
        <span class="dashboard-product-mark" aria-hidden="true">L</span>
        <strong>${productName}</strong>
      </div>
    </td>
    <td>${esc(item.merek)}</td>
    <td>
      <div class="dashboard-stock-cell">
        <span class="dashboard-stock-quantity ${out ? "out" : "low"}">
          ${out ? "0 unit" : `${stock} unit`}
        </span>
        <span class="dashboard-stock-state ${out ? "out" : "low"}">
          ${out ? "Habis" : "Menipis"}
        </span>
      </div>
    </td>
  </tr>`;
}

// Menampilkan ringkasan dan daftar laptop sesuai role pengguna.
export function renderDashboard() {
  const user = state.user;
  const totalStock = state.laptops.reduce(
    (sum, item) => sum + Number(item.stok || 0),
    0,
  );
  const safeStock = state.laptops.filter(
    (item) => Number(item.stok || 0) >= 4,
  ).length;
  const lowStock = state.laptops.filter((item) => {
    const stock = Number(item.stok || 0);
    return stock > 0 && stock < 4;
  }).length;
  const outOfStock = state.laptops.filter(
    (item) => Number(item.stok || 0) === 0,
  ).length;
  const needsAttention = lowStock + outOfStock > 0;
  const stockAlertSummary = [
    lowStock ? `${lowStock} model perlu dipantau` : "",
    outOfStock ? `${outOfStock} model perlu di restock` : "",
  ]
    .filter(Boolean)
    .join(" dan ");
  const stockAlerts = state.laptops
    .filter((item) => Number(item.stok || 0) < 4)
    .sort((a, b) => Number(a.stok || 0) - Number(b.stok || 0));
  const totalModels = state.laptops.length;
  document.title = "Dashboard · LaptopKu";
  const content = html`<section
      class="dashboard-welcome"
      aria-labelledby="dashboard-heading"
    >
      <div>
        <p class="dashboard-page-kicker">Ringkasan toko</p>
        <h1 id="dashboard-heading">Selamat datang, ${esc(user.username)}</h1>
        <p>Pantau kondisi katalog dan persediaan LaptopKu.</p>
      </div>
      <a class="dashboard-catalog-link" href="#products">
        ${icons.laptop} Lihat katalog
      </a>
    </section>
    <section class="dashboard-metrics" aria-label="Ringkasan toko">
      ${dashboardMetric("Model laptop", totalModels, "Model terdaftar")}
      ${dashboardMetric(
        "Total stok",
        new Intl.NumberFormat("id-ID").format(totalStock),
        "Unit tersedia di katalog",
      )}
      ${dashboardMetric("Stok menipis", lowStock, "Model perlu dipantau")}
    </section>
    <section class="dashboard-overview-grid" aria-label="Ringkasan persediaan">
      <article class="dashboard-overview-card stock-alert-panel">
        <div class="dashboard-overview-heading">
          <h2>Produk perlu diperhatikan</h2>
          <p>Model dengan stok menipis atau habis di LaptopKu.</p>
        </div>
        ${stockAlerts.length
          ? html`<div class="dashboard-alert-table-scroll">
              <table class="dashboard-alert-table">
                <thead>
                  <tr>
                    <th>Produk</th>
                    <th>Merek</th>
                    <th>Sisa stok</th>
                  </tr>
                </thead>
                <tbody>${stockAlerts.map(stockAlertRow).join("")}</tbody>
              </table>
            </div>`
          : html`<div class="dashboard-stock-empty">
              ${totalModels
                ? "Semua produk memiliki stok yang cukup."
                : "Belum ada produk dalam katalog."}
            </div>`}
        <div
          class="dashboard-alert-note${needsAttention ? " attention" : " healthy"}"
        >
          <strong>
            ${needsAttention ? stockAlertSummary : "Semua stok aman"}
          </strong>
          <span>
            ${needsAttention
              ? "Periksa persediaan yang dibutuhkan pelanggan."
              : "Belum ada produk yang perlu direstok."}
          </span>
        </div>
        <p class="dashboard-overview-footnote">
          Daftar ini menampilkan produk berstatus menipis dan habis.
        </p>
      </article>
      <article class="dashboard-overview-card stock-status-panel">
        <div class="dashboard-overview-heading">
          <h2>Status persediaan</h2>
          <p>Perbandingan jumlah model berdasarkan status stok.</p>
        </div>
        <div class="dashboard-total-models">
          <span>Total model</span>
          <strong>${totalModels} model</strong>
        </div>
        <div class="stock-status-chart">
          ${stockStatusRow("Aman", safeStock, totalModels, "safe")}
          ${stockStatusRow("Habis", outOfStock, totalModels, "out")}
          ${stockStatusRow("Menipis", lowStock, totalModels, "low")}
        </div>
        <div class="dashboard-stock-scale" aria-hidden="true">
          <span>0 model</span><span>${totalModels} model</span>
        </div>
        <p class="dashboard-overview-footnote">
          ${safeStock} dari ${totalModels} model berada dalam status aman.
        </p>
      </article>
    </section>
    <section class="inventory-panel dashboard-catalog-panel" id="products">
      <div class="panel-heading">
        <div>
          <h2>Produk laptop</h2>
          <p>Laptop yang dijual di LaptopKu.</p>
        </div>
        <div class="panel-tools">
          <label class="search-box"
            >${icons.search}<input
              id="search"
              type="search"
              value="${esc(state.search)}"
              placeholder="Cari nama atau merek..."
              aria-label="Cari nama atau merek" /></label
          ><select
            class="tool-select"
            id="stock-filter"
            aria-label="Filter berdasarkan stok"
          >
            <option value="all" ${state.stockFilter === "all" ? "selected" : ""}>Semua stok</option>
            <option value="available" ${state.stockFilter === "available" ? "selected" : ""}>Tersedia</option>
            <option value="low" ${state.stockFilter === "low" ? "selected" : ""}>Menipis</option>
            <option value="out" ${state.stockFilter === "out" ? "selected" : ""}>Habis</option>
          </select><select
            class="tool-select sort-select"
            id="product-sort"
            aria-label="Urutkan produk"
          >
            <option value="default" ${state.productSort === "default" ? "selected" : ""}>Urutan awal</option>
            <option value="name" ${state.productSort === "name" ? "selected" : ""}>Nama A–Z</option>
            <option value="price-asc" ${state.productSort === "price-asc" ? "selected" : ""}>Harga terendah</option>
            <option value="price-desc" ${state.productSort === "price-desc" ? "selected" : ""}>Harga tertinggi</option>
          </select>
        </div>
      </div>
      <div id="inventory-content">${inventoryMarkup(state.laptops)}</div>
    </section>`;

  const activePage = location.hash === "#products" ? "products" : "dashboard";
  renderAppShell(
    activePage === "products" ? "Produk laptop" : "Dashboard",
    activePage,
    content,
  );
  if (location.hash === "#products") {
    requestAnimationFrame(() => {
      document.querySelector("#products")?.scrollIntoView({ block: "start" });
    });
  }
}
