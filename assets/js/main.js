/* ============================================================================
   SHYAM BROTHERS — CORE INTERACTIONS
   Quote Basket (Submittal Cart), WhatsApp BOQ Builder, EN/HI Toggle, Modals,
   FAQ Accordion, Product Filtering, Scroll Reveal & Quick Hero Calculator.
   ============================================================================ */

(function () {
  const DATA = window.SB_DATA;
  const CART_KEY = "sb_quote_basket_v1";
  const LANG_KEY = "sb_lang_v1";

  /* ------------------------------------------------------------------
     Bilingual Dictionary (EN | हिंदी) for key navigation & hero copy
     ------------------------------------------------------------------ */
  const I18N = {
    en: {
      nav_home: "Home",
      nav_products: "Products",
      nav_calc: "Pipe Calculator",
      nav_about: "About Us",
      nav_contact: "Contact",
      nav_quote: "Quote Basket",
      hero_eyebrow: "BIS IS 8329 & IS 9523 · Est. 2017 · Kanpur",
      hero_title: 'Built for <span class="accent">100-Year Water</span> Infrastructure.',
      hero_lead: "Trusted Kanpur wholesaler & bulk distributor of Ductile Iron (DI) Spun Pipes, Double Flanged Pipes, DI Fittings & Cast Iron piping for Jal Jeevan Mission, AMRUT 2.0, municipal utilities, and EPC contractors.",
      hero_cta_1: "Get Bulk Quotation →",
      hero_cta_2: "Open Pipe Calculator",
      m1_val: "DN 80–1000+",
      m1_lbl: "DI Pipe Diameters",
      m2_val: "K7 / K9",
      m2_lbl: "IS 8329 Classes",
      m3_val: "2 Hours",
      m3_lbl: "Avg Quote Turnaround",
      m4_val: "GST Verified",
      m4_lbl: "09AFCPT1332F1ZN"
    },
    hi: {
      nav_home: "होम",
      nav_products: "प्रोडक्ट्स",
      nav_calc: "पाइप कैलकुलेटर",
      nav_about: "हमारे बारे में",
      nav_contact: "संपर्क करें",
      nav_quote: "कोटेशन लिस्ट",
      hero_eyebrow: "BIS IS 8329 व IS 9523 · 2017 से · कानपुर",
      hero_title: '<span class="accent">100 साल चलने वाली</span> जल इन्फ्रास्ट्रक्चर पाइपलाइन।',
      hero_lead: "कानपुर के भरोसेमंद थोक विक्रेता और सप्लायर — डक्टाइल आयरन (DI) स्पन पाइप, डबल फ्लैंज्ड पाइप, DI फिटिंग्स और CI पाइप। जल जीवन मिशन, AMRUT 2.0, नगर निगम और EPC कॉन्ट्रैक्टर्स के लिए रेडी स्टॉक।",
      hero_cta_1: "थोक कोटेशन पाएं →",
      hero_cta_2: "पाइप कैलकुलेटर खोलें",
      m1_val: "DN 80–1000+",
      m1_lbl: "DI पाइप साइज रेंज",
      m2_val: "K7 / K9",
      m2_lbl: "IS 8329 क्लास",
      m3_val: "2 घंटे",
      m3_lbl: "कोटेशन रिस्पॉन्स",
      m4_val: "GST सत्यापित",
      m4_lbl: "09AFCPT1332F1ZN"
    }
  };

  /* ------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById("sb-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "sb-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }
  window.sbToast = showToast;

  /* ------------------------------------------------------------------
     Quote Basket (Submittal Cart) — Inspired by McWane Submittal Builder
     ------------------------------------------------------------------ */
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartUI();
  }

  function addToCart(productId, customNote) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((i) => i.id === productId && (i.size || "DN 150") === "DN 150");
    if (existing && !customNote) {
      existing.qty = Number(existing.qty || 1) + 100;
    } else {
      cart.push({
        uid: Date.now() + Math.random().toString(36).slice(2, 6),
        id: product.id,
        title: product.title,
        standard: product.standard,
        size: "DN 150",
        qty: product.category === "DI Fittings" ? 10 : 100,
        unit: product.category === "DI Fittings" ? "pcs" : "mtr",
        note: customNote || ""
      });
    }
    saveCart(cart);
    showToast(`Added "${product.title}" to Quote Basket`);
  }

  function addCustomCalcItem(item) {
    const cart = getCart();
    cart.push({
      uid: Date.now() + Math.random().toString(36).slice(2, 6),
      ...item
    });
    saveCart(cart);
    showToast(`Added ${item.title} (${item.size}) to Quote Basket`);
  }

  window.sbAddToCart = addToCart;
  window.sbAddCustomItem = addCustomCalcItem;

  function removeFromCart(uid) {
    const cart = getCart().filter((i) => i.uid !== uid);
    saveCart(cart);
  }

  function updateCartItem(uid, field, value) {
    const cart = getCart();
    const item = cart.find((i) => i.uid === uid);
    if (!item) return;
    item[field] = value;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function buildWhatsAppBOQ() {
    const cart = getCart();
    const lines = [
      `Hello *Shyam Brothers* (Kanpur),`,
      `I would like a quotation for the following DI Pipe / Fitting items:`,
      ``
    ];
    if (cart.length === 0) {
      lines.push(`- Inquiry regarding DI Pipes (IS 8329) / DI Fittings (IS 9523)`);
    } else {
      cart.forEach((item, idx) => {
        lines.push(`${idx + 1}. *${item.title}* (${item.standard})`);
        lines.push(`   Size: ${item.size} | Qty: ${item.qty} ${item.unit}${item.note ? ` | Note: ${item.note}` : ""}`);
      });
    }
    lines.push(``);
    lines.push(`Delivery Location: [Please share city/site]`);
    lines.push(`Sent via shyambrotherdipipes.in`);
    return `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function updateCartUI() {
    const cart = getCart();
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = cart.length;
    });
    const list = document.getElementById("cart-items");
    if (!list) return;

    if (cart.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <p style="font-size:1.8rem;margin-bottom:8px;">📋</p>
          <strong>Your Quote Basket is empty</strong>
          <p style="font-size:0.88rem;margin-top:6px;">Add DI Pipes, Flanged Pipes, or IS 9523 Fittings from our catalog or calculator to build one instant BOQ.</p>
        </div>
      `;
    } else {
      list.innerHTML = cart
        .map(
          (item) => `
        <div class="cart-item">
          <div class="cart-item-top">
            <div>
              <strong>${item.title}</strong>
              <div class="mono" style="font-size:0.72rem;color:#0284c7;">${item.standard}</div>
            </div>
            <button type="button" class="close-btn" style="width:28px;height:28px;font-size:1rem;" data-remove="${item.uid}" aria-label="Remove item">×</button>
          </div>
          <div class="cart-item-meta">
            <select data-uid="${item.uid}" data-field="size" aria-label="Pipe diameter">
              ${["DN 80","DN 100","DN 150","DN 200","DN 250","DN 300","DN 350","DN 400","DN 500","DN 600","DN 700","DN 800","DN 900","DN 1000"]
                .map((s) => `<option value="${s}" ${item.size === s ? "selected" : ""}>${s}</option>`)
                .join("")}
            </select>
            <input type="number" min="1" value="${item.qty}" data-uid="${item.uid}" data-field="qty" style="width:82px;" aria-label="Quantity" />
            <select data-uid="${item.uid}" data-field="unit" aria-label="Unit">
              ${["mtr", "pcs", "MT", "nos"]
                .map((u) => `<option value="${u}" ${item.unit === u ? "selected" : ""}>${u}</option>`)
                .join("")}
            </select>
          </div>
          ${item.note ? `<div style="font-size:0.76rem;color:#64748b;margin-top:6px;">${item.note}</div>` : ""}
        </div>
      `
        )
        .join("");

      list.querySelectorAll("[data-remove]").forEach((btn) => {
        btn.addEventListener("click", () => removeFromCart(btn.dataset.remove));
      });
      list.querySelectorAll("[data-field]").forEach((el) => {
        el.addEventListener("change", () => updateCartItem(el.dataset.uid, el.dataset.field, el.value));
      });
    }

    const waBtn = document.getElementById("drawer-wa-btn");
    if (waBtn) waBtn.href = buildWhatsAppBOQ();
  }

  function injectDrawerAndFab() {
    if (!document.getElementById("cart-drawer")) {
      const wrap = document.createElement("div");
      wrap.innerHTML = `
        <div class="drawer-backdrop" id="drawer-backdrop"></div>
        <aside class="drawer" id="cart-drawer" aria-label="Quote Basket">
          <div class="drawer-head">
            <div>
              <h3>BOQ / Quote Basket</h3>
              <p style="font-size:0.78rem;color:#64748b;">Build your submittal list &amp; send on WhatsApp</p>
            </div>
            <button type="button" class="close-btn" id="drawer-close" aria-label="Close Quote Basket">×</button>
          </div>
          <div class="drawer-body" id="cart-items"></div>
          <div class="drawer-foot">
            <a href="#" id="drawer-wa-btn" target="_blank" rel="noopener" class="btn btn-whatsapp">
              <span>Send BOQ on WhatsApp</span>
            </a>
            <a href="contact.html#rfq-section" class="btn btn-dark btn-sm">Submit Formal RFQ / GST Quote</a>
            <button type="button" id="drawer-clear-btn" class="btn btn-outline btn-sm">Clear Basket</button>
          </div>
        </aside>

        <div class="fab-group no-print" aria-label="Quick Contact">
          <a href="tel:${DATA.business.phoneHref}" class="fab fab-call" title="Call Shyam Brothers" aria-label="Call Shyam Brothers">📞</a>
          <a href="https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent("Hello Shyam Brothers, I need a quotation for DI Pipes / Fittings.")}" target="_blank" rel="noopener" class="fab fab-wa" title="WhatsApp Quote" aria-label="Chat on WhatsApp">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.12.11-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.26-.29.57-.36.76-.36h.55c.17 0 .41-.07.64.49.24.57.81 1.97.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.41.29.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.09 1.67.79 1.96.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z"/>
            </svg>
          </a>
        </div>
      `;
      document.body.appendChild(wrap);
    }

    const openDrawer = () => {
      document.getElementById("cart-drawer").classList.add("open");
      document.getElementById("drawer-backdrop").classList.add("open");
      updateCartUI();
    };
    const closeDrawer = () => {
      document.getElementById("cart-drawer").classList.remove("open");
      document.getElementById("drawer-backdrop").classList.remove("open");
    };

    document.querySelectorAll("[data-open-cart]").forEach((btn) => btn.addEventListener("click", openDrawer));
    document.getElementById("drawer-close").addEventListener("click", closeDrawer);
    document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
    document.getElementById("drawer-clear-btn").addEventListener("click", () => {
      saveCart([]);
      showToast("Quote Basket cleared");
    });
    document.getElementById("drawer-wa-btn").addEventListener("click", function () {
      this.href = buildWhatsAppBOQ();
    });
  }

  /* ------------------------------------------------------------------
     Product Spec Modal
     ------------------------------------------------------------------ */
  function openSpecModal(productId) {
    const p = DATA.products.find((x) => x.id === productId);
    if (!p) return;

    let backdrop = document.getElementById("spec-modal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "spec-modal";
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML = `<div class="modal"><div class="drawer-head"><div><span class="product-cat" id="sm-cat"></span><h3 id="sm-title"></h3></div><button type="button" class="close-btn" id="sm-close" aria-label="Close modal">×</button></div><div class="modal-body" id="sm-body"></div></div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
      document.getElementById("sm-close").addEventListener("click", () => backdrop.classList.remove("open"));
    }

    document.getElementById("sm-cat").textContent = `${p.category} · ${p.standard}`;
    document.getElementById("sm-title").textContent = p.title;
    document.getElementById("sm-body").innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:20px;align-items:start;margin-bottom:20px;">
        <img src="${p.image}" alt="${p.title}" style="border-radius:12px;width:100%;height:190px;object-fit:cover;">
        <div>
          <p style="font-size:0.94rem;color:#334155;margin-bottom:14px;">${p.shortDesc}</p>
          <div class="table-wrap">
            <table class="data-table">
              <tr><td><strong>IS Standard</strong></td><td class="mono">${p.standard}</td></tr>
              <tr><td><strong>Size Range</strong></td><td class="mono">${p.dnRange}</td></tr>
              <tr><td><strong>Joint Type</strong></td><td>${p.joint}</td></tr>
              <tr><td><strong>Coating / Lining</strong></td><td>${p.coating}</td></tr>
              <tr><td><strong>Length</strong></td><td class="mono">${p.length}</td></tr>
            </table>
          </div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;">
        <div style="background:#f4f7fa;border:1px solid #dce4ee;border-radius:12px;padding:16px;">
          <h4 style="font-size:0.9rem;margin-bottom:10px;">Key Applications</h4>
          <ul style="display:grid;gap:6px;font-size:0.86rem;">
            ${p.applications.map((a) => `<li>✓ ${a}</li>`).join("")}
          </ul>
        </div>
        <div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:12px;padding:16px;">
          <h4 style="font-size:0.9rem;margin-bottom:10px;">Engineering Highlights</h4>
          <ul style="display:grid;gap:6px;font-size:0.86rem;">
            ${p.highlights.map((h) => `<li>★ ${h}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" onclick="window.sbAddToCart('${p.id}')">+ Add to Quote Basket</button>
        <a href="calculator.html" class="btn btn-outline">Open Weight Calculator</a>
        <a href="https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(`Hello Shyam Brothers, please share price & stock for ${p.title} (${p.standard}).`)}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Inquiry</a>
      </div>
    `;
    backdrop.classList.add("open");
  }
  window.sbOpenSpec = openSpecModal;

  /* ------------------------------------------------------------------
     Product Card Renderer (Homepage + Products Page)
     ------------------------------------------------------------------ */
  function renderProductCards(containerId, list) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (list.length === 0) {
      el.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><strong>No matching products found.</strong><p>Try clearing your search or selecting "All".</p></div>`;
      return;
    }
    el.innerHTML = list
      .map(
        (p) => `
      <article class="product-card reveal visible">
        <div class="product-media">
          <img src="${p.image}" alt="${p.title} — Shyam Brothers Kanpur" loading="lazy">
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
            <button type="button" class="btn btn-outline btn-sm" onclick="window.sbOpenSpec('${p.id}')">Specs</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="window.sbAddToCart('${p.id}')">+ Quote</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function initCatalog() {
    const homeGrid = document.getElementById("home-products-grid");
    if (homeGrid) {
      renderProductCards("home-products-grid", DATA.products.slice(0, 6));
    }

    const fullGrid = document.getElementById("catalog-grid");
    if (!fullGrid) return;

    let activeCat = "All";
    let searchTerm = "";

    const applyFilter = () => {
      const filtered = DATA.products.filter((p) => {
        const catMatch = activeCat === "All" || p.category === activeCat;
        const q = searchTerm.trim().toLowerCase();
        const searchMatch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.standard.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.dnRange.toLowerCase().includes(q);
        return catMatch && searchMatch;
      });
      renderProductCards("catalog-grid", filtered);
    };

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.filter;
        applyFilter();
      });
    });

    const searchInput = document.getElementById("catalog-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value;
        applyFilter();
      });
    }

    applyFilter();
  }

  /* ------------------------------------------------------------------
     Quick Hero Pipe Weight Calculator Widget
     ------------------------------------------------------------------ */
  function initHeroQuickCalc() {
    const dnSel = document.getElementById("qc-dn");
    const clsSel = document.getElementById("qc-class");
    const lenInp = document.getElementById("qc-length");
    if (!dnSel || !clsSel || !lenInp) return;

    dnSel.innerHTML = DATA.is8329
      .map((r) => `<option value="${r.dn}" ${r.dn === 200 ? "selected" : ""}>DN ${r.dn} (OD ${r.de}mm)</option>`)
      .join("");

    const compute = () => {
      const dn = Number(dnSel.value);
      const cls = clsSel.value;
      const len = Math.max(1, Number(lenInp.value) || 0);
      const row = DATA.is8329.find((r) => r.dn === dn);
      if (!row) return;
      const kgm = cls === "K7" ? row.k7KgM : row.k9KgM;
      const totalKg = kgm * len;
      const totalMT = totalKg / 1000;
      const pipes = Math.ceil(len / row.stdLen);
      const trucks16T = Math.max(1, Math.ceil(totalMT / 15.5));

      document.getElementById("qc-out-weight").textContent = `${totalMT.toFixed(2)} MT`;
      document.getElementById("qc-out-pipes").textContent = `${pipes} nos`;
      document.getElementById("qc-out-trucks").textContent = `${trucks16T} truck${trucks16T > 1 ? "s" : ""}`;
    };

    [dnSel, clsSel, lenInp].forEach((el) => el.addEventListener("input", compute));
    compute();

    const addBtn = document.getElementById("qc-add-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const dn = Number(dnSel.value);
        const cls = clsSel.value;
        const len = Math.max(1, Number(lenInp.value) || 0);
        const row = DATA.is8329.find((r) => r.dn === dn);
        const totalMT = ((cls === "K7" ? row.k7KgM : row.k9KgM) * len) / 1000;
        addCustomCalcItem({
          id: `di-${cls.toLowerCase()}-spun`,
          title: `DI Spun Pipe — Class ${cls}`,
          standard: "IS 8329",
          size: `DN ${dn}`,
          qty: len,
          unit: "mtr",
          note: `Est. ${totalMT.toFixed(2)} MT · ~${Math.ceil(len / row.stdLen)} pipes (${row.stdLen}m std)`
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------ */
  function initFAQ() {
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const answer = item.querySelector(".faq-a");
        const isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach((openItem) => {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-a").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     RFQ Form Handler (Builds pre-filled WhatsApp + Confirmation Toast)
     ------------------------------------------------------------------ */
  function initRFQForms() {
    document.querySelectorAll("[data-rfq-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = fd.get("name") || "";
        const company = fd.get("company") || "";
        const phone = fd.get("phone") || "";
        const city = fd.get("city") || "";
        const product = fd.get("product") || "DI Pipes / Fittings";
        const message = fd.get("message") || "";

        const cart = getCart();
        const cartSummary =
          cart.length > 0
            ? "\n\nQuote Basket Items:\n" + cart.map((c, i) => `${i + 1}. ${c.title} - ${c.size} x ${c.qty} ${c.unit}`).join("\n")
            : "";

        const waMsg = `Hello Shyam Brothers (Kanpur),\nNew RFQ from Website:\n• Name: ${name}\n• Company: ${company}\n• Phone: ${phone}\n• Delivery City: ${city}\n• Requirement: ${product}\n• Details: ${message}${cartSummary}`;
        const url = `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;

        const status = form.querySelector(".rfq-status");
        if (status) {
          status.innerHTML = `<div style="margin-top:14px;padding:14px;border-radius:10px;background:#dcfce7;color:#14532d;font-size:0.9rem;font-weight:600;">✓ RFQ ready! Opening WhatsApp with your structured inquiry. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;color:#166534;">Click here if it didn't open.</a></div>`;
        }
        showToast("RFQ prepared — ready to send via WhatsApp!");
        window.open(url, "_blank", "noopener");
      });
    });
  }

  /* ------------------------------------------------------------------
     Language Toggle (EN | हिंदी)
     ------------------------------------------------------------------ */
  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    localStorage.setItem(LANG_KEY, lang);
  }

  function initLang() {
    const saved = localStorage.getItem(LANG_KEY) || "en";
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });
    applyLang(saved);
  }

  /* ------------------------------------------------------------------
     Header Scroll, Mobile Nav & Scroll Reveal
     ------------------------------------------------------------------ */
  function initChrome() {
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 18);
    });

    const toggle = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector(".mobile-nav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    injectDrawerAndFab();
    updateCartUI();
    initChrome();
    initLang();
    initCatalog();
    initHeroQuickCalc();
    initFAQ();
    initRFQForms();
  });
})();
