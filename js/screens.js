// Homepage sections. Each is a factory returning an HTML string,
// composed from components.js builders and data.js content.
import * as C from "./components.js";
import { icon } from "./icons.js";

const { esc, rich } = C;

/* ---------- 1. Intro: hero + skills, as one scroll-driven stage ----------
   On load only the cycling words move. Scrolling pins the stage: the copy
   fades, the photo grows, the process modes play with the scroll, then a
   circle appears and opens like a window onto Featured work (app.js). */
export function introSection(data) {
  return `
  <div class="intro" data-intro>
    <div class="intro__stage">
      ${heroSection(data)}
      ${skillsStrip(data)}
      <!-- desktop finale: a big "Selected work." whose full stop is a violet dot; scrolling
           grows the dot over the screen, then it fades onto Featured work (app.js) -->
      <a class="intro__finale" href="#work" tabindex="-1" data-finale>
        <span class="intro__big"><span class="intro__line">Selected</span><span class="intro__line">work<span class="intro__dot" data-dot></span></span></span>
        <span class="intro__sub">${data.featured.length} case studies, from first research to shipped screens.</span>
      </a>
      <!-- phones: a small round peek at the first project, in the photo's corner -->
      <a class="intro__portal" href="#work" tabindex="-1" data-portal>
        <span class="intro__peek" style="background-image:url('${esc(data.featured[0].image)}')" aria-hidden="true"></span>
        <span class="intro__label">Selected work ${icon("arrowDown", { size: 16 })}</span>
      </a>
    </div>
    <span class="intro__disc" aria-hidden="true"></span>
  </div>`;
}

/* ---------- 1a. Hero ---------- */
export function heroSection({ profile, hero }) {
  const spoken = `${hero.lead} ${hero.words.map((w) => w.replace(/\.$/, "")).join(", ").replace(/, ([^,]*)$/, " and $1")}.`;
  return `
  <section class="hero section" id="home" aria-labelledby="hero-title">
    <div class="container hero__grid">
      <div class="hero__copy">
        <div class="hero__intro" data-reveal>
          ${C.pill(profile.role, { dot: true, className: "pill--role" })}
          <p class="hero__greeting">${esc(hero.greeting)}</p>
        </div>
        <h1 class="hero__title" id="hero-title" data-reveal data-i="1">
          <span class="visually-hidden">${esc(spoken)}</span>
          <span aria-hidden="true">
            <span class="hero__lead">${esc(hero.lead)}</span>
            <span class="words">
              ${hero.words.map((w, i) => `<span class="words__item${i === 0 ? " is-active" : ""}">${esc(w)}</span>`).join("")}
            </span>
          </span>
        </h1>
        <p class="hero__sub" data-reveal data-i="2">${rich(hero.sub)}</p>
        <div class="hero__ctas" data-reveal data-i="3">
          ${C.button({ label: hero.ctaPrimary.label, href: hero.ctaPrimary.href, iconName: "arrowDown" })}
          ${C.button({ label: hero.ctaSecondary.label, href: hero.ctaSecondary.href, variant: "ghost" })}
          ${C.button({ label: "LinkedIn", href: profile.linkedin, variant: "ghost", iconLeft: "linkedin" })}
          ${C.button({ label: "See my resume", href: profile.resume, variant: "ghost", iconLeft: "file", attrs: 'target="_blank" rel="noopener"' })}
        </div>
      </div>

      <div class="hero__visual" data-reveal="pop" data-i="2">
        <!-- Still on load. On scroll it grows and plays my process: thinking → researching → sketching → insights -->
        <figure class="portrait">
          <div class="portrait__photo" data-mode="rest">
            ${["thinking", "sketching", "insights"].map((m, i) => `<img class="portrait__shot portrait__shot--${m}" src="${esc(profile.modePhotos[m])}" alt="${i === 0 ? esc(profile.photoAlt) : ""}" width="1537" height="1023" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`).join("")}
            <!-- story-style progress bars: one per step -->
            <span class="portrait__bars" aria-hidden="true"><i data-step="thinking"></i><i data-step="researching"></i><i data-step="sketching"></i><i data-step="insights"></i></span>
            <span class="portrait__think" aria-hidden="true">but why?<span class="portrait__dots"><i></i><i></i><i></i></span></span>
            <!-- research: affinity-map sticky notes -->
            <span class="portrait__sticky portrait__sticky--a" aria-hidden="true">field visits</span>
            <span class="portrait__sticky portrait__sticky--b" aria-hidden="true">user interviews</span>
            <span class="portrait__sticky portrait__sticky--c" aria-hidden="true">surveys</span>
            <svg class="portrait__sketch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <rect x="6" y="10" width="34" height="22" rx="3"/>
              <path d="M10 17h22M10 23h16"/>
              <rect x="62" y="52" width="32" height="26" rx="3"/>
              <path d="M66 59h20M66 65h14M66 72h9"/>
              <path d="M44 22c10-2 16 4 18 12"/>
              <path d="M58 31l4 4 3-5"/>
            </svg>
            <span class="portrait__insight portrait__insight--a" aria-hidden="true">paper slowed up to 80% of ward work</span>
            <span class="portrait__insight portrait__insight--b" aria-hidden="true">IPO risks hid in a 400-page doc</span>
            <!-- caption strip: says what is happening -->
            <span class="portrait__caption" aria-hidden="true">
              <span class="portrait__step" data-step-no>01</span>
              <span><span class="portrait__step-name" data-mode-label>Thinking</span><span class="portrait__step-line" data-mode-line>Asking why, first</span></span>
            </span>
          </div>
        </figure>
      </div>
    </div>
  </section>`;
}

/* ---------- 2. Skills marquee ---------- */
export const skillsStrip = ({ skills }) => `
  <section class="skills" aria-label="What I do">
    ${C.marquee(skills)}
  </section>`;

/* ---------- 3. Work ---------- */
export function workSection({ featured }) {
  return `
  <section class="section work" id="work" aria-labelledby="work-title">
    <div class="container">
      ${C.sectionHead({
        eyebrow: "Featured work",
        title: "Problems I've **loved** solving",
        id: "work",
        note: "things I've built",
      })}
      <ol class="stack" role="list">
        ${featured.map((p, i) => C.featuredCard(p, i, featured.length)).join("")}
      </ol>
    </div>
  </section>`;
}

/* ---------- 3b. Prototypes I've built: cards like "Always learning" ---------- */
export function buildsSection({ builds }) {
  return `
  <section class="section builds" id="builds" aria-labelledby="builds-title">
    <div class="container">
      ${C.sectionHead({ eyebrow: "Built with AI", title: "Prototypes I've **built**", id: "builds", note: "vibe-coded!" })}
      <ul class="deck deck--builds" role="list" aria-label="Prototypes I've built">
        ${builds.map((b, i) => `
        <li class="deck__item" data-reveal data-i="${i}">
          <a class="learn-card build-mini tint-${b.tint}" href="${esc(b.url)}" target="_blank" rel="noopener" aria-label="${esc(b.title)}, opens the live prototype in a new tab">
            <div class="learn-card__top">
              <span class="learn-card__org">${esc(b.label)}</span>
              <span class="learn-card__no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
            </div>
            <div class="build-mini__thumb"><img src="${esc(b.thumb)}" alt="" width="2000" height="1500" loading="lazy" decoding="async"></div>
            <h3 class="learn-card__title">${esc(b.title)}</h3>
            <p class="learn-card__meta">${rich(b.sub)}</p>
            <p class="learn-card__date build-mini__link">Open prototype ${icon("arrowUpRight", { size: 14 })}</p>
          </a>
        </li>`).join("")}
      </ul>
    </div>
  </section>`;
}

/* ---------- 4. About: photo stack beside the story ---------- */
export function aboutSection({ about, offScreen }) {
  return `
  <section class="section about" id="about" aria-labelledby="about-title">
    <div class="container about__grid">
      <div class="about__media" data-reveal="pop">
        <!-- a movable stack of my photos: click, tap, swipe or press Enter to shuffle -->
        <div class="photo-stack" data-stack tabindex="0" role="button" aria-label="Photos by Ria. Press to see the next one.">
          ${offScreen.photos.map((ph, i) => `
            <figure class="stack-card tint-${ph.tint}" data-card-i="${i}">
              <div class="stack-card__img"><img${ph.focus ? ` class="focus-${ph.focus}"` : ""} src="${esc(ph.src)}" alt="${esc(ph.alt)}" width="600" height="600" loading="lazy" decoding="async" draggable="false"></div>
              <figcaption>${esc(ph.caption)}</figcaption>
            </figure>`).join("")}
        </div>
        <p class="photo-stack__hint" aria-hidden="true">${C.script("tap or swipe to shuffle", { className: "script--hint" })}</p>
      </div>
      <div class="about__copy">
        <header class="section-head" data-reveal>
          <h2 class="section-title" id="about-title">${esc(about.heading)}</h2>
        </header>
        <!-- data-light: words light up one by one as you scroll (app.js) -->
        <p class="about__lead" data-light>${esc(about.lead)}</p>
        ${about.paras.map((p) => `<p class="about__para" data-light>${rich(p)}</p>`).join("")}
        <p class="about__sign" data-reveal data-i="3">${C.script("— Ria", { className: "script--sign" })}</p>
        <div class="about__hobbies" data-reveal data-i="4">
          <p class="about__hobbies-label">Off-duty</p>
          <ul class="hobbies" role="list" aria-label="Hobbies">
            ${offScreen.hobbies.map(C.hobbyChip).join("")}
          </ul>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- 5. Journey ---------- */
export function journeySection({ journey, learning }) {
  return `
  <section class="section journey" id="journey" aria-labelledby="journey-title">
    <div class="container">
      ${C.sectionHead({
        eyebrow: "Experience",
        title: "My journey so far",
        id: "journey",
        aside: `<p class="section-head__aside" data-reveal data-i="1"><strong>3 roles</strong> across <strong>SaaS, healthcare</strong> and <strong>e-commerce</strong>.</p>`,
      })}
      <div class="timeline">
        <span class="timeline__rail" aria-hidden="true"><span class="timeline__fill"></span></span>
        <ol class="timeline__list" role="list">
          ${journey.map(C.timelineItem).join("")}
        </ol>
      </div>
    </div>

    <div class="container">
      <div class="learning">
        <div class="learning__head" data-reveal>
          <h3 class="learning__title">Always learning</h3>
          <p class="learning__hint">Courses I've taken alongside work</p>
        </div>
        <ul class="courses" role="list" aria-label="Courses and certifications">
          ${learning.map(C.course).join("")}
        </ul>
      </div>
    </div>
  </section>`;
}

/* ---------- 6. Contact ---------- */
export function contactSection({ contact, profile }) {
  return `
  <section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="container">
      <div class="contact__card" data-reveal="pop">
        <p class="eyebrow">${esc(contact.eyebrow)}</p>
        <h2 class="contact__title" id="contact-title">${esc(contact.heading)}</h2>
        ${C.script("always up for a chat over chai", { className: "script--contact" })}
        ${contact.sub ? `<p class="contact__sub">${rich(contact.sub)}</p>` : ""}
        <div class="contact__actions">
          ${C.button({ label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, variant: "ghost", iconLeft: "phone" })}
          ${C.button({ label: profile.email, href: `mailto:${profile.email}`, variant: "ghost", iconLeft: "mail" })}
          ${C.button({ label: "LinkedIn", href: profile.linkedin, variant: "ghost", iconLeft: "linkedin" })}
        </div>
      </div>
    </div>
  </section>`;
}

export const footer = ({ profile }) => `
  <div class="container footer__inner">
    <p>© ${new Date().getFullYear()} ${esc(profile.name)}. Designed & built by me, fuelled by chai and good books.</p>
    <a class="footer__top" href="#home">Back to top ${icon("arrowRight", { size: 16, className: "footer__top-icon" })}</a>
  </div>`;

