/**
 * Shared Application Chrome — Header, Footer, Mobile Drawer, BOQ Quote Basket,
 * Product Spec Modal, Command Palette (Cmd/Ctrl+K), Scroll Rail & Reveal Engine.
 */

import { SITE_CONFIG } from "../../config/site.config.js";
import { PRODUCTS, IS8329_TABLE } from "../../data/catalog.js";
import { store, showToast } from "./store.js";
import { showJargonHelp } from "../components/order-explainer.js";

const ROOT = document.body.dataset.root || ".";
const PAGE_ID = document.body.dataset.page || "home";
const resolve = (path) => `${ROOT}/${path}`.replace(/\/+/g, "/").replace(/^\.\//, "");

function buildWhatsAppBOQ() {
  const lines = [
    `Hello *${SITE_CONFIG.brand.name}* (${SITE_CONFIG.contact.city}),`,
    `I would like a GST quotation for the following pipeline BOQ:`,
    ``
  ];
  if (store.cart.length === 0) {
    lines.push(`- Inquiry for IS 8329 DI Pipes / IS 9523 Fittings`);
  } else {
    store.cart.forEach((item, i) => {
      lines.push(`${i + 1}. *${item.title}* (${item.standard})`);
      lines.push(`   Size: ${item.size} | Qty: ${item.qty} ${item.unit}${item.note ? ` | ${item.note}` : ""}`);
    });
  }
  lines.push(``, `Delivery City: [Share location]`, `Via shyambrotherdipipes.in`);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function openSpecModal(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  let bd = document.getElementById("spec-modal");
  if (!bd) {
    bd = document.createElement("div");
    bd.id = "spec-modal";
    bd.className = "modal-backdrop";
    bd.innerHTML = `<div class="modal"><div class="drawer-head"><div><span class="product-cat" id="sm-cat"></span><h3 id="sm-title"></h3></div><button class="close-btn" id="sm-close" aria-label="Close">×</button></div><div class="modal-body" id="sm-body"></div></div>`;
    document.body.appendChild(bd);
    bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.remove("open"); });
    document.getElementById("sm-close").addEventListener("click", () => bd.classList.remove("open"));
  }
  document.getElementById("sm-cat").textContent = `${p.category} · ${p.standard}`;
  document.getElementById("sm-title").textContent = p.title;
  document.getElementById("sm-body").innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:20px;align-items:start;margin-bottom:20px;">
      <img src="${resolve(p.image)}" alt="${p.title}" style="border-radius:12px;width:100%;height:195px;object-fit:cover;">
      <div>
        <p style="font-size:0.93rem;color:#334155;margin-bottom:14px;">${p.shortDesc}</p>
        <div class="table-wrap"><table class="data-table">
          <tr><td><strong>Standard</strong></td><td class="mono">${p.standard}</td></tr>
          <tr><td><strong>Size Range</strong></td><td class="mono">${p.dnRange}</td></tr>
          <tr><td><strong>Joint</strong></td><td>${p.joint}</td></tr>
          <tr><td><strong>Coating</strong></td><td>${p.coating}</td></tr>
          <tr><td><strong>Length</strong></td><td class="mono">${p.length}</td></tr>
        </table></div>
      </div>
    </div>
    <div class="grid-2" style="margin-bottom:18px;gap:14px;">
      <div class="light-card" style="padding:16px;"><h4 style="font-size:0.88rem;margin-bottom:8px;">Applications</h4><ul style="display:grid;gap:5px;font-size:0.84rem;">${p.applications.map((a) => `<li>✓ ${a}</li>`).join("")}</ul></div>
      <div class="light-card" style="padding:16px;background:#f0f9ff;border-color:#bae6fd;"><h4 style="font-size:0.88rem;margin-bottom:8px;">Highlights</h4><ul style="display:grid;gap:5px;font-size:0.84rem;">${p.highlights.map((h) => `<li>★ ${h}</li>`).join("")}</ul></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" class="btn btn-primary" id="sm-add-btn">+ Add to BOQ Basket</button>
      <a href="${resolve("pages/engineer.html")}" class="btn btn-outline">Open Engineer Lab</a>
      <a href="https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(`Hello Shyam Brothers, quote for ${p.title} (${p.standard}).`)}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Quote</a>
    </div>
  `;
  document.getElementById("sm-add-btn").onclick = () => {
    store.addItem({
      id: p.id, title: p.title, standard: p.standard, size: "DN 200",
      qty: p.category === "DI Fittings" ? 10 : 100,
      unit: p.category === "DI Fittings" ? "pcs" : "mtr", note: ""
    });
  };
  bd.classList.add("open");
}

function renderCartItems() {
  const list = document.getElementById("boq-cart-list");
  document.querySelectorAll(".cart-count").forEach((el) => (el.textContent = store.cart.length));
  if (!list) return;

  if (store.cart.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:42px 16px;color:#64748b;"><div style="font-size:2rem;margin-bottom:8px;">📋</div><strong>Your BOQ Basket is empty</strong><p style="font-size:0.86rem;margin-top:6px;">Add DI Pipes, Flanged Risers or IS 9523 Fittings from the catalog or Engineer Lab.</p></div>`;
  } else {
    list.innerHTML = store.cart.map((it) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <div><strong>${it.title}</strong><div class="mono" style="font-size:0.7rem;color:#0284c7;">${it.standard}</div></div>
          <button type="button" class="close-btn" style="width:28px;height:28px;font-size:1rem;" data-rm="${it.uid}">×</button>
        </div>
        <div class="cart-item-meta">
          <select data-uid="${it.uid}" data-field="size">
            ${IS8329_TABLE.map((r) => `<option value="DN ${r.dn}" ${it.size === `DN ${r.dn}` ? "selected" : ""}>DN ${r.dn}</option>`).join("")}
          </select>
          <input type="number" min="1" value="${it.qty}" data-uid="${it.uid}" data-field="qty" style="width:82px;" />
          <select data-uid="${it.uid}" data-field="unit">
            ${["mtr", "pcs", "MT", "nos"].map((u) => `<option value="${u}" ${it.unit === u ? "selected" : ""}>${u}</option>`).join("")}
          </select>
        </div>
        ${it.note ? `<div style="font-size:0.75rem;color:#64748b;margin-top:6px;">${it.note}</div>` : ""}
      </div>
    `).join("");

    list.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => store.removeItem(b.dataset.rm)));
    list.querySelectorAll("[data-field]").forEach((el) => el.addEventListener("change", () => store.updateItem(el.dataset.uid, el.dataset.field, el.value)));
  }

  const waBtn = document.getElementById("boq-wa-btn");
  if (waBtn) waBtn.href = buildWhatsAppBOQ();
}

function initCommandPalette() {
  const actions = [
    ...SITE_CONFIG.nav.map((n) => ({ label: n.label.en, tag: "PAGE", go: () => (location.href = resolve(n.href)) })),
    ...PRODUCTS.map((p) => ({ label: `${p.title} (${p.standard})`, tag: "SPEC", go: () => openSpecModal(p.id) })),
    { label: "DI vs HDPE 100-Year Cost Comparator", tag: "TOOL", go: () => (location.href = resolve("pages/engineer.html#comparator")) },
    { label: "IS 8329 Weight & Truckload Visualizer", tag: "TOOL", go: () => (location.href = resolve("pages/engineer.html")) },
    { label: "Send Direct WhatsApp Inquiry", tag: "CHAT", go: () => window.open(buildWhatsAppBOQ(), "_blank", "noopener") }
  ];

  const bd = document.createElement("div");
  bd.id = "cmd-backdrop";
  bd.className = "cmd-backdrop";
  bd.innerHTML = `<div class="cmd-box"><input id="cmd-input" class="cmd-input" placeholder="Search DI pipes, IS 8329, MJ collars, calculator..." aria-label="Quick Search" /><div class="cmd-list" id="cmd-list"></div></div>`;
  document.body.appendChild(bd);

  const inp = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");

  const render = (q = "") => {
    const term = q.trim().toLowerCase();
    const hits = actions.filter((a) => !term || a.label.toLowerCase().includes(term) || a.tag.toLowerCase().includes(term));
    list.innerHTML = hits.length
      ? hits.map((a, i) => `<button type="button" class="cmd-item" data-idx="${i}"><span>${a.label}</span><small>${a.tag}</small></button>`).join("")
      : `<div style="padding:18px;color:#94a3b8;text-align:center;">No matches for "${q}"</div>`;
    list.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.onclick = () => { bd.classList.remove("open"); hits[Number(btn.dataset.idx)].go(); };
    });
  };

  const open = () => { bd.classList.add("open"); inp.value = ""; render(""); setTimeout(() => inp.focus(), 40); };
  const close = () => bd.classList.remove("open");

  document.querySelectorAll("[data-open-cmd]").forEach((b) => b.addEventListener("click", open));
  bd.addEventListener("click", (e) => { if (e.target === bd) close(); });
  inp.addEventListener("input", () => render(inp.value));
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); bd.classList.contains("open") ? close() : open(); }
    if (e.key === "Escape") close();
  });
}

export function initLayout() {
  /* Scroll Rail */
  const rail = document.createElement("div");
  rail.className = "scroll-rail";
  document.body.prepend(rail);

  /* Header */
  const isHome = PAGE_ID === "home";
  const headerSlot = document.getElementById("site-header-slot");
  if (headerSlot) {
    headerSlot.innerHTML = `
      <header class="site-header ${isHome ? "" : "inner-page"}" id="main-header">
        <div class="container nav-wrap">
          <a href="${resolve("index.html")}" class="brand" aria-label="${SITE_CONFIG.brand.name}">
            <img src="${resolve(SITE_CONFIG.brand.logoLight)}" alt="${SITE_CONFIG.brand.name} Kanpur" />
          </a>
          <nav class="nav-links" aria-label="Primary">
            ${SITE_CONFIG.nav.map((n) => `<a href="${resolve(n.href)}" class="${n.id === PAGE_ID ? "active" : ""}" data-nav-id="${n.id}">${n.label[store.lang] || n.label.en}</a>`).join("")}
          </nav>
          <div class="nav-actions">
            <button type="button" class="cmd-trigger" data-open-cmd aria-label="Quick search">🔍 <span class="lbl">Search</span> <kbd>⌘K</kbd></button>
            <div class="lang-toggle">
              <button type="button" data-lang="en" class="${store.lang === "en" ? "active" : ""}">EN</button>
              <button type="button" data-lang="hi" class="${store.lang === "hi" ? "active" : ""}">हिंदी</button>
            </div>
            <button type="button" class="cart-btn" data-open-cart aria-label="Open Quote List">
              <span class="cart-label">Quote List</span>
              <span class="cart-count">${store.cart.length}</span>
            </button>
            <button type="button" class="menu-toggle" id="mob-toggle" aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mob-drawer">
        ${SITE_CONFIG.nav.map((n) => `<a href="${resolve(n.href)}">${n.label[store.lang] || n.label.en}</a>`).join("")}
        <div style="display:grid;gap:10px;margin-top:16px;">
          <a href="tel:${SITE_CONFIG.contact.phoneHref}" class="btn btn-amber">Call ${SITE_CONFIG.contact.phonePrimary}</a>
          <button type="button" class="btn btn-glass" data-open-cart>Open Quote List (BOQ)</button>
          <button type="button" class="ios-install-btn" data-open-ios style="justify-content:center;">📱 Add to iPhone Home Screen</button>
        </div>
      </div>
    `;
  }

  /* Footer */
  const footerSlot = document.getElementById("site-footer-slot");
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <img src="${resolve(SITE_CONFIG.brand.logoLight)}" alt="${SITE_CONFIG.brand.name}" style="height:42px;margin-bottom:14px;" />
              <p style="font-size:0.88rem;color:#94a3b8;max-width:300px;margin-bottom:12px;">${SITE_CONFIG.brand.tagline}. Wholesaler &amp; bulk distributor in Kanpur since ${SITE_CONFIG.brand.established}.</p>
              <div class="mono" style="font-size:0.76rem;color:#38bdf8;">GSTIN: ${SITE_CONFIG.brand.gstin}</div>
            </div>
            <div>
              <h4>Catalog</h4>
              <ul>
                <li><a href="${resolve("pages/products.html")}">DI Spun Pipe — K9</a></li>
                <li><a href="${resolve("pages/products.html")}">DI Spun Pipe — K7</a></li>
                <li><a href="${resolve("pages/products.html")}">Double Flanged Pipes</a></li>
                <li><a href="${resolve("pages/products.html")}">IS 9523 Fittings</a></li>
              </ul>
            </div>
            <div>
              <h4>Engineer Lab</h4>
              <ul>
                <li><a href="${resolve("pages/engineer.html")}">Weight &amp; Truck Visualizer</a></li>
                <li><a href="${resolve("pages/engineer.html#flow")}">Hazen-Williams Flow</a></li>
                <li><a href="${resolve("pages/engineer.html#comparator")}">DI vs HDPE Comparator</a></li>
                <li><a href="${resolve("pages/about.html")}">Company &amp; Quality</a></li>
              </ul>
            </div>
            <div>
              <h4>Kanpur Desk</h4>
              <ul>
                <li>${SITE_CONFIG.contact.addressLine}</li>
                <li><a href="tel:${SITE_CONFIG.contact.phoneHref}">📞 ${SITE_CONFIG.contact.phonePrimary}</a></li>
                <li><a href="mailto:${SITE_CONFIG.contact.email}">✉ ${SITE_CONFIG.contact.email}</a></li>
                <li style="color:#94a3b8;">${SITE_CONFIG.contact.hours}</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 ${SITE_CONFIG.brand.name} · Proprietor: ${SITE_CONFIG.brand.owner}</span>
            <button type="button" class="ios-install-btn" data-open-ios>📱 Save as iPhone App</button>
          </div>
        </div>
      </footer>
    `;
  }

  /* BOQ Drawer + Floating Contact */
  const overlays = document.createElement("div");
  overlays.innerHTML = `
    <div class="drawer-backdrop" id="boq-backdrop"></div>
    <aside class="drawer" id="boq-drawer" aria-label="Quote List">
      <div class="drawer-head">
        <div>
          <h3 style="font-size:1.12rem;">Quote List <button type="button" class="help-pill" data-jargon="BOQ">? BOQ</button></h3>
          <p style="font-size:0.78rem;color:#64748b;">Your saved pipe list — send together for GST rate</p>
        </div>
        <button type="button" class="close-btn" id="boq-close">×</button>
      </div>
      <div class="drawer-body" id="boq-cart-list"></div>
      <div class="drawer-foot">
        <a href="#" id="boq-wa-btn" target="_blank" rel="noopener" class="btn btn-whatsapp">Get Price on WhatsApp (RFQ) →</a>
        <a href="${resolve("pages/contact.html#rfq-form")}" class="btn btn-dark btn-sm">Open Full Price Form <span style="opacity:.75;font-weight:500;">(RFQ)</span></a>
        <button type="button" id="boq-clear" class="btn btn-outline btn-sm">Clear List</button>
      </div>
    </aside>
    <nav class="ios-dock no-print" aria-label="Mobile App Navigation">
      <a href="${resolve("index.html")}" class="dock-item ${PAGE_ID === "home" ? "active" : ""}"><span class="dock-ic">🏠</span><span>Home</span></a>
      <a href="${resolve("pages/products.html")}" class="dock-item ${PAGE_ID === "products" ? "active" : ""}"><span class="dock-ic">📦</span><span>Catalog</span></a>
      <a href="${resolve("pages/engineer.html")}" class="dock-item ${PAGE_ID === "engineer" ? "active" : ""}"><span class="dock-ic">⚖️</span><span>Calc</span></a>
      <button type="button" class="dock-item dock-quote" data-open-cart><span class="dock-ic">📋</span><span>Quote</span><span class="dock-badge cart-count">${store.cart.length}</span></button>
      <a href="tel:${SITE_CONFIG.contact.phoneHref}" class="dock-item"><span class="dock-ic">📞</span><span>Call</span></a>
    </nav>
    <div class="fab-group no-print">
      <a href="tel:${SITE_CONFIG.contact.phoneHref}" class="fab fab-call" title="Call Now">📞</a>
      <a href="https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent("Hello Shyam Brothers, I need DI Pipes / Fittings rates.")}" target="_blank" rel="noopener" class="fab fab-wa" title="WhatsApp Quote">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.12.11-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.26-.29.57-.36.76-.36h.55c.17 0 .41-.07.64.49.24.57.81 1.97.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.41.29.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.09 1.67.79 1.96.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z"/></svg>
      </a>
    </div>
  `;
  document.body.appendChild(overlays);

  /* Event bindings */
  const drawer = document.getElementById("boq-drawer");
  const backdrop = document.getElementById("boq-backdrop");
  const openCart = () => { drawer.classList.add("open"); backdrop.classList.add("open"); renderCartItems(); };
  const closeCart = () => { drawer.classList.remove("open"); backdrop.classList.remove("open"); };

  document.querySelectorAll("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  document.getElementById("boq-close").addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);
  document.getElementById("boq-clear").addEventListener("click", () => store.clearCart());
  document.getElementById("boq-wa-btn").addEventListener("click", function () { this.href = buildWhatsAppBOQ(); });

  const mobBtn = document.getElementById("mob-toggle");
  const mobDrawer = document.getElementById("mob-drawer");
  if (mobBtn && mobDrawer) mobBtn.addEventListener("click", () => mobDrawer.classList.toggle("open"));

  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => store.setLang(btn.dataset.lang));
  });

  store.subscribe((s) => {
    renderCartItems();
    document.querySelectorAll(".lang-toggle button").forEach((b) => b.classList.toggle("active", b.dataset.lang === s.lang));
    document.querySelectorAll("[data-nav-id]").forEach((a) => {
      const cfg = SITE_CONFIG.nav.find((n) => n.id === a.dataset.navId);
      if (cfg) a.textContent = cfg.label[s.lang] || cfg.label.en;
    });
  });
  renderCartItems();

  /* Header Solid + Scroll Rail */
  const header = document.getElementById("main-header");
  const onScroll = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    rail.style.width = `${pct}%`;
    if (header && isHome) header.classList.toggle("solid", window.scrollY > 60);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Reveal Observer */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* FAQ Accordions */
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const ans = item.querySelector(".faq-a");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((o) => { o.classList.remove("open"); o.querySelector(".faq-a").style.maxHeight = null; });
      if (!wasOpen) { item.classList.add("open"); ans.style.maxHeight = ans.scrollHeight + "px"; }
    });
  });

  /* RFQ Forms */
  document.querySelectorAll("[data-rfq-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const cartText = store.cart.length
        ? "\n\nAttached BOQ:\n" + store.cart.map((c, i) => `${i + 1}. ${c.title} | ${c.size} × ${c.qty} ${c.unit}`).join("\n")
        : "";
      const msg = `Hello Shyam Brothers (Kanpur),\nRFQ from Website:\n• Name: ${fd.get("name") || ""}\n• Phone: ${fd.get("phone") || ""}\n• City: ${fd.get("city") || ""}\n• Item: ${fd.get("product") || ""}\n• Details: ${fd.get("message") || ""}${cartText}`;
      const url = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      const status = form.querySelector(".rfq-status");
      if (status) status.innerHTML = `<div style="margin-top:12px;padding:12px;border-radius:10px;background:#dcfce7;color:#14532d;font-size:0.86rem;font-weight:600;">✓ Structured RFQ ready! <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">Open WhatsApp →</a></div>`;
      showToast("RFQ ready — opening WhatsApp!");
      window.open(url, "_blank", "noopener");
    });
  });

  initCommandPalette();
  window.sbOpenSpec = openSpecModal;
  window.sbJargonHelp = showJargonHelp;

  /* Global ? BOQ / ? RFQ Explainer buttons */
  document.addEventListener("click", (e) => {
    const jp = e.target.closest("[data-jargon]");
    if (jp) { e.preventDefault(); showJargonHelp(jp.dataset.jargon); }
    const iosBtn = e.target.closest("[data-open-ios]");
    if (iosBtn) {
      e.preventDefault();
      let bd = document.getElementById("ios-modal");
      if (!bd) {
        bd = document.createElement("div");
        bd.id = "ios-modal";
        bd.className = "modal-backdrop";
        bd.innerHTML = `<div class="modal" style="width:min(440px,100%);">
          <div class="drawer-head"><div><span class="product-cat">iPhone App Mode (PWA)</span><h3>Add Shyam DI to Home Screen</h3></div><button class="close-btn" onclick="document.getElementById('ios-modal').classList.remove('open')">×</button></div>
          <div class="modal-body" style="display:grid;gap:12px;">
            <p style="font-size:0.9rem;color:#475569;">Turn this website into a full-screen iPhone app icon — zero Safari bars, smooth bottom dock, perfect for client meetings!</p>
            <div class="jargon-step"><div class="jargon-icon">1️⃣</div><div><strong>Open in Safari on iPhone</strong><p>Visit the live Vercel link in Safari.</p></div></div>
            <div class="jargon-step"><div class="jargon-icon">⬆️</div><div><strong>Tap the Share button</strong><p>Square icon with arrow pointing up at bottom.</p></div></div>
            <div class="jargon-step"><div class="jargon-icon">➕</div><div><strong>Tap “Add to Home Screen”</strong><p>Then tap “Add” — Shyam DI icon appears on your iPhone!</p></div></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="document.getElementById('ios-modal').classList.remove('open')">Done</button>
          </div>
        </div>`;
        document.body.appendChild(bd);
        bd.addEventListener("click", (ev) => { if (ev.target === bd) bd.classList.remove("open"); });
      }
      bd.classList.add("open");
    }
  });
}
