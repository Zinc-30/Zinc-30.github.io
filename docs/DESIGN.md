# Design notes

**Live:** https://zinc-30.github.io/ — published from
`Zinc-30/Zinc-30.github.io` via a GitHub Actions workflow that deploys only
`site/index.html`, `site/.nojekyll`, `site/robots.txt`, `site/sitemap.xml`, the
Google verification file, and `site/assets/` (docs and the README stay in the
repository but are not served on the website).

## Direction

A quiet academic page in the spirit of
[ysunbp.github.io](https://ysunbp.github.io/) and
[ysymyth.github.io](https://ysymyth.github.io/): white paper, a 900 px column,
16 px body text, serif headings, a 185 px portrait on the left, and small line
icons to separate sections. No cards, charts, sticky header, or dark footer.

The first version of this page was much larger and more decorative. It was
rebuilt after reviewing the four reference sites; see the revision notes in the
spec. The guiding rule is a CV-like page, not a product landing page.

## What the references use

| Site | Container | Body | Headings | Background | Stack |
|---|---|---|---|---|---|
| ysymyth | 1000 px | 18 px Helvetica | 28 px | white | hand-written CSS |
| ysunbp | 980 px | 15.5 px Inter | 42 / 24 px | `#fffefd` | hand-written CSS |
| eric-xw | ~1100 px | 16 px | 40 / 28 px | white | hand-written CSS |
| heather | sidebar + content | ~16 px | 20 px | white | hand-written CSS |

None of them use Bootstrap, Tailwind, or a JS framework. The mature academic
alternatives (al-folio, AcademicPages) are Jekyll projects with a Ruby build; for
a one-page site that is more machinery than value. This page keeps the proven
static pattern: one CSS file and a small JS file for the language toggle and the
email copy action.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FFFEFD` | page background |
| `--ink` | `#1D2430` | body text |
| `--muted` | `#4B5565` | secondary text |
| `--faint` | `#5F6878` | dates, captions (≥ 4.5:1 on paper) |
| `--rule` | `#E8E5DE` | hairline rules |
| `--rule-strong` | `#CFC9BD` | dotted email underline |
| `--accent` | `#1A5FB4` | links, venues, icons |
| `--gold` | `#9A5B12` | best-paper mark only |

Type:

- Headings: Georgia / Times New Roman → Songti SC / Noto Serif SC.
- Body: system UI sans → PingFang SC / Microsoft YaHei.
- Sizes: h1 42 px, h2 26 px, body 16 px, metadata 13.5–14.5 px. No webfonts.
- Chinese body line-height is raised to 1.75.

## Layout

- 900 px maximum width, 24 px side padding. The narrower column and wider text
  caps keep the visual mass closer to the page centre.
- 60 px top bar: name, five anchor links, EN/中文 toggle. Not sticky.
- Intro: 195 px photo column + text; portrait 185 × 247 px, with a short
  background note underneath separated by a 2 px accent rule.
- The intro carries the role, a three-sentence research statement (one sentence
  per line), the interests line, links, and the email. There is no separate About
  section — its content was merged here to avoid repeating the biography.
- Sections: one column, 26 px serif heading with a 18 px line icon and a hairline
  underneath. Body copy is capped at 780 px and lists at 820 px.
- News: date column + one-line text.
- Publications: title, authors, then venue and any first-author/best-paper mark
  on a metadata line. Citation counts and CCF ranks are deliberately omitted;
  the reference pages (e.g. eric-xw) also leave them out.
- Selected Projects: a single-column list with the date above the title, then
  one short description line.
- Experience and awards: bold label left, date right, optional description below.
- Footer: one 13 px line.

## Icons

Inline SVG symbols in one hidden sprite, referenced from each section heading:
newspaper (News), book (Publications), folder (Projects), briefcase (Experience),
award (Awards). They are 18 px, stroked in the accent colour, and hidden in print.
They are the only decoration; no icon is used in body text.

## Email

The address is displayed as `hxinaa [at] connect [dot] ust [dot] hk` rather than a
`mailto:` link, following the convention on the reference sites. This reduces
casual scraping, but it is not a guarantee: the real address is still present in
the `data-email` attribute (and in `docs/CONTENT.md`, which is not published).
Clicking the text copies the
address via the Clipboard API, with an `execCommand` fallback. A separate
`role="status"` element announces “Copied / 已复制”; the button itself keeps the
address as its text so the accessible name stays stable.

## Visitor analytics

The page displays no counter. Pageviews are collected by Umami Cloud — a
private, cookieless dashboard — through one `<script>` tag at the end of
`site/index.html` (`data-website-id`, plus `data-domains="zinc-30.github.io"` so
localhost previews are not tracked). Visitors, referrers, and countries are
visible only to the site owner at cloud.umami.is. Deleting the tag disables
analytics.

## Motion

No entrance animations, parallax, or scroll effects. Only link and button hover
states. `prefers-reduced-motion` disables smooth scrolling.

## Accessibility

- Semantic landmarks, skip link, visible focus outlines.
- Language toggle uses `aria-pressed`; the preference is stored in
  `localStorage` and applied before first paint.
- Dates use `<time datetime>`; the email copy result uses a `role="status"`.
- Contrast: ink and muted text exceed WCAG AA; `--faint` is `#5F6878` so dates and
  publication metadata also pass 4.5:1.

## Print

The print stylesheet hides the top bar, links, footer, and icons, shrinks the
portrait, keeps the email line for a printed CV, and prints the content in black
on white.

## Content budget

- Intro: name, role, three-sentence research statement, interests line, links.
- News: four dated lines.
- Publications: eight selected entries; full list links to Google Scholar.
- Projects: four entries, one description line each, in a single-column list.
- Experience: four entries.
- Awards & service: four awards plus one merged academic-service entry.
