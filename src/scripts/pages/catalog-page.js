/**
 * Dynamic Product Grid & Filter Controller (shared by Home preview & Products page)
 */

import { PRODUCTS } from "../../data/catalog.js";
import { store } from "../core/store.js";
import { openSpecModal } from "../core/layout.js";

const ROOT = () => document.body.dataset.root || ".";
const resolve = (p) => `${ROOT()}/${p}`.replace(/\/+/g, "/").replace(/^\.\//, "");

export function renderProducts(containerId, list) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = `<div class="light-card" style="grid-column:1/-1;text-align:center;padding:42px;"><strong>No matching products found.</strong><p style="font-size:0.88rem;color:#64748b;margin-top:6px;">Clear your search or choose All.</p></div>`;
    return;
  }
  grid.innerHTML = list.map((p) => `
    <article class="product-card">
      <div class="product-media">
        <img src="${resolve(p.image)}" alt="${p.title}" loading="lazy" />
        <span class="badge-std">${p.standard}</span>
        <span class="badge-stock">${p.stock}</span>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.shortDesc}</p>
        <div class="spec-pills">
          <span class="spec-pill">${p.dnRange}</span>
          <span class="spec-pill">${p.length}</span>
        </div>
        <div class="product-footer">
          <button type="button" class="btn btn-outline btn-sm" data-spec="${p.id}">Specs</button>
          <button type="button" class="btn btn-primary btn-sm" data-add="${p.id}">+ Add to List</button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-spec]").forEach((b) => b.addEventListener("click", () => openSpecModal(b.dataset.spec)));
  grid.querySelectorAll("[data-add]").forEach((b) => {
    const p = PRODUCTS.find((x) => x.id === b.dataset.add);
    b.addEventListener("click", () => {
      store.addItem({
        id: p.id, title: p.title, standard: p.standard, size: "DN 200",
        qty: p.category === "DI Fittings" ? 10 : 100,
        unit: p.category === "DI Fittings" ? "pcs" : "mtr", note: ""
      });
    });
  });
}

export function initCatalogPage() {
  let cat = "All";
  let q = "";
  const apply = () => {
    const filtered = PRODUCTS.filter((p) => {
      const catOk = cat === "All" || p.category === cat;
      const t = q.trim().toLowerCase();
      const qOk = !t || p.title.toLowerCase().includes(t) || p.standard.toLowerCase().includes(t) || p.shortDesc.toLowerCase().includes(t);
      return catOk && qOk;
    });
    renderProducts("catalog-grid", filtered);
  };
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      cat = btn.dataset.filter;
      apply();
    });
  });
  const search = document.getElementById("catalog-search");
  if (search) search.addEventListener("input", () => { q = search.value; apply(); });
  apply();
}
