# Krish Rathi - Portfolio

[![CI](https://github.com/krishrathi08/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/krishrathi08/Portfolio/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?logo=vercel)

Personal portfolio of Krish Rathi, an Android / Flutter / full-stack developer and ECE student at IIIT Bhopal. It is a single-page React app with scroll-driven colour themes, animated sections and a contact form.

**Live site:** https://portfolio-lyart-pi-73.vercel.app

| Hero | Projects |
|---|---|
| ![Hero section](docs/screenshots/hero.jpg) | ![Projects section](docs/screenshots/projects.jpg) |

## Sections

Home, About, Experience, My Work (projects), Tech Stacks, Achievements, Contact (with a slide-in message form).

## Tech stack

- **React 19** and **Vite 8**
- **SCSS** with **Bootstrap 5** for layout
- **react-spring**, **react-scroll-parallax** and **AOS** for animation
- **ESLint** (flat config) and **Vitest** for quality checks
- **GitHub Actions** for CI, **Vercel** for hosting

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/krishrathi08/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The dev server starts on http://localhost:5173.

| Script | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite |

> `.npmrc` sets `legacy-peer-deps=true`. Some animation libraries have not yet declared React 19 in their peer ranges, and Vercel's install fails without it.

## Configuration

The site needs **no environment variables** and no build-time secrets.

| Item | Where | Notes |
|---|---|---|
| Contact form | `src/components/ContactDrawer/index.jsx` | Posts to [FormSubmit](https://formsubmit.co); the recipient address is set in the request URL |
| Contact email | `src/utils/contact.js`, `src/utils/outer.js` | Used for `mailto:` links |
| Resume | `public/assets/Krish_Rathi_Resume_Android_Kotlin.pdf` | Linked from the header button |

## Editing the content

All text lives in plain data files in `src/utils/`, so changing the site rarely means touching components.

| To change | Edit |
|---|---|
| Hero text | `src/utils/outer.js` |
| About paragraphs | `src/utils/mySelf.js` |
| Experience | `src/utils/works.js` |
| Projects | `src/utils/projects.js` (add an image to `public/assets/projects/`) |
| Tech stacks | `src/utils/techStacks.js` |
| Achievements | `src/utils/achievements.js` |
| Menu items | `src/utils/header.js` (ids must match the section ids in `src/App.jsx`) |

`npm test` checks that every project and experience has the required fields, that referenced images exist, and that menu ids match real sections.

## Architecture

```
index.html -> src/main.jsx -> src/App.jsx
                                |
        +-----------------------+------------------------+
        |                       |                        |
   src/views/*            src/components/*          src/utils/*
   one folder per         shared UI: Header,        content as plain data
   page section           ContactDrawer, Cursor,    objects, colour palettes
   (Outer, MySelf,        PreLoader, scroll bars,   and small helpers
   Works, Projects, ...)  animated SVG name         (openLink, scrollTo)
        |
   src/styles/*.scss  one stylesheet per section or component
```

- `App.jsx` composes the sections and owns the contact drawer's open state.
- `FullPageScroll` changes the CSS theme variables (`--themeColor1..4`) as each section scrolls into view; palettes are in `src/utils/palettes.js`.
- Views receive their content through a `data` prop from `src/utils`.

## Project layout

```
public/assets/   images and the resume PDF
src/
  components/    reusable UI and animation components
  views/         page sections
  styles/        SCSS
  utils/         content data, palettes, helpers, tests
.github/workflows/ci.yml   lint + test + build on every push and PR
```

## Deployment

Pushes to `main` deploy automatically on Vercel using the defaults (`npm run build`, output directory `dist`). Every pull request also runs the CI workflow.

## Contact

rathikrish539@gmail.com · [GitHub](https://github.com/krishrathi08)
