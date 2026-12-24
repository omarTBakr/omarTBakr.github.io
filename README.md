# Personal Website — omartbakr.github.io

My portfolio website, hosted **free** on GitHub Pages.

## How this site works

There is no backend and no framework: plain HTML, CSS and JavaScript.

| File | What it holds | How often you'll edit it |
|---|---|---|
| `index.html` | The page: hero, stats, Experience, Skills, About, footer | Often |
| `js/main.js` | **Every project**, big or small, and the page's behavior | Sometimes |
| `css/style.css` | The look: theme colors, fonts, layout | Rarely |
| `Omar_Bakr_Resume.pdf` | The resume the buttons download | After every resume change |

GitHub Pages serves these files directly. Every push to `main` updates the
live site within about a minute.

### Page order

1. **Hero:** name, "AI / LLM Engineer", one sentence, buttons and availability on
   the left, portrait on the right.
2. **Stats:** four numbers that count up from 80% of their value (tests, releases,
   accuracy, Arabic OCR engines).
3. **Projects:** three levels. Large blocks, cards, then small data science cards.
4. **Tech ribbon:** the scrolling list of tools.
5. **Experience:** the D-HUB internship, linked to its project.
6. **Skills:** one row per group, each with "Used in: …", then Foundations.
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

### Add or move a project

Open `js/main.js` and copy one `{ … }` block in the `projects` array. The order
there is the order on the page. To move a project, change its `level`:

| `level` | Looks like | Needs |
|---|---|---|
| `1` | Large block with four key numbers | everything below, plus `id`, `badge`, `proof` |
| `2` | Card, three across | `title`, `impact`, `description`, `tags`, `image`, `github` |
| `3` | Small card | `title`, `impact`, `github`, and `image` or `imageText` |

| Field | What to write |
|---|---|
| `title` | The project name |
| `impact` | One line with the result, shown first |
| `description` | 25–70 words, outcome first |
| `tags` | 4 to 6 |
| `image` | A 16:9 or 16:10 file in `img/` (WebP, at least 1000px wide) |
| `imageText` | A word on a plain tile, for a small card without a picture |
| `imageAlt` | A description for large blocks; leave it out when decorative |
| `proof` | Four of `[number, label, small note]` |
| `stars` | `owner/repo`: shows the live GitHub star count; hidden if the API is unreachable |
| `github`, `links` | The repo, and extra `[label, url]` pairs |
| `demo`, `demoLabel`, `demoNote` | A video in `demos/`, its button text, and a line under the player |

### Demo videos

Demos play in a window on the page. The video is requested only when someone
opens it, and Escape, the ✕ or a click outside closes it. Keep files small
(under about 10 MB) and use H.264 MP4.

### Update the stats

In `index.html`, find `id="stats"`. Each number has `data-count`, and optionally
`data-decimals` and `data-suffix` (`+`, `%`). Put the same final value as the
element's text too, so it reads right before JavaScript runs.

### Update Experience, Skills or About

Search `index.html` for `id="experience"`, `id="skills"` or `id="about"` and
edit the text. Each skill is one `<li>` in its row. Keep Skills in step with the resume, and end each group with
"Used in: …" naming the work that proves it.

### Theme and fonts

The site is black and white with one blue accent (`--accent` for fills,
`--accent-ink` for links and numbers), with a dark/light toggle (a sun icon in dark mode, a moon in light mode). Both themes are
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
- Clicking a project opens its demo if it has one, otherwise GitHub. "View on
  GitHub" always opens GitHub.
- The demo player is a native `<dialog>`: focus stays inside it and returns to
  the button you came from.
- The tech ribbon pauses on hover, so nothing has to move.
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
