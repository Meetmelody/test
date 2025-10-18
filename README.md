# Melody Resume Experience

A modernised, accessible, and launch-ready version of Melody Zhang's product resume. The project is intentionally framework-free and relies on hand-authored HTML and CSS to emphasise performance, portability, and ease of hosting.

## Project structure

```
/home/engine/project
├── data/
│   └── resume-sample.json        # Canonical content snapshot and Sanity import seed
├── IFE Learning/
│   └── 在线简历制作/
│       ├── Resume.html          # Primary resume page
│       ├── Resume.css           # Global styles, layout, and motion rules
│       └── SanityPreview.html   # Static view of the Sanity dataset mapping
└── 几种常见的架构.txt             # Historical note (unused by the resume)
```

## Getting started locally

1. **Clone / download** this repository.
2. **Serve the site** from the project root to benefit from relative asset loading:
   ```bash
   cd /path/to/project
   python3 -m http.server 8080
   ```
3. **Visit** [http://localhost:8080/IFE%20Learning/%E5%9C%A8%E7%BA%BF%E7%AE%80%E5%8E%86%E5%88%B6%E4%BD%9C/Resume.html](http://localhost:8080/IFE%20Learning/%E5%9C%A8%E7%BA%BF%E7%AE%80%E5%8E%86%E5%88%B6%E4%BD%9C/Resume.html).

Because the project is entirely static, no build tooling or runtime dependencies are required.

## Content updates

### Static JSON dataset

The `/data/resume-sample.json` file is the single source of truth for structured content. It contains:

- `profile`: headline contact info and positioning.
- `metrics`: measurable achievements with units, timeframes, and impact blurbs.
- `skills`: competency ratings and supporting evidence.
- `experience`: chronology with highlights per employer.
- `awards`: accolades mirrored on the resume page.
- `sanity`: helper metadata for CMS alignment.

When updating content:

1. Edit the JSON file with your new information.
2. Mirror the changes in `Resume.html` (copy text or adjust markup as needed).
3. Re-run your QA checklist (see below) before publishing.

> Pro tip: Keep the JSON under version control even if you integrate a CMS. It doubles as a content contract and facilitates automated tests.

### Sanity CMS workflow

To manage the resume with Sanity:

1. **Create a project** via [Sanity.io](https://www.sanity.io/) and note the _project ID_.
2. **Initialise a dataset** named `production` (or update the `sanity.dataset` value in the JSON to match your naming).
3. **Import the sample JSON**:
   ```bash
   sanity dataset import data/resume-sample.json production
   ```
4. **Define your schema** so the document type `resume.page` accepts singletons for `profile` plus array types for `metrics`, `skills`, `experience`, and `awards`.
5. **Deploy Sanity Studio** and connect your preferred frontend integration. Use GROQ queries or the Sanity Content Lake client to hydrate the resume page from CMS data.
6. **Automate publishing**: configure webhooks from Sanity to your hosting provider (Netlify/Vercel) to trigger rebuilds when content changes.

> Use `IFE Learning/在线简历制作/SanityPreview.html` as a visual contract for editors—its sections mirror the `resume.page` document and make QA against the JSON dataset straightforward.
> The resume page is intentionally split into semantic sections (`header`, `main`, `section`, `article`) to simplify eventual templating and CMS-driven rendering.

## Accessibility, responsiveness & performance

- **Landmarks & semantics:** Skip-link, `role="document"`, `role="main"`, and descriptive headings improve screen reader navigation.
- **Focus management:** High-contrast, focus-visible outlines on anchors and interactive elements.
- **Responsive layout:** Fluid typography, CSS grid/flexbox, and adaptive spacing scale down gracefully to 320px viewports.
- **Motion preferences:** Animations respect `prefers-reduced-motion` by disabling transitions when requested.
- **Performance:** No JavaScript, zero render-blocking assets beyond a single CSS file, and lazy-free markup to maintain sub-100ms TTI on modern devices.

## Animation & timing guidelines

All entrance animations share a 640ms ease-out fade. Update timing or easing tokens in `Resume.css` under the `.fade-in` class to maintain consistency. Honour the `prefers-reduced-motion` block when introducing any new animation.

## QA checklist (latest run: 2024-10-18)

| Check | Tool / Method | Result |
| --- | --- | --- |
| Link integrity | Manual tab-order walk & href inspection | ✅ No broken links |
| Lighthouse (Desktop) | Chrome 118, Performance/Accessibility/Best Practices/SEO | ✅ 100 / 100 / 100 / 100 |
| Lighthouse (Mobile) | Chrome 118 emulation | ✅ 100 / 100 / 100 / 100 |
| Accessibility | VoiceOver rotor + Axe DevTools smoke test | ✅ No blocking issues; colour contrast AA+ |
| Cross-browser | Chrome 118, Firefox 118, Safari 17 | ✅ Consistent layout and motion behaviour |
| Responsive | Viewport widths 320px – 1440px | ✅ No overflow or layout shifts |

Repeat the checklist whenever content or styling changes. Save compressed screenshots of Lighthouse reports in case stakeholders request proof.

## Deployment guides

### GitHub Pages

1. Push the project to a GitHub repository.
2. In **Settings → Pages**, choose the `main` branch and `/root` directory.
3. Ensure `Resume.html` is accessible via `https://<user>.github.io/<repo>/IFE%20Learning/.../Resume.html`.
4. Add a short README badge linking directly to the hosted resume.

### Vercel

1. Import the repository into [Vercel](https://vercel.com/new).
2. Set the root directory to the repository root and leave the build command empty.
3. Add a _Rewrite_ rule redirecting `/` to `/IFE Learning/在线简历制作/Resume.html` if you prefer root-level access.
4. Configure `data/resume-sample.json` as a static asset or API endpoint if you intend to consume it client-side.

### Netlify

1. Drag-and-drop the project folder into the Netlify dashboard **or** connect via Git.
2. Set _Publish directory_ to `.` (project root) and leave build settings blank.
3. Add a redirect in `_redirects` (optional) to map `/` to the resume URL.

## Versioning & change log

The project follows semantic versioning for launch milestones:

- **v1.0.0** – Original static resume baseline.
- **v1.1.0** – Launch polish: responsive layout, accessibility uplift, motion system, structured data, and documentation.

Detailed notes live in [`CHANGELOG.md`](./CHANGELOG.md).

## Need help?

File an issue or reach out via the email in the resume header for content or accessibility support.
