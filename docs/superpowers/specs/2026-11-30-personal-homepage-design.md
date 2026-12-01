# Personal Academic Homepage — Design Spec

- **Date:** 2026-11-30
- **Owner:** Hao Xin (辛浩), GitHub `Zinc-30`
- **Status:** Approved (design reviewed in conversation)

> **Revision 2 (2026-11-30):** After reviewing
> `ysunbp.github.io`, `ysymyth.github.io`, `eric-xw.github.io`, and
> `heathersherry.github.io`, the visual direction was simplified. The final page
> uses a 980 px single column, 15.5 px body text, 40/24 px serif headings, a
> 165 px portrait on the left, and no chart, cards, sticky header, or dark footer.
> Copy was cut roughly in half; four projects and eight selected publications are
> shown. See `docs/DESIGN.md` for the implemented system. Sections 4–6 below
> describe the superseded first design and are retained as history.

> **Revision 3 (2026-11-30, after content review):** The separate About section
> was merged into the intro because it repeated the biography; the Program
> Committee and reviewer lines became one Academic Service entry; body text rose
> to 16 px and headings to 42/26 px; small line icons were added to section
> headings; projects moved to a 2 × 2 grid; the email is displayed as
> `hxinaa [at] cse [dot] ust [dot] hk` and copies on click; and the photo caption
> was expanded. `docs/DESIGN.md` is the current source of truth.

> **Revision 4:** Content column narrowed to 900 px and text caps widened so the
> page reads as centred; the bio is split one sentence per line; “now in
> Guangzhou” was removed from the photo note; Projects returned to a
> single-column list; the portrait was replaced with the provided 674×900 photo.

> **Revision 5 (2026-12-01):** Published from the user-site repository
> `Zinc-30/Zinc-30.github.io` at https://zinc-30.github.io/. The old 2012–2017
> Jekyll blog is preserved in the `blog-archive` branch and the `blog-2017` tag.

> **Revision 6:** Removed city names from the experience entries; added the
> Tencent Qingyun Plan (top technical talent) to awards.

> **Revision 7 (2026-12-01, post-publication review):** Sanitized the public
> docs, corrected the WeChat project to a Gaokao application assistant, softened
> the KDD Cup wording to “basis of”, darkened secondary text to pass AA contrast,
> fixed landmark/ARIA/tap-target issues, stripped photo metadata, and added an
> Abacus visitor counter. The Tencent work email was removed from the new
> commit history; the old blog archive refs were kept.

> **Revision 8 (2026-12-01):** Publishing switched from branch-root legacy
> builds to a GitHub Actions workflow that deploys only `index.html`,
> `.nojekyll`, and `assets/`, so `docs/` and `README.md` are no longer served
> on the website. The `blog-archive` branch and `blog-2017` tag were removed
> from GitHub (local branch/tag, clone, and bundle kept). The public Abacus
> counter was removed; visitor statistics move to private Umami Cloud
> analytics, wired in once the website ID is registered.

## 1. Goal

Build a bilingual (EN/ZH), academic-style personal homepage that presents Hao Xin's
research, publications, industry work, awards, and service. It must run as a plain
static site and deploy directly to GitHub Pages.

Success criteria:

- Looks polished at desktop and mobile widths.
- EN/ZH toggle works across all copy and persists across visits.
- All publication/project/award facts trace to private CV materials and Google
  Scholar, and use public-safe wording.
- Local preview works by opening `index.html` or running a static server; no build step.
- Ready to publish from the `master` branch root on GitHub Pages.

## 2. Non-goals

- No backend, CMS, analytics, comments, or contact form.
- No dark mode in v1.
- No external font/CDN dependency (mainland China access + offline preview).
- No fabricated citation counts, links, or metrics.

## 3. Content model

Single page with these sections:

1. Sticky header: name, section nav, EN/中 toggle.
2. Hero: name, affiliation line, one-sentence research statement, external links
   (Google Scholar, GitHub, Email), portrait.
3. Metrics strip: 785 citations, h-index 9, 10+ CCF-A, 2 patents
   (source: Google Scholar, Nov 2026).
4. About: PhD research + current Tencent WeChat Search work; interest tags.
5. News: 5–6 dated highlights.
6. Publications: 8 selected entries + expandable full list (18 entries), patents.
7. Projects: four public-safe entries (Meta CRAG, WeChat Gaokao application
   assistant, RGC RIF product KB, quantitative investment KB).
8. Experience: Tencent, HKUST PhD, Tencent internship, ZJU BSc.
9. Awards & Academic Service.
10. Footer: copyright only.

Sources of truth:

- `docs/CONTENT.md` — all bilingual copy and data.
- Private CV and application materials (not published).
- Google Scholar profile `R2ShoB8AAAAJ` (metrics, venue, citation counts).

Data decisions:

- Citation count: 785 (live Scholar), not 696 (an older private snapshot).
- Paper count: "10+ CCF-A" to stay consistent with 2025 additions.
- PhD period: 2016.09–2024.10 (degree awarded 2024-10-05).
- Industry descriptions use public-safe language; no internal DAU/revenue figures.
- Photo: provided 674×900 (3:4) portrait, replaceable by overwriting
  `assets/img/portrait.jpg`.

## 4. Architecture

Zero-build static site:

```
index.html
assets/css/style.css
assets/js/main.js
assets/img/portrait.jpg
docs/CONTENT.md
docs/DESIGN.md
.nojekyll
README.md
```

- Bilingual markup: paired `<span class="en">…</span><span class="zh">…</span>`
  (or block-level equivalents) inside every text node. CSS hides the inactive
  language via `html[lang="en"] .zh { display:none }` and vice versa.
- `main.js` responsibilities:
  - Read/write language preference in `localStorage` (`hx-lang-v2`), default `en`.
  - Update `<html lang>` and `<title>`.
  - Toggle the "show all publications" disclosure.
  - Section nav active state + scroll-reveal via `IntersectionObserver`
    (respect `prefers-reduced-motion`).
  - Copy email to clipboard on click with graceful fallback.
- No JS required for content to be readable; without JS the page shows English.

## 5. Visual system

- Palette: warm paper `#F7F5F0`, ink `#161616`, muted ink `#4A4A46`,
  rule `#D8D3C8`, Oxford blue `#1F4E79`, amber `#A9661A`.
- Type: serif display stack (`Iowan Old Style`, Palatino, Georgia, Songti SC,
  Noto Serif SC); system sans body stack; mono for year/metric labels.
- Editorial grid: 1120px max width, section header in a 220px + 1fr split,
  publications with a year gutter.
- Components: hairline separators, small-caps eyebrow labels, venue badges,
  first-author star, best-paper badge, card grid for projects, dark footer.
- Motion: subtle 12px fade-up on scroll; disabled under reduced motion.
- Responsive: two-column hero ≥ 900px; single column below; nav horizontally
  scrollable on small screens.
- Print: hide nav/links chrome, expand full publication list, black on white.

## 6. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Scholar photo is low-res | Display at ≤240px wide; document replacement path |
| Chinese/English copy drift | Keep both languages adjacent in markup and mirrored in `docs/CONTENT.md` |
| Google Scholar numbers change | Label metrics "as of Nov 2026"; single place to update |
| Public disclosure of internal work | Use capability-level descriptions, no internal metrics |
| GitHub Pages caching | `.nojekyll`, relative asset paths |

## 7. Verification

- Serve locally (`python3 -m http.server`) and check:
  - EN/ZH toggle on every section, persistence after reload.
  - Nav anchors, external links, mailto.
  - 1440px, 1024px, 768px, 390px widths.
  - "Show all publications" toggle; print preview.
  - No console errors; all assets load.
- `python3 -m http.server` is enough; no test suite for a static page.

## 8. Deployment (after local approval)

1. `git init` and commit.
2. `gh repo create Zinc-30/personal_website --public --source . --push`.
3. Settings → Pages → Deploy from branch `main` / root.
4. Optional: rename repo to `zinc-30.github.io` for the root URL.
