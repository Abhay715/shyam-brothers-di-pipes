/**
 * Engineer Lab Controller — IS 8329 Weight Calculator,
 * LIVE SVG Truckload Pipe-Stacker Visualizer, Hazen-Williams Hydraulics & Chart.
 */

import { IS8329_TABLE } from "../../data/catalog.js";
import { store } from "../core/store.js";
import { initComparator } from "../components/comparator.js";

function drawTruckStack(pipesInTruck, dn) {
  const wrap = document.getElementById("truck-svg-wrap");
  if (!wrap) return;
  const shown = Math.min(pipesInTruck, 42);
  const cols = dn >= 600 ? 3 : dn >= 400 ? 4 : dn >= 250 ? 6 : 7;
  const r = Math.max(8, Math.min(20, 128 / (cols * 2.15)));
  const startX = 190 - ((cols - 1) * r * 2.15) / 2;
  let circles = "";
  for (let i = 0; i < shown; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const offset = row % 2 === 1 ? r * 0.45 : 0;
    const cx = startX + col * r * 2.15 + offset;
    const cy = 132 - row * r * 1.9;
    if (cy < 24) break;
    circles += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/><circle cx="${cx}" cy="${cy}" r="${r * 0.56}" fill="#081523" stroke="#cbd5e1" stroke-width="1"/>`;
  }
  wrap.innerHTML = `
    <svg viewBox="0 0 380 165" width="100%" aria-label="Truckload pipe stacking visualization">
      <rect x="44" y="18" width="292" height="126" rx="10" fill="rgba(56,189,248,0.05)" stroke="rgba(56,189,248,0.3)" stroke-dasharray="5 4"/>
      <rect x="34" y="144" width="312" height="8" rx="4" fill="#f59e0b"/>
      <circle cx="88" cy="158" r="7" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="292" cy="158" r="7" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      ${circles}
    </svg>
    <div class="mono" style="font-size:0.72rem;color:#94a3b8;text-align:center;margin-top:4px;">Cross-section loading preview · ~${pipesInTruck} pipes per truckload (illustrative)</div>
  `;
}

export function initEngineerPage() {
  /* Master Table */
  const tbody = document.getElementById("is8329-table-body");
  if (tbody) {
    tbody.innerHTML = IS8329_TABLE.map((r) => `
      <tr>
        <td class="mono"><strong>DN ${r.dn}</strong></td>
        <td class="mono">${r.de} mm</td>
        <td class="mono">${r.k7Wall.toFixed(1)} mm</td>
        <td class="mono">${r.k7KgM.toFixed(1)} kg/m</td>
        <td class="mono">${r.k9Wall.toFixed(1)} mm</td>
        <td class="mono"><strong>${r.k9KgM.toFixed(1)} kg/m</strong></td>
        <td class="mono">${r.stdLen} m</td>
        <td class="mono">${r.wpK9} bar</td>
      </tr>
    `).join("");
  }

  /* Tabs */
  document.querySelectorAll("[data-calc-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-calc-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll("[data-calc-panel]").forEach((p) => {
        p.style.display = p.dataset.calcPanel === btn.dataset.calcTab ? "block" : "none";
      });
    });
  });

  /* Weight & Truckload Visualizer */
  const dnSel = document.getElementById("w-dn");
  if (dnSel) {
    dnSel.innerHTML = IS8329_TABLE.map((r) => `<option value="${r.dn}" ${r.dn === 300 ? "selected" : ""}>DN ${r.dn} (OD ${r.de} mm)</option>`).join("");
    const clsSel = document.getElementById("w-class");
    const lenInp = document.getElementById("w-length");
    const effSel = document.getElementById("w-pipe-len");
    const trkSel = document.getElementById("w-truck");
    const rateInp = document.getElementById("w-rate");

    const calc = () => {
      const dn = Number(dnSel.value);
      const cls = clsSel.value;
      const len = Math.max(1, Number(lenInp.value) || 0);
      const eff = Number(effSel.value) || 5.5;
      const cap = Number(trkSel.value) || 16;
      const rate = Math.max(0, Number(rateInp.value) || 0);
      const row = IS8329_TABLE.find((x) => x.dn === dn);
      const kgm = cls === "K7" ? row.k7KgM : row.k9KgM;
      const wall = cls === "K7" ? row.k7Wall : row.k9Wall;
      const totalMT = (kgm * len * 1.06) / 1000;
      const pipes = Math.ceil(len / eff);
      const singleKg = kgm * eff * 1.06;
      const trucks = Math.max(1, Math.ceil(totalMT / (cap - 0.5)));
      const perTruck = Math.min(pipes, Math.max(1, Math.floor(((cap - 0.5) * 1000) / singleKg)));

      document.getElementById("res-total-mt").textContent = `${totalMT.toFixed(2)} MT`;
      document.getElementById("res-pipe-count").textContent = `${pipes} pcs`;
      document.getElementById("res-trucks").textContent = `${trucks} × ${cap}T`;
      document.getElementById("res-single-wt").textContent = `${singleKg.toFixed(1)} kg`;
      document.getElementById("res-wall").textContent = `${wall.toFixed(1)} mm`;
      document.getElementById("res-kgm").textContent = `${kgm.toFixed(1)} kg/m`;
      document.getElementById("res-est-cost").textContent = rate > 0 ? `₹${Math.round(rate * len).toLocaleString("en-IN")}` : "Request Quote";
      document.getElementById("res-summary").textContent = `IS 8329 Class ${cls} · DN ${dn} · ${len.toLocaleString("en-IN")} m (incl. ~6% lining/socket allowance).`;
      drawTruckStack(perTruck, dn);
    };

    [dnSel, clsSel, lenInp, effSel, trkSel, rateInp].forEach((el) => el.addEventListener("input", calc));
    calc();

    document.getElementById("w-add-cart").addEventListener("click", () => {
      const dn = Number(dnSel.value);
      const cls = clsSel.value;
      const len = Math.max(1, Number(lenInp.value) || 0);
      const eff = Number(effSel.value) || 5.5;
      const row = IS8329_TABLE.find((x) => x.dn === dn);
      const totalMT = ((cls === "K7" ? row.k7KgM : row.k9KgM) * len * 1.06) / 1000;
      store.addItem({
        id: `di-${cls.toLowerCase()}-spun`, title: `DI Spun Pipe — Class ${cls}`,
        standard: "IS 8329", size: `DN ${dn}`, qty: len, unit: "mtr",
        note: `Est. ${totalMT.toFixed(2)} MT · ${Math.ceil(len / eff)} pipes (${eff}m)`
      });
    });
  }

  /* Hazen-Williams Hydraulics */
  const fDn = document.getElementById("f-dn");
  if (fDn) {
    fDn.innerHTML = IS8329_TABLE.map((r) => `<option value="${r.dn}" ${r.dn === 250 ? "selected" : ""}>DN ${r.dn}</option>`).join("");
    const fFlow = document.getElementById("f-flow");
    const fLen = document.getElementById("f-len");
    const fC = document.getElementById("f-c");
    const calcFlow = () => {
      const dn = Number(fDn.value);
      const qLps = Math.max(1, Number(fFlow.value) || 0);
      const len = Math.max(1, Number(fLen.value) || 0);
      const C = Number(fC.value) || 140;
      const row = IS8329_TABLE.find((x) => x.dn === dn);
      const idM = (row.de - 2 * row.k9Wall - 8) / 1000;
      const q = qLps / 1000;
      const vel = q / (Math.PI * Math.pow(idM / 2, 2));
      const hf = (10.67 * len * Math.pow(q, 1.852)) / (Math.pow(C, 1.852) * Math.pow(idM, 4.87));
      document.getElementById("f-out-vel").textContent = `${vel.toFixed(2)} m/s`;
      document.getElementById("f-out-hf").textContent = `${hf.toFixed(2)} m`;
      document.getElementById("f-out-hfkm").textContent = `${((hf / len) * 1000).toFixed(2)} m/km`;
      document.getElementById("f-out-mld").textContent = `${((qLps * 86400) / 1e6).toFixed(2)} MLD`;
      document.getElementById("f-guidance").textContent =
        vel < 0.6 ? "Low velocity (<0.6 m/s) — consider a smaller DN to prevent silting." :
        vel > 2.5 ? "High velocity (>2.5 m/s) — consider stepping up DN to lower head loss & surge." :
        "Optimal economic velocity (0.6 – 2.0 m/s) for water transmission mains.";
    };
    [fDn, fFlow, fLen, fC].forEach((el) => el.addEventListener("input", calcFlow));
    calcFlow();
  }

  initComparator();
}
