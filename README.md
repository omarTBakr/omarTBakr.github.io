# Personal Website — omartbakr.github.io

My portfolio website, hosted **free** on GitHub Pages.

## How this site works

There is no backend and no framework — just three files doing all the work:

| File | What it does | How often you'll edit it |
|---|---|---|
| `index.html` | The content: your name, about text, skills, links | Sometimes |
| `css/style.css` | The look: colors, spacing, layout | Rarely |
| `js/main.js` | The **projects list** + mobile menu | **Most often** |

GitHub Pages serves these files directly. Every time you push to `main`,
the live site updates automatically within ~1 minute. That's the whole
deployment process.

## Everyday tasks

### Preview changes on your computer (before publishing)

```bash
cd ~/Code/PersonalWebsite
python -m http.server 8000
```

Then open http://localhost:8000 in your browser. Press `Ctrl+C` to stop.
(You can also just double-click `index.html`, but the local server is closer
to how the real site behaves.)

### Add a new project

1. Open `js/main.js`
2. Copy one `{ ... }` block in the `projects` array
3. Paste it at the **top** of the array and edit the title, description,
   tags, and GitHub link
4. Preview locally, then publish (below)

### Publish your changes

```bash
cd ~/Code/PersonalWebsite
git add .
git commit -m "Add new project: XYZ"
git push
```

Wait ~1 minute, then refresh https://omartbakr.github.io

### Change the theme

The site is black & white with a dark/light toggle (the ◐ button). Both
themes are defined as variable blocks at the top of `css/style.css`
(`:root` = dark, `[data-theme="light"]` = light).

### Update the LeetCode / Codeforces numbers

Open `index.html`, find the `id="stats"` section, and change the
`data-count="..."` values. (Current numbers were fetched 2026-07-19:
LeetCode 509 solved, Codeforces 82.)

### Replace a project illustration with a real screenshot

Drop the screenshot into `img/`, then in `js/main.js` change that
project's `image:` path from the `.svg` to your new file.

### The NotebookLLM-minus card logo

The card shows the project's animated logo, one SVG per site theme
(`img/notebookllm-dark.svg` / `-light.svg`) because an SVG inside `<img>` can't
see the ◐ toggle. They are baked from `demo/logo-mark-animated.svg` in the
NotebookLLM-minus repo: keep the dark rules for the dark file, drop the
`@media (prefers-color-scheme: dark)` block for the light one. `js/main.js` sets
each `<img>`'s `src` only when the card scrolls into view, so the intro plays
when it is seen.

### Update your about text / skills

Edit the matching section in `index.html` — search for `id="about"` or
`id="skills"`. The text is plain HTML; change the words between the tags.

## If something breaks

- **Site looks broken after a push** → open the browser console (F12 →
  Console tab). A red error usually points to the exact file and line.
- **Push rejected** → run `git pull` first, then push again.
- **Want to undo your last change** → `git revert HEAD` then `git push`.
- **Site not updating** → check the "Actions" tab of the GitHub repo; the
  `pages-build-deployment` workflow shows deploy status.

## Learning

See [LEARNING.md](LEARNING.md) for the roadmap of what to learn to fully
own this site.
