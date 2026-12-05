// DOM builders for every reusable UI piece.
// Each returns an HTML string (composed by screens.js) or an Element.
import { icon } from "./icons.js";

/* ---------- helpers ---------- */
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

/** Escapes, then turns **word** into <strong> and ==word== into a highlighter <mark>. */
export const rich = (s = "") =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/==(.+?)==/g, '<mark class="mark">$1</mark>');

/** HTML string → DocumentFragment */
export function frag(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content;
}

const isExternal = (href = "") => /^https?:/.test(href);
const ext = (href) => (isExternal(href) ? ' target="_blank" rel="noopener"' : "");

/* ---------- button ---------- */
export function button({ label, href, variant = "primary", iconName, iconLeft, size = "md", attrs = "" }) {
  const cls = `btn btn--${variant} btn--${size}`;
  const left = iconLeft ? icon(iconLeft, { size: 18 }) : "";
  const right = iconName ? `<span class="btn__icon">${icon(iconName, { size: 18 })}</span>` : "";
  const inner = `${left}<span>${esc(label)}</span>${right}`;
  return href
    ? `<a class="${cls}" href="${esc(href)}"${ext(href)} ${attrs}>${inner}</a>`
    : `<button type="button" class="${cls}" ${attrs}>${inner}</button>`;
}

export function iconButton({ iconName, label, href, attrs = "", className = "" }) {
  const cls = `icon-btn ${className}`;
  return href
    ? `<a class="${cls}" href="${esc(href)}"${ext(href)} aria-label="${esc(label)}" ${attrs}>${icon(iconName)}</a>`
    : `<button type="button" class="${cls}" aria-label="${esc(label)}" ${attrs}>${icon(iconName)}</button>`;
}

/* ---------- chips / tags ---------- */
export const tag = (label) => `<li class="tag${/live/i.test(label) ? " tag--live" : ""}">${esc(label)}</li>`;
export const tagList = (tags = []) =>
  `<ul class="tag-list" role="list" aria-label="Tags">${tags.slice(0, 4).map(tag).join("")}</ul>`;

export const pill = (label, { dot = false, className = "" } = {}) =>
  `<span class="pill ${className}">${dot ? '<span class="pill__dot" aria-hidden="true"></span>' : ""}${esc(label)}</span>`;

/* ---------- handwritten accent ----------
   Decorative (aria-hidden): never carries information the page needs. */
const ARROW = `<svg class="script__arrow" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 6c14 2 30 10 38 26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M34 28l8 5 2-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const script = (text, { className = "", arrow = false } = {}) =>
  `<span class="script ${className}" aria-hidden="true">${esc(text)}${arrow ? ARROW : ""}</span>`;

/* ---------- section header ---------- */
export function sectionHead({ eyebrow, title, id, align = "start", aside = "", note = "" }) {
  return `
    <header class="section-head section-head--${align}" data-reveal>
      <div>
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h2 class="section-title" id="${id}-title">${rich(title)}${note ? script(note, { className: "script--title" }) : ""}</h2>
      </div>
      ${aside}
    </header>`;
}

/* ---------- stat ---------- */
export const stat = ({ value, suffix = "", prefix = "", label }, i) => `
  <li class="stat" data-reveal data-i="${i}">
    <span class="stat__value"><span class="stat__prefix">${esc(prefix)}</span><span data-count="${value}">0</span>${esc(suffix)}</span>
    <span class="stat__label">${esc(label)}</span>
  </li>`;

/* ---------- marquee ---------- */
export function marquee(items) {
  const row = (hidden) => `
    <ul class="marquee__row" role="list" ${hidden ? 'aria-hidden="true"' : ""}>
      ${items.map((s) => `<li class="marquee__item"><span class="marquee__dot" aria-hidden="true"></span>${esc(s)}</li>`).join("")}
    </ul>`;
  return `<div class="marquee" aria-label="Skills"><div class="marquee__track">${row(false)}${row(true)}</div></div>`;
}

/* ---------- featured project card: a framed exhibit + museum placard ----------
   The thumbnail sits on a pastel mat like framed art on a gallery wall; the
   text below reads like the label beside it. */
export function featuredCard(p, i, total) {
  return `
  <li class="stack__item" data-i="${i}" data-n="${total}">
    <article class="feature-card" aria-labelledby="fc-${p.id}" data-card>
      <span class="feature-card__spot" aria-hidden="true"></span>
      <figure class="feature-card__media">
        <div class="feature-card__frame">
          <img src="${esc(p.image)}" alt="${esc(p.title)}, project preview" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" width="1120" height="840">
        </div>
      </figure>
      <div class="feature-card__body">
        <p class="feature-card__exhibit"><span>Exhibit ${esc(p.no)}</span><span aria-hidden="true">·</span><span>${esc(p.client)}</span></p>
        <h3 class="feature-card__title" id="fc-${p.id}">
          <a class="stretched" href="${esc(p.href)}"${ext(p.href)}>${esc(p.title)}</a>
        </h3>
        <p class="feature-card__sub">${rich(p.sub)}</p>
        ${tagList(p.tags)}
        <span class="link-cta" aria-hidden="true">Read case study <span class="link-cta__arrow">${icon("arrowRight", { size: 18 })}</span></span>
      </div>
    </article>
  </li>`;
}

/* ---------- compact work card ---------- */
export function workCard(p, i) {
  return `
  <li data-reveal data-i="${i}">
    <article class="work-card" aria-labelledby="wc-${p.id}">
      <figure class="work-card__media">
        <img src="${esc(p.image)}" alt="${esc(p.title)}, project preview" loading="lazy" decoding="async" width="1120" height="840">
        <span class="work-card__arrow" aria-hidden="true">${icon("arrowUpRight", { size: 20 })}</span>
      </figure>
      <div class="work-card__body">
        <p class="work-card__client">${esc(p.client)}</p>
        <h3 class="work-card__title" id="wc-${p.id}">
          <a class="stretched" href="${esc(p.href)}"${ext(p.href)}>${esc(p.title)}</a>
        </h3>
        <p class="work-card__sub">${rich(p.sub)}</p>
        ${tagList(p.tags)}
      </div>
    </article>
  </li>`;
}

/* ---------- journey / timeline ---------- */
export function timelineItem(j, i) {
  const panel = `jd-${j.id}`;
  return `
  <li class="timeline__item" data-reveal="right" data-i="${i}">
    <span class="timeline__node" aria-hidden="true"></span>
    <article class="journey-card" aria-labelledby="jt-${j.id}">
      <header class="journey-card__head">
        <img class="journey-card__logo" src="${esc(j.logo)}" alt="" width="48" height="48" loading="lazy" decoding="async">
        <div class="journey-card__who">
          <h3 class="journey-card__role" id="jt-${j.id}">${esc(j.role)}</h3>
          <p class="journey-card__company">${esc(j.company)} <span aria-hidden="true">·</span> ${esc(j.type)}</p>
        </div>
        <span class="journey-card__dates">${esc(j.dates)}</span>
      </header>
      <p class="journey-card__line">${rich(j.line)}</p>
      <div class="journey-card__details" id="${panel}" data-open="false">
        <div><ul role="list">${j.details.map((d) => `<li>${icon("tick", { size: 16 })}<span>${rich(d)}</span></li>`).join("")}</ul></div>
      </div>
      <button type="button" class="journey-card__toggle" aria-expanded="false" aria-controls="${panel}" data-toggle-details>
        <span data-label>What I did</span>${icon("chevronDown", { size: 18 })}
      </button>
    </article>
  </li>`;
}

/* ---------- learning deck card (overlapping) ---------- */
export const learnCard = (l, i) => `
  <li class="deck__item" data-reveal data-i="${i}">
    <article class="learn-card tint-${l.tint}" tabindex="0" aria-labelledby="lc-${i}">
      <div class="learn-card__top">
        <span class="learn-card__org">${esc(l.org)}</span>
        <span class="learn-card__no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      </div>
      <h4 class="learn-card__title" id="lc-${i}">${esc(l.title)}</h4>
      <p class="learn-card__meta">${rich(l.note)}</p>
      <p class="learn-card__date">${esc(l.date)}</p>
    </article>
  </li>`;

/* ---------- course card (Always learning) ----------
   Scannable: what it covered (icon), who ran it, when, the outcome, and the
   skills practised. Same ink + violet system as the work cards. */
export const course = (l, i) => `
  <li class="course" data-reveal data-i="${i}">
    <div class="course__top">
      <span class="course__icon" aria-hidden="true">${icon(l.icon || "book", { size: 22 })}</span>
      <span class="course__date">${esc(l.date)}</span>
    </div>
    <p class="course__org">${esc(l.org)}</p>
    <h4 class="course__title">${esc(l.title)}</h4>
    <p class="course__note">${rich(l.note)}</p>
    ${l.skills?.length ? `<ul class="course__skills" role="list" aria-label="Skills practised">${l.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
  </li>`;

/* ---------- about bits ---------- */

export const polaroid = (ph, i) => `
  <li class="polaroid tint-${ph.tint}" data-i="${i}" data-reveal="pop">
    <figure>
      <div class="polaroid__img"><img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy" decoding="async" width="600" height="600"></div>
      <figcaption>${esc(ph.caption)}</figcaption>
    </figure>
  </li>`;

export const hobbyChip = (h, i) => `
  <li class="hobby" data-reveal data-i="${i}">${icon(h.icon, { size: 18 })}<span>${esc(h.label)}</span></li>`;

/* ---------- toast ---------- */
let toastRegion;
export function toast(message, { tone = "default", timeout = 2500 } = {}) {
  toastRegion ||= document.getElementById("toasts");
  if (!toastRegion) return;
  const el = document.createElement("div");
  el.className = `toast toast--${tone}`;
  el.innerHTML = `${icon(tone === "success" ? "check" : "sparkle", { size: 18 })}<span>${esc(message)}</span>`;
  toastRegion.appendChild(el);
  requestAnimationFrame(() => el.classList.add("is-in"));
  setTimeout(() => {
    el.classList.remove("is-in");
    el.classList.add("is-out");
    el.addEventListener("transitionend", () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 600); // fallback when motion is reduced
  }, timeout);
}
