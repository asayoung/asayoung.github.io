# asayoung.github.io

Personal academic website — plain HTML/CSS, no build step, hosted on GitHub Pages.

## Structure

```
index.html          Landing page (bio, research interests, contact links)
papers.html          Publications and conference presentations
photos.html          Photo gallery with captions
assets/css/style.css  All site styling (edit colors via the :root variables at the top)
assets/img/           Put your headshot and photos here
papers/                Put PDFs of your papers/posters/slides here
```

## Customize the content

Every page has placeholder text in `[brackets]` — search for `[` to find everything that
still needs your real information: your name, department, bio, research blurb, publication
entries, presentation entries, and photo captions.

The site title/name and nav appear at the top of each HTML file — update `Your Name` in the
`<title>` tags and `.site-title` links across `index.html`, `papers.html`, and `photos.html`.

### Adding a real photo

1. Drop the image file into `assets/img/`.
2. In `index.html`, replace the `hero-photo` placeholder div's text with:
   ```html
   <img src="assets/img/headshot.jpg" alt="Your Name">
   ```
3. In `photos.html`, for each gallery entry replace the placeholder `<svg>...</svg>` block
   inside `.photo-frame` with:
   ```html
   <img src="assets/img/your-photo.jpg" alt="Describe the photo">
   ```

### Adding a paper or presentation

Copy an existing `<li class="pub-item">…</li>` block in `papers.html` and edit the title,
authors, venue, summary, and links. Put PDFs in the `papers/` folder and link to them with
a relative path, e.g. `papers/my-paper.pdf`.

### Changing colors

All colors are CSS variables at the top of `assets/css/style.css` under `:root`. Change
`--color-accent` to swap the accent color used for links, badges, and nav highlights.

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
