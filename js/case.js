// Case study page: case.html?p=<slug>
// The study itself is the exact Figma design, exported as section images
// (js/case-images.js). This file adds the coded bits around it: a top bar
// with a back link and a "View other projects" row.
import { featured, profile } from "./data.js";
import { caseImages } from "./case-images.js";
import { icon } from "./icons.js";
import { esc, tagList } from "./components.js";

// Videos placed over the Figma images, in Figma pixels inside their section
// (pages are 1440 wide). Figma can't export video, so drop the file at `src`;
// until it exists, the static frame from Figma shows instead.
const VIDEOS = {
  groww: [
    { section: "Final design", x: 461, y: 3590, w: 518, h: 1048, bg: "#f8f8f8", pad: "19% 0", src: "assets/case/groww/prototype.mp4", label: "Groww prototype walkthrough",
      // small heading in the empty space above the phone, styled like the study's sub-headings
      heading: { x: 160, y: 3572, w: 1120, title: "Prototype walkthrough", text: "From the Stocks home to an IPO and its financials, in one flow." } },
  ],
  // untrail: the real vibe-coded prototype, live and clickable inside the phone, so it
  // always shows the latest version (no recording to redo when the prototype changes)
  untrail: [
    { section: "Prototype video", x: 509, y: 369, w: 422, h: 894, bg: "#03201b",
      embed: "https://riarastogi0211-cell.github.io/Untrail-Final/", label: "untrail live prototype",
      link: { y: 1290, text: "Tap through it here, or open it full screen" } },
  ],
};

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const params = new URLSearchParams(location.search);
const slug = params.get("p");
const idx = featured.findIndex((f) => f.id === slug);
const main = document.getElementById("main");
const bar = document.getElementById("case-bar");

if (idx === -1 || !caseImages[slug]) {
  location.replace("index.html#work");
} else {
  // the other projects, starting with the one after this
  const others = [...featured.slice(idx + 1), ...featured.slice(0, idx)];
  render(featured[idx], others);
}

function render(p, others) {
  document.title = `${p.client}: ${p.title} | ${profile.name}`;

  // Footer section of the Figma file repeats old site links, so leave it out.
  const sections = caseImages[slug]
    .filter((s) => !/^footer$/i.test(s.title))
    .map((s, i) => ({ ...s, id: s.title ? `ch-${slugify(s.title)}` : `ch-${i + 1}` }));
  bar.innerHTML = `
    <div class="case-bar__row">
      <a class="case-back" href="index.html#work" aria-label="Back to all work">
        <span class="case-back__icon">${icon("arrowRight", { size: 18 })}</span>
        <span>All work</span>
      </a>
      <p class="case-bar__name">${esc(p.client)}</p>
    </div>`;

  let n = 0;
  const body = sections.map((s) => `
    <section class="case-sec" id="${s.id}" aria-label="${esc(s.title || `${p.client}, part ${s.id.slice(3)}`)}">
      ${s.images.map((im) => {
        const first = n++ === 0;
        return `<img src="${esc(im.src)}" width="${im.w}" height="${im.h}" alt="${esc(`${p.client}: ${s.title || "case study"}`)}"
          loading="${first ? "eager" : "lazy"}" decoding="async"${first ? ' fetchpriority="high"' : ""}>`;
      }).join("")}
    </section>`).join("");

  main.innerHTML = `
    <div class="visually-hidden">
      <h1>${esc(p.title)}</h1>
      ${tagList(p.tags)}
    </div>
    <div class="case-doc">${body}</div>
    <aside class="case-next" aria-labelledby="others-title">
      <h2 class="case-next__head" id="others-title">View other projects</h2>
      <ul class="others" role="list">
        ${others.map((o) => `
        <li>
          <a class="other-card" href="case.html?p=${esc(o.id)}">
            <span class="other-card__media"><img src="${esc(o.image)}" alt="" width="1120" height="840" loading="lazy" decoding="async"></span>
            <span class="other-card__client">${esc(o.client)}</span>
            <span class="other-card__title">${esc(o.title)}</span>
          </a>
        </li>`).join("")}
      </ul>
      <a class="case-back case-back--foot" href="index.html#work">
        <span class="case-back__icon">${icon("arrowRight", { size: 18 })}</span><span>Back to all work</span>
      </a>
    </aside>`;
  main.removeAttribute("aria-busy");

  initProgress();
  initVideos(sections);
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

function initProgress() {
  const el = document.getElementById("progress");
  if (!el) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    el.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

// A live prototype in a phone frame. The page inside always gets a fixed phone-sized
// viewport (402px wide, like an iPhone) and is scaled to the frame, so it looks the
// same at every page width.
function embedPrototype(v, slot, sec, H) {
  const PHONE_W = 402;
  slot.classList.add("case-video--live");
  slot.innerHTML = `
    <div class="case-phone">
      <div class="case-phone__screen">
        <div class="case-phone__bar" aria-hidden="true"><span>9:41</span><i></i></div>
        <iframe src="${esc(v.embed)}" title="${esc(v.label)}" loading="lazy"></iframe>
      </div>
    </div>`;
  sec.appendChild(slot);
  const screen = slot.querySelector(".case-phone__screen");
  const frame = slot.querySelector("iframe");
  const bar = slot.querySelector(".case-phone__bar");
  const fit = () => {
    const k = screen.clientWidth / PHONE_W;
    if (!k) return;
    frame.style.width = `${PHONE_W}px`;
    frame.style.height = `${(screen.clientHeight - bar.offsetHeight) / k}px`;
    frame.style.transform = `scale(${k})`;
  };
  new ResizeObserver(fit).observe(screen);
  fit();
  if (v.link) {
    const a = document.createElement("a");
    a.className = "case-live-link";
    a.href = v.embed;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = `${esc(v.link.text)} <span aria-hidden="true">↗</span>`;
    a.style.setProperty("--y", `${(v.link.y / H) * 100}%`); // Figma px in the section
    sec.appendChild(a);
  }
}

// Lay each video exactly over its spot in the Figma image, as percentages so it
// scales with the page. Plays muted on loop while on screen; tap for controls.
async function initVideos(sections) {
  for (const v of VIDEOS[slug] || []) {
    const sec = sections.find((s) => s.title === v.section);
    const el = sec && document.getElementById(sec.id);
    if (!el) continue;
    const ok = v.embed || await fetch(v.src, { method: "HEAD" }).then((r) => r.ok).catch(() => false);
    if (!ok) continue;
    const H = sec.images.reduce((sum, im) => sum + im.h, 0);
    const W = sec.images[0].w;
    // slot = the Figma rect (hides the still frame); the video sits inside it
    const slot = document.createElement("div");
    slot.className = "case-video";
    slot.style.setProperty("--x", `${(v.x / W) * 100}%`);
    slot.style.setProperty("--y", `${(v.y / H) * 100}%`);
    slot.style.setProperty("--w", `${(v.w / W) * 100}%`);
    slot.style.setProperty("--ar", `${v.w} / ${v.h}`);
    if (v.bg) slot.style.setProperty("--bg", v.bg); // the page colour around the frame
    if (v.pad) slot.style.setProperty("--pad", v.pad); // shrinks the phone inside the slot
    if (v.embed) {
      embedPrototype(v, slot, el, H);
      continue;
    }
    const video = document.createElement("video");
    Object.assign(video, { src: v.src, muted: true, loop: true, playsInline: true, preload: "metadata" });
    video.setAttribute("aria-label", v.label);
    video.addEventListener("click", () => { video.controls = true; });
    slot.appendChild(video);
    el.appendChild(slot);
    if (v.heading) {
      const h = v.heading;
      const head = document.createElement("div");
      head.className = "case-vhead";
      head.innerHTML = `<h2 class="case-vhead__title">${esc(h.title)}</h2><p class="case-vhead__text">${esc(h.text)}</p>`;
      head.style.setProperty("--x", `${(h.x / W) * 100}%`);
      head.style.setProperty("--y", `${(h.y / H) * 100}%`);
      head.style.setProperty("--w", `${(h.w / W) * 100}%`);
      el.appendChild(head);
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { video.controls = true; continue; }
    new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.25 }).observe(video);
  }
}
