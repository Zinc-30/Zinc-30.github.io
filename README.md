# Hao Xin — Personal Homepage

A quiet, single-column academic homepage for **Hao Xin (辛浩)**: knowledge graphs,
retrieval-augmented generation, and LLM agents. Built as a zero-build static site
for GitHub Pages, in the style of `ysunbp.github.io` / `ysymyth.github.io`.

## Local preview

```bash
python3 -m http.server 8000
```

Run that from this directory, then open <http://localhost:8000>. Opening
`index.html` directly also works.

## Structure

```
index.html                  # page markup, English + Chinese side by side
assets/css/style.css        # ~740 lines: layout, type, icons, responsive, print
assets/js/main.js           # ~90 lines: language toggle + email copy
assets/img/portrait.jpg     # profile photo (674×900, 3:4)
docs/CONTENT.md             # content and data record
docs/DESIGN.md              # design rationale and tokens
docs/superpowers/specs/     # design spec (see Revision 2)
.nojekyll                   # serve files as-is on GitHub Pages
```

No CSS or JS framework is used. The reference academic sites are hand-written
static pages too; a classless framework or component kit would not add much for a
single page. If you later want a full theme (blog, news collection, BibTeX), the
mature route is [al-folio](https://github.com/alshedivat/al-folio) (Jekyll), at the
cost of a Ruby build.

## Editing content

Every text node has an English and a Chinese version next to it:

```html
<span class="en">About</span><span class="zh">关于</span>
```

The language is selected by `<html lang="en|zh">` and stored in `localStorage`
under `hx-lang-v2`.

Common edits:

- **Photo** — overwrite `assets/img/portrait.jpg` with a 3:4 image; no code change.
  The page shows it at 185 px wide (150 px on mobile). The `<img>` has a `?v=4`
  cache-busting query; bump the number after replacing the file if your browser
  keeps showing the old one. The CSS and JS links use `?v=6` for the same reason;
  bump them after editing those files.
- **Intro** — the role line, bio, and research interests are in the first
  `.intro-main` block. There is no separate About section; the intro is the about.
- **Metrics** — the line at the top of the publications section
  (“Google Scholar: 785 citations, h-index 9”).
- **Publications** — add or remove `<li>` entries in `.pubs`. Venue, CCF rank,
  citations, first-author and best-paper marks are plain inline text.
- **News** — add `<li>` entries with a `<time class="date">`.
- **Projects** — add `<li>` blocks to `.projects-list`; each has a `.period`,
  a `.project-name`, and a `.project-desc`.
- **Experience / awards** — add `<li>` blocks to `.items`; each has a
  `.item-head` (label + date) and an optional `.item-desc`.

## Email

The address is deliberately not a `mailto:` link. It is displayed as
`hxinaa [at] cse [dot] ust [dot] hk` and clicking it copies
`hxinaa@cse.ust.hk` to the clipboard (Clipboard API with an `execCommand`
fallback). The `[at]`/`[dot]` form reduces casual scraping, but the real address
is still present in the `data-email` attribute, so it is not a guarantee. To
change it, edit both the visible `.email-text` and the `data-email` attribute on
`.email-copy`.

## Visitor count

The footer includes an Abacus (`abacus.jasoncameron.dev`) visitor counter. The
first visit from a browser increments a namespace counter; later visits read the
current value (stored in `localStorage` as `hx-visited`). It is the only
third-party request on the page, and it is skipped on `localhost` so local
previews do not count. The count is a rough, public hit counter, not tamper-proof.
Remove the fetch block in `main.js` and the `#visitor-count` element to disable
it. For a private dashboard instead of a public counter, use GoatCounter or
Umami (account required).

## Publishing to GitHub Pages

The site is published from the user-site repository
**`Zinc-30/Zinc-30.github.io`** at **https://zinc-30.github.io/**.
The Pages source is the `master` branch root; `.nojekyll` keeps it static.

The old 2012–2017 Jekyll blog that previously occupied this repository is
preserved in:

- branch: `blog-archive` on GitHub
- tag: `blog-2017`
- a local clone is kept outside the repository (not published)

Publish changes:

```bash
git add .
git commit -m "..."
git push origin master
```

GitHub Pages rebuilds from `master` automatically. No DNS or custom domain is
configured. If the certificate is not ready yet, enable **Settings → Pages →
Enforce HTTPS** once it is issued.

Alternative: a separate project repository would publish at
`https://zinc-30.github.io/<repo>/` without touching the user site.

## Verification checklist

- Toggle EN / 中文 on every section; reload and confirm the choice persists.
- Check nav anchors and the Scholar / GitHub links.
- Click the obfuscated email; confirm it copies `hxinaa@cse.ust.hk`.
- Resize to 1440, 1024, 768, 390, and 320 px; no page-level horizontal scroll.
- Print preview: top bar, links, footer, and icons hidden; email line kept.
- No console errors; `assets/img/portrait.jpg` loads.
