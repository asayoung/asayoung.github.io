# asayoung.github.io

Personal academic website — plain HTML/CSS, no build step, hosted on GitHub Pages.

## Structure

```
index.html             Landing page (bio, contact links, auto-populated Recent Highlights)
papers.html            Publications, conference talks, conference posters, and preprints
cv.html                CV — transcribed as HTML content, plus a download link for the PDF
scrapbook.html         Photo scrapbook: image + a short caption per entry, newest first
assets/css/style.css   All site styling (edit colors via the :root variables at the top)
assets/js/site.js      PDF lazy-loading, Scrapbook overlay, and the homepage's Recent Highlights fetch
assets/img/            Headshot (headshot.jpg) and scrapbook photos
papers/                PDFs of published papers (papers/Preprints/ holds preprint PDFs)
posters/               PDFs (and source .docx files) of conference posters
cv/                    Your CV PDF (asa-young-cv.pdf) — source for the cv.html content
```

## Customize the content

Every page is filled in with your real information — name, bio, department, CV, and the
papers/talks/posters/scrapbook entries all came from the files you provided. `index.html`
currently has no About or Research Interests section; add them back as `<section>` elements
in `main .wrap` whenever you're ready (an old version is in git history — e.g.
`git show 99419c0:index.html` — if you want a starting template instead of writing from
scratch).

### Adding a scrapbook photo

Entries run newest-first — add new ones at the top of `.gallery` in `scrapbook.html`. Each
entry is a `<details class="photo-card">`. Clicking the photo (or anywhere in the card)
opens it as a centered overlay on top of the page (backdrop click, the card itself, or Escape
all close it) — the caption swaps from a short preview to the full text, and the image grows
larger and uncropped. Only one card can be open at a time. This is handled by the
`details.photo-card` / `.scrapbook-backdrop` CSS and the photo-card block in `assets/js/site.js`.

1. Drop the image file into `assets/img/`.
2. Copy an existing `<details class="photo-card">…</details>` block and put it first.
3. Point the `<img src="...">` at your new file, and fill in two versions of the caption:
   - `.photo-caption` (inside `<summary>`) — if the full caption is short (roughly a
     sentence or two, under ~130 characters), just use it as-is. If it's longer, manually
     trim it to a clean word boundary and end it with `&hellip;`. Truncation is done in the
     text itself, not with CSS clamping — a CSS multi-line clamp can visually slice the last
     line of text mid-character on some browsers, which is what this avoids.
   - `.photo-caption-full` (after `</summary>`) — the complete, untruncated caption, shown
     only when the card is expanded.

### Adding a publication, talk, poster, or preprint

`papers.html` has four sections:

- **Publications** / **Preprints** — each is a `<details class="pub-entry">` block. The
  abstract is a single `<p class="pub-abstract">` containing two spans:
  `<span class="pub-abstract-visible">` (the sneak-peek sentence(s), always shown — pick a
  verbatim prefix of the real abstract, not a paraphrase) and
  `<span class="pub-abstract-rest">` (the rest of the abstract, verbatim, hidden until
  expanded). Keeping it one paragraph instead of two separate elements is deliberate — it's
  what stops the sneak-peek text from jumping to a new position when a reader clicks to
  expand it. Below that, the paper is embedded via `<iframe data-src="papers/your-file.pdf"
  ...>` (the `data-src`, not `src`, is what makes it lazy-load only when expanded — keep that
  attribute name), plus a download link. The DOI (if there is one) is a link in the meta line
  (`<a href="https://doi.org/...">doi.org/...</a>`) — that's the only "go to the published
  version" link; there's deliberately no second redundant link for it in `.pub-links`.
- **Conference Talks** — simple `<div class="pub-entry-simple">` blocks with just a badge,
  title, and venue/year line (no abstract or slides, since talks aren't posted). Copy an
  existing entry to add another.
- **Conference Posters** — same pattern as publications, but the embedded PDF is the poster
  itself, in `posters/`. If a poster's been accepted but you don't have the file/abstract
  yet, use a `.pub-entry-simple` block instead (see the "Neuroscience 2026" entry) — upgrade
  it to a full `<details class="pub-entry">` once the materials exist.

Put new PDFs in `papers/` (or `papers/Preprints/`) or `posters/` and reference them with a
relative path.

### Updating the CV

`cv.html` is a manual HTML transcription of `cv/asa-young-cv.pdf`, not a live render of it —
if you update the PDF, update the matching text in `cv.html` too. Each top-level section
(Education, Publications, etc.) is a `<details class="cv-section">`, collapsed by default so
a reader picks what to open. Add DOI links the same way as in `papers.html`.

List items in **Publications**, **Pre-prints**, and **Conference Presentations** carry
`data-date="YYYY-MM-DD"` and `data-type="Publication|Preprint|Talk|Poster"` attributes. These
aren't just for show — the homepage's Recent Highlights section (`assets/js/site.js`) fetches
`cv.html` at page load, reads every `[data-date][data-type]` element, and renders the three
most recent as "New [Type]: [citation]". Add those two attributes to any new dated entry you
want eligible to surface there; items without them (like Preregistrations or the ambiguous
Journal of Vision entry) are simply left out of consideration. For an item with no confirmed
date yet (e.g. "accepted" but not yet scheduled), using today's date is a reasonable stand-in
so it still surfaces as recent news.

### Changing colors

All colors are CSS variables at the top of `assets/css/style.css` under `:root`. Change
`--color-accent` to swap the accent color used for links, badges, and nav highlights.

### Contact info

Email addresses on `index.html` are written out as plain text ("asa dot stephen dot young
at gmail dot com") rather than `mailto:` links, to make them harder for scrapers to harvest.
Keep this format if you add contact info elsewhere on the site. The `.link-row` on the
homepage currently links to Google Scholar, the CV page, and X/Twitter (@asasyoung) —
GitHub and LinkedIn are intentionally left off.

## Deploying to GitHub Pages

This repo is named `asayoung.github.io`, so once it's pushed to GitHub it will be served
automatically at `https://asayoung.github.io/` — no extra configuration needed, as long as
the repository is public and the default branch is `main`.

1. Create a new **public** repository on GitHub named exactly `asayoung.github.io`.
2. From this folder:
   ```bash
   git remote add origin https://github.com/asayoung/asayoung.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. In the repo's GitHub Settings → Pages, confirm the source is set to the `main` branch,
   root folder (this is usually automatic for a `<username>.github.io` repo).
4. Visit `https://asayoung.github.io/` after a minute or two.

## Local preview

No server is required — just open `index.html` directly in a browser. If you'd like a local
server (so relative paths behave exactly as they will on GitHub Pages), run from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`.
