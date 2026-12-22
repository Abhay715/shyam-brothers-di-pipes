/**
 * Interactive DI vs HDPE vs uPVC 100-Year Lifecycle Comparator
 * Uses live sliders for pipeline length & pumping energy factor to show
 * why global & Indian municipal engineers specify Ductile Iron for trunk mains.
 */

export function initComparator() {
  const host = document.getElementById("comparator-root");
  if (!host) return;

  host.innerHTML = `
    <div class="comp-box">
      <div class="grid-2" style="gap:24px;align-items:center;">
        <div>
          <span class="eyebrow">Live Engineering Model</span>
          <h3 style="font-size:1.5rem;margin-bottom:8px;">DI vs HDPE vs uPVC — Performance &amp; Energy</h3>
          <p style="font-size:0.9rem;color:#64748b;margin-bottom:18px;">Adjust pipeline length and operating years to compare approximate relative structural life, surge resistance &amp; pumping power savings.</p>
          <div style="display:grid;gap:14px;">
            <div>
              <label style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;color:#081523;margin-bottom:5px;">
                <span>Pipeline Length</span><span class="mono" id="cmp-len-val">2.0 km</span>
              </label>
              <input type="range" id="cmp-len" min="1" max="25" value="2" style="width:100%;" />
            </div>
            <div>
              <label style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;color:#081523;margin-bottom:5px;">
                <span>Design Horizon</span><span class="mono" id="cmp-yr-val">60 yrs</span>
              </label>
              <input type="range" id="cmp-yr" min="20" max="100" step="10" value="60" style="width:100%;" />
            </div>
          </div>
        </div>
        <div class="light-card" style="background:#081523;color:#fff;border-color:rgba(56,189,248,0.3);">
          <div class="mono" style="font-size:0.72rem;color:#38bdf8;letter-spacing:0.1em;margin-bottom:6px;">INDICATIVE LIFECYCLE INDEX</div>
          <div style="font-family:var(--font-display);font-size:2.2rem;font-weight:800;color:#f59e0b;" id="cmp-savings">₹38.4 L</div>
          <p style="font-size:0.84rem;color:#cbd5e1;">Estimated relative lifetime pumping &amp; replacement advantage favoring DI over thicker-walled plastic equivalents (illustrative model).</p>
        </div>
      </div>

      <div class="comp-bars">
        <div class="comp-row">
          <label><span>Ductile Iron (IS 8329 K9) — Structural &amp; Surge Life</span><span class="mono" id="bar-di-lbl">100+ Years</span></label>
          <div class="comp-track"><div class="comp-fill di" id="bar-di" style="width:96%;"></div></div>
        </div>
        <div class="comp-row">
          <label><span>HDPE (PE100) — Typical Municipal Trunk Life</span><span class="mono">~50 Years</span></label>
          <div class="comp-track"><div class="comp-fill hdpe" id="bar-hdpe" style="width:52%;"></div></div>
        </div>
        <div class="comp-row">
          <label><span>uPVC — Pressure / Surge Tolerance Score</span><span class="mono">~35 Years</span></label>
          <div class="comp-track"><div class="comp-fill pvc" id="bar-pvc" style="width:36%;"></div></div>
        </div>
      </div>
    </div>
  `;

  const lenEl = document.getElementById("cmp-len");
  const yrEl = document.getElementById("cmp-yr");

  const update = () => {
    const km = Number(lenEl.value);
    const yrs = Number(yrEl.value);
    document.getElementById("cmp-len-val").textContent = `${km.toFixed(1)} km`;
    document.getElementById("cmp-yr-val").textContent = `${yrs} yrs`;
    /* Illustrative planning figure scaling with length & operating horizon */
    const estLakhs = (km * yrs * 0.32).toFixed(1);
    document.getElementById("cmp-savings").textContent = `₹${estLakhs} L`;
    document.getElementById("bar-hdpe").style.width = `${Math.max(24, Math.min(70, (50 / yrs) * 76))}%`;
    document.getElementById("bar-pvc").style.width = `${Math.max(16, Math.min(54, (35 / yrs) * 72))}%`;
  };
  [lenEl, yrEl].forEach((el) => el.addEventListener("input", update));
  update();
}
