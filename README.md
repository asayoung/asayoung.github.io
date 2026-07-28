# asayoung.github.io

Personal academic website — plain HTML/CSS, no build step, hosted on GitHub Pages.

## Structure

```
index.html             Landing page (bio, research interests, contact links)
papers.html            Publications, conference talks, conference posters, and preprints
cv.html                CV — embedded PDF viewer + download link
photos.html            Photo gallery with captions
assets/css/style.css   All site styling (edit colors via the :root variables at the top)
assets/js/site.js      Lazy-loads embedded PDFs the first time an entry is expanded
assets/img/            Put your headshot and photos here
papers/                PDFs of published papers (papers/Preprints/ holds preprint PDFs)
posters/               PDFs (and source .docx files) of conference posters
cv/                    Your CV PDF (asa-young-cv.pdf)
```

## Customize the content

Every page has placeholder text in `[brackets]` — search for `[` to find everything that
still needs your real information: bio, research blurb, and photo captions. The name,
department, and papers/posters listed in `papers.html` are already filled in from the
files you provided.

### Adding a real photo

1. Drop the image file into `assets/img/`.
2. In `index.html`, replace the `hero-photo` placeholder div's text with:
   ```html
   <img src="assets/img/headshot.jpg" alt="Asa Young">
   ```
3. In `photos.html`, for each gallery entry replace the placeholder `<svg>...</svg>` block
   inside `.photo-frame` with:
   ```html
   <img src="assets/img/your-photo.jpg" alt="Describe the photo">
   ```

### Adding a publication, talk, poster, or preprint

`papers.html` has four sections, each a list of `<details class="pub-entry">` blocks.
Copy an existing entry within the right section and edit it:

- **Publications** / **Preprints** — sneak-peek abstract in `<summary>`, full abstract plus
  the paper embedded via `<iframe data-src="papers/your-file.pdf" ...>` (the `data-src`,
  not `src`, is what makes it lazy-load only when expanded — keep that attribute name) and
  a download link.
- **Conference Talks** — sneak-peek abstract in `<summary>`, full abstract only (no PDF).
  There's a `[bracketed]` template entry ready to duplicate once you have a real talk to add.
- **Conference Posters** — same as publications, but the embedded PDF is the poster itself,
  in `posters/`.

Put new PDFs in `papers/` (or `papers/Preprints/`) or `posters/` and reference them with a
relative path.

### Changing colors

All colors are CSS variables at the top of `assets/css/style.css` under `:root`. Change
`--color-accent` to swap the accent color used for links, badges, and nav highlights.

### Contact info

Email addresses on `index.html` are written out as plain text ("asa dot stephen dot young
at gmail dot com") rather than `mailto:` links, to make them harder for scrapers to harvest.
Keep this format if you add contact info elsewhere on the site.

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
