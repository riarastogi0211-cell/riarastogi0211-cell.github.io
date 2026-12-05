// Shell renderer: floating dock nav (top on md+, bottom tab bar on <md),
// résumé link, scroll progress and active-section tracking.
// Black-only theme by brand choice, so there is no theme toggle.
import { icon } from "./icons.js";
import { esc } from "./components.js";

const mqDesktop = window.matchMedia("(min-width: 768px)");

export function renderShell({ nav, profile }) {
  const dock = document.getElementById("dock");
  dock.innerHTML = `
    <a class="dock__brand" href="#home" data-nav="home" aria-label="${esc(profile.name)}, back to top">
      <span class="dock__mono" aria-hidden="true">R</span>
      <span class="dock__name">${esc(profile.firstName)}<span class="dock__dot">.</span></span>
    </a>
    <span class="dock__sep" aria-hidden="true"></span>
    <ul class="dock__list" role="list">
      ${nav.map((n) => `
        <li>
          <a class="dock__link" href="#${n.id}" data-nav="${n.id}">
            ${icon(n.icon, { size: 20 })}
            <span class="dock__label">${esc(n.label)}</span>
            <span class="dock__tip" aria-hidden="true">${esc(n.label)}</span>
          </a>
        </li>`).join("")}
    </ul>
    <span class="dock__sep dock__sep--end" aria-hidden="true"></span>
    <a class="dock__link dock__link--extra" href="${esc(profile.resume)}" target="_blank" rel="noopener">
      ${icon("file", { size: 20 })}
      <span class="dock__label">Resume</span>
      <span class="dock__tip" aria-hidden="true">Resume</span>
    </a>`;

  initProgress();
  initDockMagnify(dock);
}

/* ---------- scroll progress ---------- */
function initProgress() {
  const bar = document.getElementById("progress");
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = `scaleX(${p})`;
    document.body.classList.toggle("is-scrolled", window.scrollY > 24);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ---------- dock magnify (desktop + fine pointer only) ---------- */
function initDockMagnify(dock) {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const links = [...dock.querySelectorAll(".dock__link")]; // includes résumé
  dock.addEventListener("pointermove", (e) => {
    if (!fine.matches || reduce.matches || !mqDesktop.matches) return;
    links.forEach((a) => {
      const r = a.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const s = 1 + Math.max(0, 1 - d / 90) * 0.18;
      a.style.setProperty("--mag", s.toFixed(3));
    });
  });
  dock.addEventListener("pointerleave", () => links.forEach((a) => a.style.setProperty("--mag", "1")));
}

/* ---------- active section → aria-current on every nav link ---------- */
export function trackActiveSection(ids) {
  const setActive = (id) => {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.classList.contains("dock__brand")) return;
      if (a.dataset.nav === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => io.observe(s));
  setActive(ids[0]);
}
