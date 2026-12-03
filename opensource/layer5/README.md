# Layer5 Open Source Contributions

Four merged pull requests across the Layer5 website and its Sistent design system. Each change is summarized below with its PR link and merge date.

## Theme-aware tooltip shadow in Sistent

- **PR:** [#1181 — Modified the Box Shadow of Tooltip Component for Darkmode](https://github.com/layer5io/sistent/pull/1181)
- **Merged:** 2025-12-02
- **Stack:** React, Sistent, CSS

Made Sistent tooltip components theme-aware by adding a tooltip modifier that adjusts the tooltip shadow to the active light or dark mode. Applied it to the shared `CustomTooltip` used across the Layer5 website, improving design consistency between themes.

## Sistent Collapse documentation

- **PR:** [#7002 — Collapse docs](https://github.com/layer5io/layer5/pull/7002)
- **Merged:** 2025-11-02
- **Stack:** Sistent, Markdown

Added a documentation page for the Sistent `Collapse` component to the Layer5 website, including screenshots for review. Worked through reviewer feedback on styling, heading structure, and anchor links to match the existing component pages and improve documentation accessibility.

## Smooth scroll animations with GSAP

- **PR:** [#6762 — Added Fixes to useGsapTimeline.js to make animations smooth](https://github.com/layer5io/layer5/pull/6762)
- **Merged:** 2025-08-30
- **Stack:** React, GSAP, ScrollTrigger

Fixed scroll-based animation on the Layer5 site by updating the GSAP timeline hook (`useGsapTimeline.js`), tuning ScrollTrigger scrub smoothing and toggle actions so animations play smoothly as the page scrolls.

## Production reviews/social proof fix

- **PR:** [#7107 — Added Fix for Reviews and Social Proof not showing in production](https://github.com/layer5io/layer5/pull/7107)
- **Merged:** 2025-11-06
- **Stack:** React, react-slick

Rectified a production-only UI bug where the reviews/social proof section failed to render. Traced it to the `react-slick` slider being hidden in production builds and forced it to display, restoring full site functionality.
