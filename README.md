# Ria Rastogi: Portfolio

A static, fully responsive, vanilla HTML/CSS/JS homepage. No framework, no build step, no dependencies (only Plus Jakarta Sans from Google Fonts).

## Run locally

Any static server works. Pick whichever you have installed:

```bash
python3 -m http.server 8000      # then open http://localhost:8000
npx serve .                      # Node
```

Opening `index.html` straight from disk (`file://`) won't work. ES modules need a server.

## Deploy to GitHub Pages

1. Create a repo (e.g. `portfolio`) and push this folder's contents to `main`.
2. **Settings → Pages → Source:** "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Open `https://<username>.github.io/<repo>/`. It also works as a user site (`<username>.github.io`).

All paths are relative, `.nojekyll` is included, and `404.html` is a byte-for-byte copy of `index.html`, so deep links like `/#work` still boot. **After editing `index.html`, copy it to `404.html` again.**

## Editing content

**All copy lives in [`js/data.js`](js/data.js).** Change headlines, projects, tags, journey, photos and links there. Wrap a word in `**double stars**` to bold it. Colours, spacing and type live only in [`css/variables.css`](css/variables.css).

## What's built

| Section | What it does |
| --- | --- |
| Dock nav | Floating pill at the top (md+): icons, hover tooltips, subtle magnify, and the active section expands to show its label at lg+. On mobile it becomes a bottom tab bar. Includes the theme toggle. `aria-current` follows scroll. |
| Hero | "Hi, I'm Ria Rastogi". The hook "I make complex products feel…" ends with **simple / intuitive / scalable**, cycling with a slide-up animation (screen readers hear the full sentence). CTAs: See my work, Say hello, LinkedIn, See my resume. Clean portrait. |
| Skills | Infinite marquee (pauses on hover). |
| Intro story (desktop + phones) | Scrolling grows the photo into the middle; Thinking → Researching → Sketching → Insights play by themselves, each appearing then clearing. Then a huge "Selected work." whose violet full stop opens into a round window onto Featured work and grows until it fills the screen. On phones the hero scrolls normally until the photo reaches the bottom of the screen, then the same story plays there. Landscape phones and reduced motion get a still photo. |
| Featured work | 4 case studies as **stacking sticky cards**: each new card slides over the last one, which scales back. 2–3 tags, a one-line outcome metric. |
| About | Heading on the left, a two-paragraph story with bold keywords on the right. |
| When I'm not in Figma | Hobby chips plus your own photos as tilted polaroids (straighten on hover, swipe carousel on mobile). |
| Journey | Timeline whose rail fills as you scroll; nodes light up; cards slide in; "What I did" expands details so the default view stays light on text. Logos sit contained on white tiles. "Always learning" is three static course cards (icon tile, date chip, organiser, title, outcome, skills row) in the same ink + violet system as the work cards; no hover since they aren't links. Edit icon and skills in `js/data.js`. |
| Contact | Big CTA with three links only: phone (tap to call), email, LinkedIn. |
| Global | Scroll progress bar, scroll reveals, light-first theme with optional dark mode (saved in `localStorage` with an in-memory fallback), `prefers-reduced-motion` support. |

## Case studies

Each featured card opens `case.html?p=<id>` (`groww`, `janitri`, `untrail`, `petty`). The study itself is the Figma design exported as images, so it looks exactly like Figma:

- Images: `assets/case/<id>/01.jpg`, `02.jpg`… (1440px wide, JPEG, sliced per Figma section)
- Manifest: [`js/case-images.js`](js/case-images.js) lists every section title and image size.
- Coded around it ([`js/case.js`](js/case.js), [`css/case.css`](css/case.css)): back link, scroll progress, and "View other projects" cards.
- Janitri's first slice is split in two (`01a.jpg` hero + `01b.jpg`) at the hero's bottom edge.

- Videos: Figma can't export video, so the prototype videos are separate files: `assets/case/groww/prototype.mp4` (an 18s walkthrough built from the Figma "Final" screens in a phone frame, with its small heading added in `js/case.js`) and `assets/case/untrail/prototype.mp4`. Once a file is there, it plays muted on loop over its spot in the study. Until then the still frame from Figma shows (and the browser console shows a harmless 404). Keep each under ~10 MB (H.264 MP4).

To update a study: re-export the Figma frame, slice it into the same folder, and update the section list in `case-images.js`. To add one: add an item to `featured` in `data.js`, a thumbnail in `assets/photos/`, and an entry in `case-images.js` with the same id.

## Deliberate deviations from the base prompt

- **One theme: "soft pastel daylight", no toggle.** Warm cream canvas with four pastels (peach, lilac, mint, butter) used as fills, and a deep lilac (`--accent-ink`) for coloured text so everything passes WCAG AA. `prefers-color-scheme` is intentionally not used. The dock's last slot is a résumé link.
- **Top dock instead of a left sidebar at md+.** For a one-page portfolio a sidebar wastes horizontal space. The dock and the bottom tab bar share the same nav data.
- **No dialogs/sheets.** The homepage has no destructive actions, so none were needed.

## WIP / to check

- The hero portrait and a few logos are still hot-linked from wurkfolio storage. Move them into `assets/` before that account changes, then update the URLs in `data.js`.
- **Please verify** the short outcome lines I wrote: "400 pg → 1 screen" (Groww) and "5 → 1 sources" (untrail). The original copy said "DHRP"; I corrected it to **DRHP**.
- **Résumé:** the button points to `resume.pdf` next to `index.html`. Drop your PDF there, or change `profile.resume` in `data.js` to a Google Drive link.

## Assets handoff

| Where in the UI | Suggested path | Format | Target size |
| --- | --- | --- | --- |
| Hero portrait | `assets/photos/ria.jpg` | JPG / WebP | 1200 × 1500 (4:5) |
| Featured thumbnails | `assets/photos/<project-id>.jpg` | JPG / WebP | 2240 × 1680 (4:3) |
| More-work thumbnails | `assets/photos/<project-id>.jpg` | JPG / WebP | 1600 × 1100 |
| Company logos | `assets/logos/<company>.png` | PNG / SVG | 96 × 96 |
| Polaroid photos | `assets/photos/offscreen-<n>.jpg` | JPG / WebP | 800 × 800 (square) |
| Favicon | `favicon.svg` | SVG | 512 × 512 (included) |
| iOS touch icon | `apple-touch-icon.png` | PNG | 180 × 180 |
| Social preview | `assets/og.png` | PNG / JPG | 1200 × 630 |

## Responsive QA (Chromium, in-app browser)

| Width | Horizontal scroll | Touch targets ≥ 44px | Notes |
| --- | --- | --- | --- |
| 320 | None | ✅ | Bottom tab bar with 5 items plus theme toggle; cards stack image-first |
| 375 | None | ✅ | Featured card ≈ 625px tall, so stacking fits a phone screen |
| 480 | None | ✅ | |
| 768 | None | ✅ | Top dock (icons + tooltips); featured cards go 2-column |
| 1024 | None | ✅ | Hero 2-column; Journey title sticks on the left |
| 1280 | None | ✅ | |
| 1440 | None | ✅ | Hook, CTAs and stats all above the fold |
| 1920 | None | ✅ | Content capped at 1200px; gutters grow |

Not yet run: Lighthouse, and a second engine (Firefox/Safari). Do both once it's live on Pages.
