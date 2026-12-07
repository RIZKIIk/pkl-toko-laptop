// Catatan: file:///home/rizki/projects/Rust/tugas/PKL/12-toko-laptop-web/catatan/frontend/js/inventory-view.md
// Normalisasi data laptop dan markup katalog inventaris.
import { esc, html, icons, state } from "./shared.js";

export function normalizeLaptop(row) {
  return Array.isArray(row)
    ? {
        id: row[0],
        nama: row[1],
        merek: row[2],
        harga: row[3],
        stok: row[4],
        deskripsi: row[5] || "",
      }
    : row;
}

// Membentuk daftar produk dan menerapkan pencarian lokal.
export function inventoryMarkup(laptops) {
  const query = state.search.trim().toLocaleLowerCase("id-ID");
  const role = state.user?.role;
  const canBuy = role === "buyer" || role === "admin";
  const canEdit = role === "restocker" || role === "admin";
  const canDelete = role === "admin";
  const matching = laptops.filter(
    (item) =>
      !query ||
      `${item.nama} ${item.merek} ${item.harga} ${item.deskripsi || ""}`
        .toLocaleLowerCase("id-ID")
        .includes(query),
  );
  const visible = matching
    .filter((item) => {
      const stock = Number(item.stok || 0);
      if (state.stockFilter === "available") return stock > 0;
      if (state.stockFilter === "low") return stock > 0 && stock < 4;
      if (state.stockFilter === "out") return stock === 0;
      return true;
    })
    .sort((a, b) => {
      if (state.productSort === "name")
        return a.nama.localeCompare(b.nama, "id-ID");
      if (state.productSort === "price-asc")
        return (
          Number(String(a.harga).replace(/[^\d]/g, "")) -
          Number(String(b.harga).replace(/[^\d]/g, ""))
        );
      if (state.productSort === "price-desc")
        return (
          Number(String(b.harga).replace(/[^\d]/g, "")) -
          Number(String(a.harga).replace(/[^\d]/g, ""))
        );
      return 0;
    });
  if (!visible.length && !laptops.length) {
    const canCreate = state.user.role === "admin";
    return html`<div class="empty-state">
      <div class="empty-illustration">${icons.box}</div>
      <strong role="status" aria-live="polite">Belum ada produk laptop</strong>
      <p>Tambahkan laptop untuk mulai menjual di LaptopKu.</p>
      ${canCreate
        ? html`<button class="primary-button" data-action="create">
            ${icons.plus} Tambah laptop
          </button>`
        : ""}
    </div>`;
  }
  if (!visible.length)
    return html`<div class="empty-state">
      <div class="empty-illustration">${icons.search}</div>
      <strong role="status" aria-live="polite">Produk tidak ditemukan</strong>
      <p>Coba kata kunci lain atau tampilkan semua produk.</p>
      <button class="secondary-button" type="button" data-action="clear-filters">
        Hapus pencarian dan filter
      </button>
    </div>`;
  return html`<div class="table-scroll">
      <table class="inventory-table">
        <thead>
          <tr>
            <th>Produk</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>ID produk</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody id="inventory-body">
          ${visible
            .map((item) => {
              const stock = Number(item.stok || 0);
              const stockClass =
                stock === 0 ? "out" : stock < 4 ? "low" : "";
              const stockLabel = stock === 0 ? "Habis" : `${stock} unit`;
              const productName = esc(item.nama);
              return html`<tr>
                <td>
                  <div class="product-name">
                    <span class="product-thumb">${icons.laptop}</span>
                    <div>
                      <div class="product-title">${productName}</div>
                      <div class="product-subtitle">${esc(item.merek)}</div>
                      <div class="product-description-preview">${esc(item.deskripsi || "")}</div>
                    </div>
                  </div>
                </td>
                <td class="price-cell">${esc(item.harga)}</td>
                <td>
                  <span class="stock-pill ${stockClass}">${stockLabel}</span>
                </td>
                <td>#${esc(item.id)}</td>
                <td class="inventory-actions-cell">
                  <div class="inventory-actions" role="group" aria-label="Aksi ${productName}">
                    <button
                      class="row-action row-action-detail"
                      data-action="detail"
                      data-id="${esc(item.id)}"
                      aria-label="Lihat detail ${productName}"
                      title="Lihat detail"
                    >${icons.eye}<span class="row-action-label">Detail</span></button>
                    ${canEdit
                      ? html`<button
                          class="row-action row-action-edit"
                          data-action="edit"
                          data-id="${esc(item.id)}"
                          aria-label="Ubah data ${productName}"
                          title="Ubah data"
                        >${icons.pencil}<span class="row-action-label">Ubah</span></button>`
                      : ""}
                    ${canBuy
                      ? html`<button
                          class="row-action row-action-buy"
                          data-action="buy"
                          data-id="${esc(item.id)}"
                          aria-label="Beli ${productName}"
                          title="Beli laptop"
                          ${stock === 0 ? "disabled" : ""}
                        >${icons.cart}<span class="row-action-label">Beli</span></button>`
                      : ""}
                    ${canDelete
                      ? html`<button
                          class="row-action row-action-delete"
                          data-action="delete"
                          data-id="${esc(item.id)}"
                          aria-label="Hapus ${productName}"
                          title="Hapus laptop"
                        >${icons.trash}<span class="row-action-label">Hapus</span></button>`
                      : ""}
                  </div>
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    </div>
    <div class="table-footer">
      <span role="status" aria-live="polite">Menampilkan ${visible.length} dari ${laptops.length} produk</span
      ><span>Produk LaptopKu</span>
    </div>`;
}

