/* ============================================================================
   SHYAM BROTHERS — "DI PIPE ENGINEER" CALCULATOR SUITE
   Inspired by McWane Pocket Engineer & Saint-Gobain PAM Tools App:
   1. IS 8329 Weight, Pipe Count & Indian Truckload Estimator
   2. Hazen-Williams Flow Velocity & Head-Loss Calculator
   3. K7 vs K9 Quick Cost & BOQ Builder + Printable Estimate
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const DATA = window.SB_DATA;
  const weightTableBody = document.getElementById("is8329-table-body");

  /* Populate IS 8329 Master Reference Table */
  if (weightTableBody) {
    weightTableBody.innerHTML = DATA.is8329
      .map(
        (r) => `
      <tr>
        <td class="mono"><strong>DN ${r.dn}</strong></td>
        <td class="mono">${r.de} mm</td>
        <td class="mono">${r.k7Wall.toFixed(1)} mm</td>
        <td class="mono">${r.k7KgM.toFixed(1)} kg/m</td>
        <td class="mono">${r.k9Wall.toFixed(1)} mm</td>
        <td class="mono"><strong>${r.k9KgM.toFixed(1)} kg/m</strong></td>
        <td class="mono">${r.stdLen} m</td>
        <td class="mono">${r.pressureK9}</td>
      </tr>
    `
      )
      .join("");
  }

  /* Tab Switching */
  document.querySelectorAll("[data-calc-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.calcTab;
      document.querySelectorAll("[data-calc-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll("[data-calc-panel]").forEach((panel) => {
        panel.style.display = panel.dataset.calcPanel === target ? "block" : "none";
      });
    });
  });

  /* ---------------- TAB 1: WEIGHT & TRUCKLOAD ESTIMATOR ---------------- */
  const wDn = document.getElementById("w-dn");
  const wClass = document.getElementById("w-class");
  const wLen = document.getElementById("w-length");
  const wPipeLen = document.getElementById("w-pipe-len");
  const wTruck = document.getElementById("w-truck");
  const wRate = document.getElementById("w-rate");

  if (wDn) {
    wDn.innerHTML = DATA.is8329
      .map((r) => `<option value="${r.dn}" ${r.dn === 300 ? "selected" : ""}>DN ${r.dn} (External OD ${r.de} mm)</option>`)
      .join("");

    const calcWeight = () => {
      const dn = Number(wDn.value);
      const cls = wClass.value;
      const len = Math.max(1, Number(wLen.value) || 0);
      const effLen = Number(wPipeLen.value) || 5.5;
      const truckCap = Number(wTruck.value) || 16;
      const ratePerMtr = Math.max(0, Number(wRate.value) || 0);

      const row = DATA.is8329.find((r) => r.dn === dn);
      if (!row) return;

      const wall = cls === "K7" ? row.k7Wall : row.k9Wall;
      const kgM = cls === "K7" ? row.k7KgM : row.k9KgM;
      const bareKg = kgM * len;
      /* Typical +6% allowance for socket + cement mortar lining + zinc-bitumen coat */
      const coatedKg = bareKg * 1.06;
      const totalMT = coatedKg / 1000;
      const pipeCount = Math.ceil(len / effLen);
      const singlePipeKg = kgM * effLen * 1.06;
      const trucksNeeded = Math.max(1, Math.ceil(totalMT / (truckCap - 0.5)));
      const estValue = ratePerMtr > 0 ? len * ratePerMtr : 0;

      document.getElementById("res-total-mt").textContent = `${totalMT.toFixed(2)} MT`;
      document.getElementById("res-pipe-count").textContent = `${pipeCount} pcs`;
      document.getElementById("res-trucks").textContent = `${trucksNeeded} × ${truckCap}T`;
      document.getElementById("res-single-wt").textContent = `${singlePipeKg.toFixed(1)} kg`;
      document.getElementById("res-wall").textContent = `${wall.toFixed(1)} mm`;
      document.getElementById("res-kgm").textContent = `${kgM.toFixed(1)} kg/m`;
      document.getElementById("res-est-cost").textContent =
        estValue > 0 ? `₹${Math.round(estValue).toLocaleString("en-IN")}` : "Request Quote";
      document.getElementById("res-summary").textContent =
        `IS 8329 Class ${cls} · DN ${dn} · ${len.toLocaleString("en-IN")} m pipeline (incl. approx. +6% lining/socket weight allowance).`;
    };

    [wDn, wClass, wLen, wPipeLen, wTruck, wRate].forEach((el) => el.addEventListener("input", calcWeight));
    calcWeight();

    const addBtn = document.getElementById("w-add-cart");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const dn = Number(wDn.value);
        const cls = wClass.value;
        const len = Math.max(1, Number(wLen.value) || 0);
        const effLen = Number(wPipeLen.value) || 5.5;
        const row = DATA.is8329.find((r) => r.dn === dn);
        const totalMT = ((cls === "K7" ? row.k7KgM : row.k9KgM) * len * 1.06) / 1000;
        window.sbAddCustomItem({
          id: `di-${cls.toLowerCase()}-spun`,
          title: `DI Spun Pipe — Class ${cls}`,
          standard: "IS 8329",
          size: `DN ${dn}`,
          qty: len,
          unit: "mtr",
          note: `Est. ${totalMT.toFixed(2)} MT · ${Math.ceil(len / effLen)} pipes (${effLen}m each)`
        });
      });
    }
  }

  /* ---------------- TAB 2: HAZEN-WILLIAMS HYDRAULIC FLOW ---------------- */
  const fDn = document.getElementById("f-dn");
  const fFlow = document.getElementById("f-flow");
  const fLen = document.getElementById("f-len");
  const fC = document.getElementById("f-c");

  if (fDn) {
    fDn.innerHTML = DATA.is8329
      .map((r) => `<option value="${r.dn}" ${r.dn === 250 ? "selected" : ""}>DN ${r.dn} (Internal ≈ ${Math.round(r.de - 2 * r.k9Wall - 8)} mm)</option>`)
      .join("");

    const calcFlow = () => {
      const dn = Number(fDn.value);
      const qLps = Math.max(1, Number(fFlow.value) || 0); // Liters per second
      const pipeLen = Math.max(1, Number(fLen.value) || 0); // meters
      const C = Number(fC.value) || 140; // DI cement mortar lining C ≈ 140
      const row = DATA.is8329.find((r) => r.dn === dn);
      if (!row) return;

      /* Effective internal diameter accounting for K9 wall + ~4mm cement mortar lining each side */
      const idMeters = (row.de - 2 * row.k9Wall - 8) / 1000;
      const qM3s = qLps / 1000;
      const area = Math.PI * Math.pow(idMeters / 2, 2);
      const velocity = qM3s / area;

      /* Hazen-Williams: hf = 10.67 * L * Q^1.852 / (C^1.852 * D^4.87) */
      const hfTotal = (10.67 * pipeLen * Math.pow(qM3s, 1.852)) / (Math.pow(C, 1.852) * Math.pow(idMeters, 4.87));
      const hfPerKm = (hfTotal / pipeLen) * 1000;
      const mld = (qLps * 86400) / 1_000_000;

      document.getElementById("f-out-vel").textContent = `${velocity.toFixed(2)} m/s`;
      document.getElementById("f-out-hf").textContent = `${hfTotal.toFixed(2)} m`;
      document.getElementById("f-out-hfkm").textContent = `${hfPerKm.toFixed(2)} m/km`;
      document.getElementById("f-out-mld").textContent = `${mld.toFixed(2)} MLD`;

      let guidance = "Optimal economic velocity (0.6 – 2.0 m/s) for water transmission mains.";
      if (velocity < 0.6) guidance = "Low velocity (< 0.6 m/s): risk of sediment settling; consider a smaller DN.";
      if (velocity > 2.5) guidance = "High velocity (> 2.5 m/s): higher friction & water-hammer losses; consider stepping up DN.";
      document.getElementById("f-guidance").textContent = guidance;
    };

    [fDn, fFlow, fLen, fC].forEach((el) => el.addEventListener("input", calcFlow));
    calcFlow();
  }
});
