# Gallery — Minimal Editorial Photography Archive

A responsive photography gallery built cleanly with vanilla HTML, CSS, and JavaScript — no frameworks, libraries, or build tools. Works immediately by opening `index.html` in any browser or visiting the hosted site.

## Live Demo

Hosted via GitHub Pages: **https://anuradha2805.github.io/photo-gallery/**

## Features

- **Project Scale:** `24` curated local JPEG photographs (`6` per category across `Nature`, `Architecture`, `People`, and `Travel`).
- **Warm Editorial Styling:** Alabaster (`#FAFAF8`) canvas, terracotta (`#B04627`) accents, `Playfair Display` headings, and `Inter` UI typography.
- **Responsive 4:5 Card Grid:** Adapts cleanly across viewports (`4` columns `> 1100px`, `3` columns `> 800px`, `2` columns `> 480px`, `1` column `<= 480px`) inside a centered `1200px` container with `20px` gaps.
- **Interactive Category Filters:** Filter across `All`, `Nature`, `Architecture`, `People`, and `Travel` with live item counts, `aria-pressed` states, and `250ms` fade transitions.
- **Native `<dialog>` Lightbox:** Uncropped full-screen viewing with fade + zoom transition, Next/Previous wrapping within the active category, arrow-key navigation, Esc & backdrop closing, mobile swipe gestures, scroll locking, and focus restoration.
- **Accessibility & Resilience:** Semantic `<button>` cards, visible focus rings, `loading="lazy"`, `prefers-reduced-motion` support, touch-always-visible captions, and neutral fallback placeholders for missing files.

## Project Structure

```text
photo-gallery/
├── .gitignore
├── .nojekyll
├── LICENSE
├── README.md
├── index.html
├── style.css
├── script.js
└── images/
    ├── architecture-1.jpg … 6.jpg
    ├── nature-1.jpg … 6.jpg
    ├── people-1.jpg … 6.jpg
    └── travel-1.jpg … 6.jpg
```
