/**
 * Interactive DI Pipe Cross-Section Layer Explorer
 * Inspired by Saint-Gobain PAM technical cutaways.
 */

import { PIPE_LAYERS } from "../../data/catalog.js";

export function initCrossSection() {
  const host = document.getElementById("cross-section-root");
  if (!host) return;

  let active = PIPE_LAYERS[2].id; // highlight DI Core first

  host.innerHTML = `
    <div class="pipe-svg-wrap">
      <svg viewBox="0 0 380 380" width="360" height="360" aria-label="Interactive Ductile Iron pipe cross-section">
        <defs>
          <radialGradient id="waterCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#082f49" stop-opacity="0.95"/>
          </radialGradient>
        </defs>
        <circle class="pipe-ring" data-layer="bitumen" cx="190" cy="190" r="168" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <circle class="pipe-ring" data-layer="zinc" cx="190" cy="190" r="150" fill="#0ea5e9" stroke="#bae6fd" stroke-width="1.5"/>
        <circle class="pipe-ring" data-layer="core" cx="190" cy="190" r="134" fill="#b45309" stroke="#fbbf24" stroke-width="2"/>
        <circle class="pipe-ring" data-layer="cement" cx="190" cy="190" r="98" fill="#cbd5e1" stroke="#f8fafc" stroke-width="2"/>
        <circle cx="190" cy="190" r="80" fill="url(#waterCore)"/>
        <text x="190" y="186" text-anchor="middle" fill="#fff" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">POTABLE</text>
        <text x="190" y="206" text-anchor="middle" fill="#e0f2fe" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">WATER · C≈140</text>
      </svg>
    </div>
    <div class="layer-cards">
      ${PIPE_LAYERS.map((l, idx) => `
        <button type="button" class="layer-btn" data-layer-btn="${l.id}">
          <div class="layer-btn-top">
            <strong><span class="layer-swatch" style="background:${l.color};"></span>0${idx + 1}. ${l.name}</strong>
            <span class="mono" style="font-size:0.72rem;color:#38bdf8;">${l.spec}</span>
          </div>
          <p>${l.summary}</p>
          <div class="mono" style="font-size:0.73rem;color:#f59e0b;margin-top:6px;">→ ${l.benefit}</div>
        </button>
      `).join("")}
    </div>
  `;

  const sync = (id) => {
    active = id;
    host.querySelectorAll("[data-layer]").forEach((el) => {
      const match = el.dataset.layer === active;
      el.classList.toggle("active", match);
      el.style.opacity = match ? "1" : "0.62";
    });
    host.querySelectorAll("[data-layer-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layerBtn === active);
    });
  };

  host.querySelectorAll("[data-layer]").forEach((el) => {
    el.addEventListener("mouseenter", () => sync(el.dataset.layer));
    el.addEventListener("click", () => sync(el.dataset.layer));
  });
  host.querySelectorAll("[data-layer-btn]").forEach((btn) => {
    btn.addEventListener("mouseenter", () => sync(btn.dataset.layerBtn));
    btn.addEventListener("click", () => sync(btn.dataset.layerBtn));
  });
  sync(active);
}
