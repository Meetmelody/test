# Modern Personal Site Scaffold

This repository provides a lightweight, multi-page personal site scaffold featuring a shared navigation system, modular design tokens, and a simple build pipeline suitable for static hosting.

## Project structure

```
src/
  pages/         # HTML shells for each page (home, career, blog, personal life)
  scripts/       # Modular JavaScript controllers and utilities
  styles/        # Design tokens, base styles, layout patterns, and components
public/
  images/        # Static assets copied during build
```

Generated assets are written to `dist/` when the build script runs. The folder is ignored from version control.

## Getting started

```bash
npm install   # install Node.js dependencies if you add any in the future
npm run build # compile styles, copy scripts and pages into dist/
```

Open the HTML files within `dist/` in your browser or deploy the folder to a static host.

## Features

- Unified header, navigation, and footer across all pages
- Minimalist design system powered by CSS custom properties
- Responsive grid with reusable cards, buttons, and section patterns
- Native ES module controllers for navigation, layout behavior, and animations
- Build script that bundles CSS, copies shared JS modules, and prepares assets for static hosting
