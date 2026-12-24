# Personal Website — omartbakr.github.io

My portfolio website, hosted **free** on GitHub Pages.

## How this site works

There is no backend and no framework: plain HTML, CSS and JavaScript.

| File | What it holds | How often you'll edit it |
|---|---|---|
| `index.html` | The page: hero, stats, featured project, "More projects", Experience, Skills, About, footer | Often |
| `js/main.js` | The **project cards** array, the typewriter phrases, and the page's behavior | Sometimes |
| `css/style.css` | The look: theme colors, fonts, layout | Rarely |
| `Omar_Bakr_Resume.pdf` | The resume the buttons download | After every resume change |

GitHub Pages serves these files directly. Every push to `main` updates the
live site within about a minute.

### Page order

1. **Hero:** name, the fixed "AI / LLM Engineer" line, tagline, a decorative
   typewriter line, portrait, the availability status, Resume button.
2. **Stats:** four numbers that count up from 80% of their value (tests, releases,
   accuracy, Arabic OCR engines).
3. **Tech ribbon:** the scrolling list of tools.
4. **Projects:** the **featured** NotebookLLM-minus block (screenshot, proof
   numbers, live GitHub stars), then the generated **cards**, then the
   **More projects** list.
5. **Experience:** the D-HUB internship.
6. **Skills:** four groups of chips, each with "Used in: …", then Foundations.
7. **About:** three paragraphs, education and languages.
8. **Footer:** the "Open to roles" line and contact links.

## Everyday tasks

### Preview changes on your computer

```bash
cd ~/Projects/omarTBakr.github.io
python -m http.server 8000
```

Open http://localhost:8000. Press `Ctrl+C` to stop.

### Publish

```bash
git add .
git commit -m "Describe the change"
git push
```

Wait about a minute, then refresh https://omartbakr.github.io.

### Update the resume

Build it in `~/myResume` (`./build.sh`), then:

```bash
cp ~/myResume/cv.pdf Omar_Bakr_Resume.pdf
```

and bump the `?v=` number on the three `Omar_Bakr_Resume.pdf?v=…` links in
`index.html` (nav, hero, footer) so browsers fetch the new file.

### Add a project card

Open `js/main.js` and copy one `{ … }` block in the `projects` array:

| Field | What to write |
|---|---|
| `title` | The project name; it becomes the card's link |
| `impact` | One line with the result, shown in bold first |
| `description` | 40–70 words, outcome first, past tense |
| `tags` | At most 6; more collapse into "+N" |
| `image` | A file in `img/` (WebP, about 720px wide), or `{ dark, light }` for a themed logo |
| `imageAlt` | `""` when the image is decorative, otherwise a description |
| `chart: true` | For a chart or screenshot: anchored to the top, on a white background |
| `github`, `demo` | Links; `demo` is optional |

A smaller project can go in the **More projects** list in `index.html` instead:
one line, result first.

### Change the featured project

Edit the `<article class="featured">` block in `index.html`: the screenshot
(`img/notebookllm-demo.webp`), the four `.proof` numbers, the tags and links.
The stars pill (`id="stars"`) is filled in by `showStars()` in `js/main.js`
from the GitHub API, cached per visit; change the repo name there if the
featured project changes. If the API is unreachable the pill stays hidden.

### Update the stats

In `index.html`, find `id="stats"`. Each number has `data-count`, and optionally
`data-decimals` and `data-suffix` (`+`, `%`). Put the same final value as the
element's text too, so it reads right before JavaScript runs.

### Update Experience, Skills or About

Search `index.html` for `id="experience"`, `id="skills"` or `id="about"` and
edit the text. Each skill is one `<li>` in its group's `<ul class="tags skill-tags">`. Keep Skills in step with the resume, and end each group with
"Used in: …" naming the work that proves it.

### Theme and fonts

The site is black and white (project pictures are in color) with a dark/light toggle (a sun icon in dark mode, a moon in light mode). Both themes are
variable blocks near the top of `css/style.css` (`:root` = dark,
`[data-theme="light"]` = light). A small script in `<head>` applies the saved
theme before the page paints, so there is no flash.

Fonts are self-hosted in `fonts/` (see [fonts/README.md](fonts/README.md)):
Inter for text, Space Grotesk for headings, no requests to Google.

### Icons and link previews

- `favicon.ico`, `apple-touch-icon.png`, `img/icon-192.png`, `img/icon-512.png`
  and `site.webmanifest`: the "OB." icon used by browsers and search engines.
- `img/og.png` (1200×630): the image LinkedIn, Slack and X show when the link
  is shared. The `og:` meta tags in `<head>` hold its title and description.
- The `application/ld+json` block in `<head>` tells search engines who the
  site is about.
- `robots.txt` and `sitemap.xml` point crawlers at the page; bump `<lastmod>`
  in the sitemap after a big change. `404.html` is what GitHub Pages shows for a
  wrong address.

## Accessibility notes

- Every interactive element has a visible keyboard focus outline.
- Project cards are one real link (the title), stretched over the card by CSS,
  so they work with a keyboard and screen readers.
- The typewriter line is `aria-hidden`; the fixed lines above it carry the
  meaning. It types each phrase once and stops, and the tech ribbon pauses on
  hover, so nothing moves forever.
- Animations respect the system "reduce motion" setting.

## If something breaks

- **Site looks broken after a push** → open the browser console (F12 →
  Console). A red error usually names the file and line.
- **Push rejected** → `git pull`, then push again.
- **Undo the last change** → `git revert HEAD`, then `git push`.
- **Site not updating** → check the repo's **Actions** tab; the
  `pages-build-deployment` workflow shows the deploy status.
- **An image that was removed is needed again** → it is still in git history:
  `git log --diff-filter=D --name-only` lists deleted files, and
  `git checkout <commit>^ -- img/<file>` brings one back.

## Learning

See [LEARNING.md](LEARNING.md) for the roadmap of what to learn to fully own
this site.
