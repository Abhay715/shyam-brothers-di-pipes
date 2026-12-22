/**
 * Interactive Dispatch Corridor Map — Kanpur Stockyard Hub to UP & North India
 */

import { DISPATCH_CITIES } from "../../data/catalog.js";
import { SITE_CONFIG } from "../../config/site.config.js";

export function initDispatchMap() {
  const host = document.getElementById("dispatch-map-root");
  if (!host) return;

  const hub = DISPATCH_CITIES[0];
  let selected = DISPATCH_CITIES[2]; // Lucknow default

  const lines = DISPATCH_CITIES.slice(1).map((c) => `
    <line class="route-line" x1="${hub.x * 5}" y1="${hub.y * 3.4}" x2="${c.x * 5}" y2="${c.y * 3.4}" stroke="#38bdf8" stroke-opacity="0.48" stroke-width="2" />
  `).join("");

  const nodes = DISPATCH_CITIES.map((c) => `
    <g class="city-node" data-city="${c.id}">
      <circle cx="${c.x * 5}" cy="${c.y * 3.4}" r="${c.id === "kanpur" ? 13 : 7}" fill="${c.id === "kanpur" ? "#f59e0b" : "#38bdf8"}" opacity="0.22" />
      <circle class="dot" cx="${c.x * 5}" cy="${c.y * 3.4}" r="${c.id === "kanpur" ? 7 : 5.5}" fill="${c.id === "kanpur" ? "#f59e0b" : "#38bdf8"}" stroke="#081523" stroke-width="2" />
      <text x="${c.x * 5}" y="${c.y * 3.4 - 11}" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">${c.name}</text>
    </g>
  `).join("");

  host.innerHTML = `
    <div class="map-card bp-grid">
      <svg viewBox="0 0 500 340" width="100%" aria-label="Dispatch network map from Kanpur">
        <path d="M55,60 L150,45 L280,68 L415,82 L465,165 L430,248 L315,270 L235,305 L125,280 L70,185 Z" fill="#112a44" fill-opacity="0.55" stroke="rgba(56,189,248,0.28)" stroke-width="1.5"/>
        ${lines}
        ${nodes}
      </svg>
    </div>
    <div class="light-card" id="dispatch-detail" style="border-width:1.5px;border-color:#bae6fd;background:linear-gradient(160deg,#fff,#f0f9ff);"></div>
  `;

  const renderDetail = () => {
    host.querySelectorAll("[data-city]").forEach((n) => n.classList.toggle("active", n.dataset.city === selected.id));
    document.getElementById("dispatch-detail").innerHTML = `
      <span class="eyebrow" style="margin-bottom:10px;">Active Dispatch Corridor</span>
      <h3 style="font-size:1.75rem;margin-bottom:6px;">Kanpur → ${selected.name}</h3>
      <p style="font-size:0.92rem;color:#475569;margin-bottom:18px;">${selected.note}</p>
      <div class="kpi-mini-grid" style="margin:0 0 18px;">
        <div class="kpi-mini" style="background:#081523;"><strong style="color:#38bdf8;">${selected.km === 0 ? "HUB" : `${selected.km} km`}</strong><span>Approx. Road Distance</span></div>
        <div class="kpi-mini amber" style="background:#081523;"><strong style="color:#f59e0b;">${selected.eta}</strong><span>Typical Dispatch ETA</span></div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(`Hello Shyam Brothers, please share DI pipe freight & dispatch rate for ${selected.name}.`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Get Freight Rate →</a>
        <a href="pages/engineer.html" class="btn btn-outline btn-sm">Plan Truckload</a>
      </div>
    `;
  };

  host.querySelectorAll("[data-city]").forEach((n) => {
    n.addEventListener("click", () => {
      selected = DISPATCH_CITIES.find((c) => c.id === n.dataset.city) || selected;
      renderDetail();
    });
  });
  renderDetail();
}
