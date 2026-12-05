// Entry: renders the homepage, wires interactions and motion.
import * as data from "./data.js";
import * as S from "./screens.js";
import { renderShell, trackActiveSection } from "./layout.js";
import { initRouter } from "./router.js";

const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
const SECTION_IDS = data.nav.map((n) => n.id);

/* ---------- render ---------- */
function render() {
  renderShell(data);
  const main = document.getElementById("main");
  main.innerHTML = [
    S.introSection(data), // hero + skills strip, one scroll-driven stage
    S.workSection(data),
    S.buildsSection(data),
    S.aboutSection(data),
    S.journeySection(data),
    S.contactSection(data),
  ].join("");
  document.getElementById("footer").innerHTML = S.footer(data);
  main.removeAttribute("aria-busy");
}

/* ---------- stagger index from data-i → CSS var ---------- */
function applyStagger() {
  document.querySelectorAll("[data-i]").forEach((el) => el.style.setProperty("--i", el.dataset.i));}

/* ---------- reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduceMQ.matches) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- cycling hero words (simple → intuitive → scalable) ---------- */
function initWords() {
  const words = [...document.querySelectorAll(".words__item")];
  if (words.length < 2) return;
  let i = 0;
  let timer;
  const tick = () => {
    const cur = words[i];
    i = (i + 1) % words.length;
    cur.classList.replace("is-active", "is-leaving");
    words[i].classList.remove("is-leaving");
    words[i].classList.add("is-active");
    setTimeout(() => cur.classList.remove("is-leaving"), 650);
  };
  const start = () => { if (!reduceMQ.matches) timer = setInterval(tick, 2200); };
  const stop = () => clearInterval(timer);
  start();
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
}

/* ---------- intro: the photo tells my process as you scroll ----------
   Load: only the hero words move; the photo is still (one focus point).
   Desktop (pinned stage), driven by scroll progress p (0 → 1):
     A  0.00–0.15  copy fades out, photo grows into a big frame in the middle
     B  once the photo is big, Thinking → Researching → Sketching → Insights play by
        themselves (AUTO ms each): each one appears, holds, then disappears before the
        next. Scrolling through 0.15–0.55 can only move them on faster.
     C  insights done: the photo fades away and a big "Selected work." comes in
     D  0.62–1.00  its full-stop dot grows into a violet circle that opens onto the work
   Phones run the same story: the hero is taller than the screen, so the stage
   scrolls normally until its bottom (photo + skills) meets the bottom of the
   screen, then holds there while the story plays in that last screen.
   Very short screens (landscape phones): no pinning. The modes play once when the
   photo is scrolled into view, then the circle shows as a "go to featured work" button.
   Reduced motion: still photo, no sequence. */
// keep in sync with the @media blocks for .intro in screens.css
const PIN_MQ = window.matchMedia("(min-height: 480px) and (prefers-reduced-motion: no-preference)");
const MODES = [
  { mode: "thinking", name: "Thinking", line: "Asking why, first" },
  { mode: "researching", name: "Researching", line: "Talking to real users" },
  { mode: "sketching", name: "Sketching", line: "Ideas on paper, fast" },
  { mode: "insights", name: "Insights", line: "What the research showed" },
];
const PH = { a: 0.15, b: 0.55, c: 0.62 }; // phase boundaries (see above)
const AUTO = [1700, 1900, 1800, 2000]; // ms per mode when they play by themselves
const HOLD = 0.8; // share of each mode it stays on screen; the rest is the fade-out gap
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3); // ease-out cubic

function initIntro() {
  const intro = document.querySelector("[data-intro]");
  const stage = intro?.querySelector(".intro__stage");
  const photo = intro?.querySelector(".portrait__photo[data-mode]");
  if (!intro || !stage || !photo) return;
  const portrait = photo.closest(".portrait");
  const slot = intro.querySelector(".hero__visual");
  const copy = intro.querySelector(".hero__copy");
  const skills = intro.querySelector(".skills");
  const portal = intro.querySelector("[data-portal]");
  const disc = intro.querySelector(".intro__disc");
  const name = photo.querySelector("[data-mode-label]");
  const line = photo.querySelector("[data-mode-line]");
  const no = photo.querySelector("[data-step-no]");
  const bars = [...photo.querySelectorAll(".portrait__bars i")];

  let step = -2; // -1 = rest
  const showStep = (i) => {
    if (i === step) return;
    step = i;
    if (i < 0) { photo.dataset.mode = "rest"; return; }
    const s = MODES[i];
    photo.dataset.mode = s.mode;
    name.textContent = s.name;
    line.textContent = s.line;
    no.textContent = String(i + 1).padStart(2, "0");
  };
  const finale = intro.querySelector("[data-finale]");
  const dot = intro.querySelector("[data-dot]");
  const setPortal = (on) => {
    intro.classList.toggle("is-portal", on);
    const pinned = PIN_MQ.matches;
    portal.tabIndex = on && !pinned ? 0 : -1;
    finale.tabIndex = on && pinned ? 0 : -1;
  };

  /* ----- desktop: pinned, scrubbed by scroll ----- */
  let ticking = false;
  let t0 = 0; // when the modes started playing on their own
  let lastGeo = "";
  const work = intro.nextElementSibling; // Featured work, tucked under the stage
  let lastShift = 0;
  const frame = () => {
    ticking = false;
    if (!PIN_MQ.matches) return;
    // read every position first, then write (no layout thrash = no jank)
    const run = intro.offsetHeight - stage.offsetHeight;
    const S = stage.getBoundingClientRect();
    // how far the stage has been held: 0 until it sticks, 1 when it lets go
    const p = clamp01((S.top - intro.getBoundingClientRect().top) / run);
    const vh = window.innerHeight;
    const vTop = Math.max(0, -S.top); // the part of the stage that's on screen
    const vBot = Math.min(S.height, vh - S.top);
    const r0 = slot.getBoundingClientRect();
    const skTop = skills.getBoundingClientRect().top;
    const dr = dot.getBoundingClientRect(); // its centre doesn't move with its pop-in scale
    const R0 = dot.offsetWidth / 2;

    // A: copy out, photo from its slot to the big frame
    const a = ease(clamp01(p / PH.a));
    copy.style.opacity = String(1 - clamp01(p / (PH.a * 0.7)));
    copy.style.transform = `translateX(${(-48 * a).toFixed(1)}px)`;
    const phone = S.width < 600;
    const top = vTop + (phone ? 20 : vh < 640 ? 72 : 84); // clears the floating nav
    const bottom = skTop - S.top - 20;
    // big frame in the middle, shaped to the photo so there's little empty space
    const inner = Math.min(S.width - (S.width < 900 ? 48 : 96), 1160);
    const h1 = Math.min(bottom - top, 720, phone ? inner * 1.5 : Infinity);
    const w1 = Math.min(inner, h1 * 1.3);
    const x1 = (S.width - w1) / 2;
    const y1 = top + (bottom - top - h1) / 2;
    const lerp = (u, v) => u + (v - u) * a;
    const box = {
      x: lerp(r0.left - S.left, x1), y: lerp(r0.top - S.top, y1),
      w: lerp(r0.width, w1), h: lerp(r0.height, h1),
    };
    const geo = `${box.x.toFixed(1)}|${box.y.toFixed(1)}|${box.w.toFixed(1)}|${box.h.toFixed(1)}`;
    if (geo !== lastGeo) { // only touch layout when the photo actually moves
      lastGeo = geo;
      Object.assign(portrait.style, {
        left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px`,
      });
    }

    // B: the four modes play by themselves once the photo is big (no need to keep
    // scrolling); scrolling further only moves them along faster
    const now = performance.now();
    if (p >= PH.a * 0.9 && !t0) t0 = now;
    else if (p < PH.a * 0.5) t0 = 0; // back at the top: replay next time
    const el = t0 ? now - t0 : -1;
    const seg = (PH.b - PH.a) / MODES.length;
    let acc = 0;
    const fills = MODES.map((_, i) => {
      const tf = el < 0 ? 0 : clamp01((el - acc) / AUTO[i]);
      acc += AUTO[i];
      return Math.max(tf, clamp01((p - PH.a - i * seg) / seg));
    });
    const done = fills[MODES.length - 1] >= 1;
    const k = !t0 ? -1 : done ? MODES.length - 1 : fills.findIndex((f) => f < 1);
    showStep(k);
    // each mode appears, holds, then clears away before the next one comes in
    photo.classList.toggle("is-gap", k >= 0 && (done || fills[k] > HOLD));
    bars.forEach((b, i) => b.style.setProperty("--fill", fills[i].toFixed(3)));
    if (t0 && !done) onScroll(); // keep the clock ticking until Insights finishes

    // C + D: after Insights the photo bows out and "Selected work." comes in. A little more
    // scroll and its full stop becomes a round window onto the real Featured work section
    // underneath (the actual Groww card), and it grows until the section is all there is.
    // The window is a clip-path hole in the stage; its painted layers are composited
    // (see screens.css), so each frame only redraws the clip, not the page.
    intro.classList.toggle("is-done", done);
    setPortal(done && p < 0.995);
    const cx = dr.left + dr.width / 2 - S.left;
    const cy = dr.top + dr.height / 2 - S.top;
    const d = done ? clamp01((p - PH.c) / (1 - PH.c)) : 0;
    const R1 = Math.hypot(Math.max(cx, S.width - cx), Math.max(cy - vTop, vBot - cy)) + 4;
    const r = R0 + (R1 - R0) * (d * d * (3 - 2 * d)); // smoothstep: the small window reads first
    if (d > 0) {
      const W = S.width.toFixed(0), H = S.height.toFixed(0), rr = r.toFixed(1);
      stage.style.clipPath = `path(evenodd, "M0 0H${W}V${H}H0Z M${(cx - r).toFixed(1)} ${cy.toFixed(1)}a${rr} ${rr} 0 1 0 ${(2 * r).toFixed(1)} 0a${rr} ${rr} 0 1 0 ${(-2 * r).toFixed(1)} 0Z")`;
    } else if (stage.style.clipPath) stage.style.clipPath = "";
    // a soft rim around the window, sized directly (an empty fixed box: cheap)
    disc.style.width = disc.style.height = `${(r * 2).toFixed(1)}px`;
    disc.style.transform = `translate3d(${(cx + S.left - r).toFixed(1)}px, ${(cy + S.top - r).toFixed(1)}px, 0)`;
    disc.style.opacity = d > 0 ? String(1 - clamp01((d - 0.4) / 0.4)) : "0";
    intro.classList.toggle("is-opening", d > 0);
    intro.classList.toggle("is-open", p >= 0.995);
    // phones: the window opens over a shorter screen, so hold Featured work at the top
    // of the screen while it opens (otherwise it's still sliding in and the window shows
    // blank page). It's hidden behind the stage until then, and lands exactly at p = 1.
    const shift = phone && done && p > PH.c - 0.02 && p < 1 ? Math.round((1 - p) * run) : 0;
    if (work && shift !== lastShift) {
      lastShift = shift;
      work.style.transform = shift ? `translate3d(0, ${-shift}px, 0)` : "";
    }
  };
  // phones: the stage sticks once its bottom meets the bottom of the screen (screens.css)
  const setStageH = () => stage.style.setProperty("--stage-h", `${stage.offsetHeight}px`);
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

  /* ----- phones / short screens: play once when scrolled into view ----- */
  let played = false;
  let timers = [];
  const playOnce = () => {
    if (played) return;
    played = true;
    const durs = AUTO;
    let t = 0;
    MODES.forEach((_, i) => {
      timers.push(setTimeout(() => {
        showStep(i);
        bars.forEach((b, j) => {
          b.classList.toggle("is-done", j < i);
          b.classList.toggle("is-now", j === i);
          b.style.setProperty("--step-dur", `${durs[i]}ms`);
        });
      }, t));
      t += durs[i];
    });
    timers.push(setTimeout(() => {
      showStep(-1);
      bars.forEach((b) => b.classList.remove("is-done", "is-now"));
      setPortal(true);
    }, t));
  };
  const stopPlay = () => {
    timers.forEach(clearTimeout);
    timers = [];
    played = false;
    bars.forEach((b) => b.classList.remove("is-done", "is-now"));
  };
  const io = new IntersectionObserver((entries) => {
    // only after the visitor has started scrolling: nothing competes with the hero words on load
    if (entries[0].isIntersecting && scrollY > 24 && !PIN_MQ.matches && !reduceMQ.matches) playOnce();
  }, { threshold: [0.4, 0.7] });

  const apply = () => {
    const pinned = PIN_MQ.matches;
    intro.classList.toggle("is-pinned", pinned);
    // the circle lives on the stage (desktop) or on the photo's bottom edge (phones)
    (pinned ? stage : portrait).appendChild(portal);
    if (pinned) {
      io.disconnect();
      stopPlay(); // scroll drives it now
      step = -2;
      lastGeo = "";
      setStageH();
      frame(); // place the photo right away, no flash at 0,0
    } else {
      // back to normal flow
      portrait.removeAttribute("style");
      copy.removeAttribute("style");
      photo.classList.remove("is-gap");
      intro.classList.remove("is-done");
      bars.forEach((b) => b.style.removeProperty("--fill"));
      intro.classList.remove("is-opening", "is-open");
      stage.style.clipPath = "";
      disc.removeAttribute("style");
      if (work) work.style.transform = "";
      lastShift = 0;
      lastGeo = "";
      if (!played) { showStep(-1); setPortal(false); }
      if (!reduceMQ.matches) io.observe(photo);
    }
  };
  showStep(-1);
  apply();
  window.addEventListener("scroll", () => {
    if (PIN_MQ.matches) onScroll();
    else if (!played && !reduceMQ.matches) { io.disconnect(); io.observe(photo); } // re-check once scrolling starts
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  new ResizeObserver(() => { if (PIN_MQ.matches) { setStageH(); onScroll(); } }).observe(stage);
  PIN_MQ.addEventListener("change", apply);
}

/* ---------- text that lights up as you read ----------
   Each [data-light] block is split into words. As the block moves up the
   screen, its words go from pale grey to ink, one after another, so the
   reading pace follows the scroll. Anything above the reading line is fully
   lit, so text is never left pale where you'd actually read it.
   Reduced motion: plain text, fully lit. */
function initLightText() {
  const blocks = [...document.querySelectorAll("[data-light]")];
  if (!blocks.length || reduceMQ.matches) return;

  const items = blocks.map((el) => {
    // wrap every word in a span, keeping <strong> etc. intact
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const w = document.createElement("span");
        w.className = "lw";
        w.textContent = part;
        frag.appendChild(w);
      });
      node.replaceWith(frag);
    });
    el.classList.add("is-light");
    return { el, words: [...el.querySelectorAll(".lw")], last: -1 };
  });

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const start = vh * 0.92; // block top enters here: first word starts lighting
    const end = vh * 0.5;    // block bottom reaches here: last word fully lit
    items.forEach((it) => {
      const r = it.el.getBoundingClientRect();
      const p = clamp01((start - r.top) / (start - end + r.height));
      const lit = p * it.words.length; // e.g. 7.4 → 7 words lit, the 8th 40%
      if (Math.abs(lit - it.last) < 0.01) return;
      it.last = lit;
      it.words.forEach((w, i) => {
        const v = clamp01(lit - i);
        w.style.setProperty("--lit", v === 1 ? "1" : v.toFixed(2));
      });
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

/* ---------- About: photo stack you can shuffle ----------
   Click / tap the pile, swipe or drag the top photo sideways, or press
   Enter / Space: the top photo flies off and slides to the back. */
function initPhotoStack() {
  const stack = document.querySelector("[data-stack]");
  if (!stack) return;
  const cards = [...stack.querySelectorAll(".stack-card")];
  const tilts = ["-3deg", "4deg", "-6deg", "7deg", "-2deg"];
  let order = cards.map((_, i) => i); // order[0] = top card
  let busy = false;

  const layout = () => {
    order.forEach((cardIndex, rank) => {
      const c = cards[cardIndex];
      c.style.setProperty("--r", rank);
      c.style.setProperty("--rot", tilts[rank % tilts.length]);
      c.classList.toggle("is-top", rank === 0);
      c.setAttribute("aria-hidden", rank === 0 ? "false" : "true");
    });
  };
  layout();

  const next = (dir = 1) => {
    if (busy) return;
    busy = true;
    const top = cards[order[0]];
    top.style.setProperty("--fly", dir);
    top.classList.add("is-leaving");
    setTimeout(() => {
      top.classList.remove("is-leaving");
      top.style.setProperty("--dx", "0px");
      top.style.setProperty("--drot", "0deg");
      order = [...order.slice(1), order[0]]; // top goes to the back
      layout();
      busy = false;
    }, reduceMQ.matches ? 0 : 320);
  };

  // drag / swipe the top card sideways
  let startX = null, dx = 0, moved = false;
  stack.addEventListener("pointerdown", (e) => {
    startX = e.clientX; dx = 0; moved = false;
    cards[order[0]].classList.add("is-dragging");
  });
  stack.addEventListener("pointermove", (e) => {
    if (startX === null) return;
    dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    cards[order[0]].style.setProperty("--dx", `${dx}px`);
    cards[order[0]].style.setProperty("--drot", `${(dx / 20).toFixed(2)}deg`);
  });
  const end = () => {
    if (startX === null) return;
    const top = cards[order[0]];
    top.classList.remove("is-dragging");
    if (Math.abs(dx) > 70) next(Math.sign(dx));
    else { top.style.setProperty("--dx", "0px"); top.style.setProperty("--drot", "0deg"); }
    startX = null;
  };
  stack.addEventListener("pointerup", end);
  stack.addEventListener("pointercancel", end);
  stack.addEventListener("pointerleave", end);
  // a plain click/tap (no drag) shuffles too
  stack.addEventListener("click", () => { if (!moved) next(1); moved = false; });
  stack.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(1); }
    if (e.key === "ArrowRight") next(1);
    if (e.key === "ArrowLeft") next(-1);
  });
}

/* ---------- cute pointer effects (mouse / trackpad only) ---------- */
const finePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMQ.matches;

// Project cards: spotlight follows the cursor, thumbnail tilts toward it
function initCardEffects() {
  document.querySelectorAll("[data-card]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (!finePointer()) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--ty", `${((px - 0.5) * 8).toFixed(2)}deg`);
      card.style.setProperty("--tx", `${((0.5 - py) * 6).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tx", "0deg");
      card.style.setProperty("--ty", "0deg");
    });
  });
}

// A "View case study →" label that follows the cursor over project cards
function initCursor() {
  if (!finePointer()) return;
  const dot = document.createElement("div");
  dot.className = "cursor";
  dot.setAttribute("aria-hidden", "true");
  dot.innerHTML = '<span class="cursor__label"></span>';
  document.body.appendChild(dot);
  const label = dot.firstElementChild;
  let x = -100, y = -100, cx = x, cy = y;
  const loop = () => {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX;
    y = e.clientY;
    // only appears over project cards, as a "View case study" label
    const card = e.target.closest("[data-cursor]");
    dot.classList.toggle("is-visible", !!card);
    dot.classList.toggle("is-card", !!card);
    if (card) label.textContent = `${card.dataset.cursor} →`;
  }, { passive: true });
  document.addEventListener("pointerleave", () => dot.classList.remove("is-visible"));
}

// Buttons lean a few pixels toward the cursor
function initMagnetic() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      if (!finePointer()) return;
      const r = btn.getBoundingClientRect();
      const clamp = (v) => Math.max(-6, Math.min(6, v)).toFixed(1);
      btn.style.setProperty("--mag-x", `${clamp((e.clientX - r.left - r.width / 2) * 0.18)}px`);
      btn.style.setProperty("--mag-y", `${clamp((e.clientY - r.top - r.height / 2) * 0.25)}px`);
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--mag-x", "0px");
      btn.style.setProperty("--mag-y", "0px");
    });
  });
}

/* ---------- stacking featured cards ---------- */
function initStack() {
  const items = [...document.querySelectorAll(".stack__item")];
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    if (reduceMQ.matches) return;
    items.forEach((item, idx) => {
      const card = item.firstElementChild;
      const next = items[idx + 1];
      if (!next) { card.style.setProperty("--cover", "0"); return; }
      const a = item.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      // how much of this card the next one has slid over (0 → 1)
      const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
      card.style.setProperty("--cover", p.toFixed(3));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

/* ---------- timeline rail fill ---------- */
function initTimeline() {
  const wrap = document.querySelector(".timeline");
  const fill = document.querySelector(".timeline__fill");
  if (!wrap || !fill) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = wrap.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
    fill.style.transform = `scaleY(${p})`;
    wrap.querySelectorAll(".timeline__item").forEach((item) => {
      const ir = item.getBoundingClientRect();
      item.classList.toggle("is-reached", ir.top < vh * 0.6);
    });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- expand/collapse journey details ---------- */
function initDetails() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-details]");
    if (!btn) return;
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    panel.dataset.open = String(open);
    btn.querySelector("[data-label]").textContent = open ? "Show less" : "What I did";
  });
}

/* ---------- boot ---------- */
render();
applyStagger();
initReveal();
initWords();
initIntro();
initLightText();
initPhotoStack();
initCardEffects();
initCursor();
initMagnetic();
initStack();
initTimeline();
initDetails();
initRouter(SECTION_IDS);
trackActiveSection(SECTION_IDS);
document.documentElement.classList.add("is-ready");
