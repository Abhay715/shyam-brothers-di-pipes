/**
 * Cinematic Hero Film Reel + Live Ambient Canvas Particle Field
 * Cycles smoothly across 4 architectural chapters with Ken Burns motion,
 * animated telemetry readout, interactive scrubber & play/pause control.
 */

import { HERO_SCENES } from "../../data/catalog.js";
import { store } from "../core/store.js";

function initAmbientCanvas() {
  const canvas = document.getElementById("hero-particles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w, h;
  const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
  resize();
  window.addEventListener("resize", resize);

  const dots = Array.from({ length: 46 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.9 + 0.6,
    vx: Math.random() * 0.45 + 0.15,
    vy: (Math.random() - 0.5) * 0.18,
    alpha: Math.random() * 0.55 + 0.2,
    amber: Math.random() > 0.78
  }));

  function frame() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((d) => {
      d.x += d.vx; d.y += d.vy;
      if (d.x > w + 10) d.x = -10;
      if (d.y < -10) d.y = h + 10;
      if (d.y > h + 10) d.y = -10;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.amber ? `rgba(245, 158, 11, ${d.alpha})` : `rgba(56, 189, 248, ${d.alpha})`;
      ctx.fill();
    });
    /* Subtle horizontal flow lines evoking water inside pipelines */
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.11 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  frame();
}

export function initHeroReel() {
  const host = document.getElementById("cine-slides");
  if (!host) return;

  let active = 0;
  let paused = false;
  let timer = null;
  const DURATION = 6500;

  host.innerHTML = HERO_SCENES.map((s, i) => `
    <div class="cine-slide ${i === 0 ? "active" : ""}">
      <img src="${s.image}" alt="${s.chapter} — Shyam Brothers DI Pipes" style="filter:${s.filter || "none"};" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
    </div>
  `).join("");

  const controls = document.getElementById("reel-controls");
  controls.innerHTML = HERO_SCENES.map((s, i) => `
    <button type="button" class="reel-seg ${i === 0 ? "active" : ""}" data-seg="${i}">
      <span>${s.chapter}</span>
      <div class="reel-track"><div class="reel-fill"></div></div>
    </button>
  `).join("") + `<button type="button" class="reel-play" id="reel-toggle" aria-label="Pause or play">❚❚</button>`;

  const renderCopy = () => {
    const s = HERO_SCENES[active];
    document.getElementById("cine-chapter").textContent = s.chapter;
    document.getElementById("cine-title").innerHTML = s.title[store.lang] || s.title.en;
    document.getElementById("cine-sub").textContent = s.subtitle[store.lang] || s.subtitle.en;
    document.getElementById("telemetry-rows").innerHTML = s.telemetry
      .map((t) => `<div class="telemetry-row"><span>${t.label}</span><strong>${t.value}</strong></div>`)
      .join("");
  };

  const go = (idx) => {
    active = (idx + HERO_SCENES.length) % HERO_SCENES.length;
    host.querySelectorAll(".cine-slide").forEach((el, i) => el.classList.toggle("active", i === active));
    controls.querySelectorAll(".reel-seg").forEach((el, i) => {
      el.classList.remove("active", "paused");
      void el.offsetWidth;
      if (i === active) {
        el.classList.add("active");
        if (paused) el.classList.add("paused");
      }
    });
    renderCopy();
    restart();
  };

  const restart = () => {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => go(active + 1), DURATION);
  };

  controls.querySelectorAll("[data-seg]").forEach((btn) => {
    btn.addEventListener("click", () => go(Number(btn.dataset.seg)));
  });

  const playBtn = document.getElementById("reel-toggle");
  playBtn.addEventListener("click", () => {
    paused = !paused;
    playBtn.textContent = paused ? "▶" : "❚❚";
    controls.querySelectorAll(".reel-seg.active").forEach((el) => el.classList.toggle("paused", paused));
    restart();
  });

  store.subscribe(renderCopy);
  renderCopy();
  restart();
  initAmbientCanvas();
}
