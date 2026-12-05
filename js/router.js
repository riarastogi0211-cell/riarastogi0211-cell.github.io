// Single-page router: hash links map to sections on the homepage.
// Smooth-scrolls (respecting reduced motion), keeps the URL in sync
// without adding history spam, and moves focus for keyboard users.

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToSection(id, { focus = true } = {}) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
  if (focus) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  const url = id === "home" ? window.location.pathname + window.location.search : `#${id}`;
  history.replaceState(null, "", url);
}

export function initRouter(validIds) {
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!validIds.includes(id)) return;
    e.preventDefault();
    scrollToSection(id);
  });

  // Deep link on load (also works from 404.html fallback)
  const initial = window.location.hash.slice(1);
  if (validIds.includes(initial)) {
    requestAnimationFrame(() => scrollToSection(initial, { focus: false }));
  }
}
