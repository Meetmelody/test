Manual validation checklist for JSON-driven Professional Experience

How to run
- Option A (recommended): serve the repository root over HTTP with any static server and open IFE Learning/在线简历制作/Resume.html
- Option B: open tests/smoke.html directly in a browser to validate the component in isolation

Expected behavior
1) Data loading
- The Professional Experience section appears with the heading "Professional Experience"
- Summary text under the heading is populated from data/ career.json overview.summary
- No errors in the browser console about loading /data/career.json

2) Timeline
- An ordered career timeline renders 5 items in chronological order by start date
- Each timeline item shows title, company, and a start → end range

3) Detail cards
- A grid of cards renders, one per experience
- Each card shows title, company/role/time metadata, description, responsibilities (bullets), highlights (bullets)

4) Metrics visualizations
- Summary KPI badges/bars render below the overview
- Inside each experience card, KPI visualizations render according to the JSON config:
  - viz: "bar" -> horizontal progress bar with percentage label
  - viz: "radial" -> circular progress with a percentage in the center
  - viz: other -> green pill/badge with the formatted value

5) Accessibility
- Progress bars expose aria-valuenow, aria-valuemin, aria-valuemax
- Section landmarks and headings are semantic; time elements have datetime attributes
- Without JavaScript, a noscript message is visible explaining the requirement

6) Responsiveness
- Resize the viewport (e.g., 320px mobile to desktop widths). The timeline and cards should reflow; cards use a responsive grid

7) Dark mode (optional)
- If the OS/browser is in dark mode, colors adjust for readability

Troubleshooting
- If loading the HTML from the filesystem (file://) causes fetch to fail, use a local static HTTP server
- The test page tests/smoke.html uses relative paths that work when opened directly via file:// in most browsers
