# Hao Xin — Personal Homepage

A quiet, single-column academic homepage for **Hao Xin (辛浩)**: knowledge graphs,
retrieval-augmented generation, and LLM agents. Built as a zero-build static site
for GitHub Pages, in the style of `ysunbp.github.io` / `ysymyth.github.io`.

## Local preview

```bash
cd site && python3 -m http.server 8000
```

Run that from the repository root, then open <http://localhost:8000>. Opening
`site/index.html` directly also works.

## Structure

```
site/index.html               # page markup, English + Chinese side by side  [published]
site/assets/css/style.css     # layout, type, icons, responsive, print       [published]
site/assets/js/main.js        # language toggle + email copy                 [published]
site/assets/img/portrait.jpg  # profile photo (674×900, 3:4)                 [published]
site/.nojekyll                # serve files as-is on GitHub Pages            [published]
site/robots.txt               # allow crawlers, point to the sitemap         [published]
site/sitemap.xml              # single-URL sitemap for search engines        [published]
site/googleba3d8ffc0efc7fe7.html  # Google Search Console site verification   [published]
.github/workflows/deploy.yml  # Pages deploy workflow (see below)
docs/                         # content record, design notes, spec           [repo only, not served]
README.md                     # this file                                    [repo only, not served]
```

Everything published lives under `site/` — the page, assets, `.nojekyll`,
`robots.txt`, `sitemap.xml`, and the Google verification file. The deploy
workflow copies exactly those files, so `docs/` and this README stay in the
repository but are never served on the website.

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

- **Photo** — overwrite `site/assets/img/portrait.jpg` with a 3:4 image; no code change.
  The page shows it at 185 px wide (150 px on mobile). The `<img>` has a `?v=4`
  cache-busting query; bump the number after replacing the file if your browser
  keeps showing the old one. The CSS and JS links use `?v=6` for the same reason;
  bump them after editing those files.
- **Intro** — the role line, bio, and research interests are in the first
  `.intro-main` block. There is no separate About section; the intro is the about.
- **Metrics** — the line at the top of the publications section (“2 patents”).
- **Publications** — add or remove `<li>` entries in `.pubs`. Venue and the
  first-author/best-paper marks are plain inline text. Citation counts and CCF
  ranks are intentionally omitted: counts cannot be updated automatically, and
  the venue name already identifies the paper.
- **News** — add `<li>` entries with a `<time class="date">`.
- **Projects** — add `<li>` blocks to `.projects-list`; each has a `.period`,
  a `.project-name`, and a `.project-desc`.
- **Experience / awards** — add `<li>` blocks to `.items`; each has a
  `.item-head` (label + date) and an optional `.item-desc`.

## Email

The address is deliberately not a `mailto:` link. It is displayed as
`hxinaa [at] connect [dot] ust [dot] hk` and clicking it copies the address to the
clipboard (Clipboard API with an `execCommand` fallback). The `[at]`/`[dot]`
form reduces casual scraping, but the real address is still present in the
`data-email` attribute, so it is not a guarantee. To change it, edit both the
visible `.email-text` and the `data-email` attribute on `.email-copy`.

## Visitor analytics

The page shows no public counter. Visitor statistics are collected privately
with **Umami Cloud** (free tier, cookieless): a `<script>` tag at the end of
`site/index.html` sends pageviews to `cloud.umami.is`, with
`data-domains="zinc-30.github.io"` so local previews are not counted. Sign in
at <https://cloud.umami.is> to see visitors, referrers, and countries — the
dashboard is visible only to the site owner. Delete the script tag to disable
tracking.

## Search engine indexing

The page carries a schema.org `Person` block in `site/index.html` with name variants
(`辛浩`, `Xin Hao`, `Haoxin`, `Xinhao`) and `sameAs` links to Scholar, GitHub,
ResearchGate, and alphaXiv. Keep those URLs current if a profile changes.

`robots.txt` allows all crawlers and points to `sitemap.xml`. The Google
Search Console property is verified with the `googleba3d8ffc0efc7fe7.html`
file at the site root — keep it published, or the property loses verification.
After deploying, submit `https://zinc-30.github.io/sitemap.xml` in Search
Console and use **URL Inspection → Request indexing**. Bing Webmaster Tools can
import the same site from Search Console.

## Publishing to GitHub Pages

The site is published from the user-site repository
**`Zinc-30/Zinc-30.github.io`** at **https://zinc-30.github.io/**.

GitHub Pages builds with **GitHub Actions** (`.github/workflows/deploy.yml`):
on every push to `master`, the workflow deploys only the files under `site/`
(the page, `assets/`, `.nojekyll`, `robots.txt`, `sitemap.xml`, and the Google
verification file), so `docs/` and this README are never served on the website.

Publish changes:

```bash
git add .
git commit -m "..."
git push origin master
```

The Actions run takes under a minute; watch it in the repository's Actions tab.

The old 2012–2017 Jekyll blog that previously occupied this repository is no
longer on GitHub (the `blog-archive` branch and `blog-2017` tag were deleted
from the remote). It is preserved locally only:

- tag `blog-2017` in the local repository (last commit of the old blog)
- full clone: `../../_archive/Zinc-30.github.io-2017`
- pre-rewrite mirror: `../../_archive/personal_website-pre-rewrite.git`
- bundle backup: `../../_archive/zinc30-site-full-2026-12-01.bundle`

No DNS or custom domain is configured. If **Settings → Pages → Enforce HTTPS**
is still unavailable, enable it once the certificate is issued.

Alternative: a separate project repository would publish at
`https://zinc-30.github.io/<repo>/` without touching the user site.

## Verification checklist

- Toggle EN / 中文 on every section; reload and confirm the choice persists.
- Check nav anchors and the Scholar / GitHub links.
- Click the obfuscated email; confirm it copies the address.
- Resize to 1440, 1024, 768, 390, and 320 px; no page-level horizontal scroll.
- Print preview: top bar, links, footer, and icons hidden; email line kept.
- No console errors; `site/assets/img/portrait.jpg` loads.
- On the live site, `/README.md` and `/docs/…` return 404 (only the page and
  its assets are published).
