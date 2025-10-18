# Changelog

All notable changes to this project are documented here. The format loosely follows [Keep a Changelog](https://keepachangelog.com/) and adheres to [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2024-10-18
### Added
- Responsive layout refinements with fluid grids, flex composition, and mobile-first spacing.
- Accessibility upgrades including skip links, landmark roles, focus treatments, and screen reader-only captions.
- Motion system with unified easing, staged animations, and `prefers-reduced-motion` safeguards.
- Structured content snapshot at `data/resume-sample.json` to seed static builds or Sanity datasets.
- Comprehensive documentation covering local development, content workflows, QA, and deployment guides.

### Changed
- Rewrote `Resume.html` content hierarchy (header, summary, skills, experience) with refreshed metrics and achievements.
- Restyled `Resume.css` to support modern typography, colour theming, and performance-friendly presentation.
- Updated footer with version reference and downloadable JSON link.

### QA
- Manual link validation.
- Lighthouse (desktop & mobile) scores 100/100/100/100.
- Cross-browser smoke test on Chrome 118, Firefox 118, Safari 17 with consistent rendering.

## [1.0.0] - 2017-07-01
- Initial publication of the static resume page in HTML and CSS.
