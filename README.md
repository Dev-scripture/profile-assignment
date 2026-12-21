# Personal Profile

**Samuel Chidera Ihekuna — Abuja, Nigeria.**

[![CI](https://github.com/Dev-scripture/profile-assignment/actions/workflows/ci.yml/badge.svg)](https://github.com/Dev-scripture/profile-assignment/actions/workflows/ci.yml)
[![HTML5](https://img.shields.io/badge/HTML5-hand--written-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-custom%20properties-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

**[Live page →](https://dev-scripture.github.io/profile-assignment/)**

This started as my first HTML assignment: a heading, a paragraph, a list of
interests, a link and a photo. It is still that page — the same name, the same
interests, the same photograph — rebuilt as something I would be happy to send to
someone.

![The profile page](docs/profile-home.jpg)

<p align="center">
  <img src="docs/profile-mobile.jpg" alt="The profile page on a phone" width="300">
</p>

---

## What changed

The original page was markup only. This version keeps the content and adds the
craft around it:

- A two-column opening: name in a large serif, a short introduction, interest
  chips, two links, and the portrait in an arched frame.
- An interests section written as three short, honest notes rather than a bare
  list.
- A "Right now" panel for what I am learning, and a closing contact section.
- A live local-time line for Abuja, so the page is visibly current.
- Responsive layout, reduced-motion support, a skip link, visible focus styles
  and real alt text.

## Built with

| Layer | Choice |
| --- | --- |
| Markup | Hand-written HTML, one page, semantic landmarks |
| Styling | One stylesheet, custom properties, `clamp()` type scale, no framework |
| Behaviour | A small vanilla script: clock, sticky header, scroll reveals |
| Type | Fraunces for display, Inter for text |
| Hosting | GitHub Pages, straight from the repository root |
| Checks | A dependency-free structural check run by GitHub Actions |

## Project structure

```
profile-assignment/
├── index.html              the page
├── style.css               the design system and layout
├── script.js               local time, header state, scroll reveals
├── assets/portrait.jpg     the photograph
├── docs/                   README screenshots
└── scripts/check-site.mjs  structure, alt text and asset checks
```

## Run it locally

There is nothing to install:

```
start index.html        # Windows
open index.html         # macOS
```

## Checks

```bash
node scripts/check-site.mjs
```

It checks the document structure, that every image has alt text, that links are
not insecure and that every local file the page references exists. The same check
runs in GitHub Actions on every push.

## Deployment

GitHub Pages serves the repository root from `main`:

1. **Settings → Pages → Build and deployment**
2. Source: **Deploy from a branch**
3. Branch: `main`, folder: `/ (root)`

Live at <https://dev-scripture.github.io/profile-assignment/>.

## Notes

The photograph is my own. The interests and the "currently learning" list are
accurate, which is the only reason a page like this is worth having.
