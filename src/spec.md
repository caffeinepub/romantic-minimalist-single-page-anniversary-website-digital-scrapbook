# Specification

## Summary
**Goal:** Apply a permanent, elegant Valentine’s Day theme (soft pink/red accents) across the single-page scrapbook site, add a dedicated “Bee 🐝” Valentine message section, and align the floating hearts effect with the updated theme tokens.

**Planned changes:**
- Update global design tokens (CSS variables/Tailwind tokens) so site-wide accent colors shift to soft pink/red while keeping the minimalist scrapbook look (cream background, elegant typography) consistent across all existing sections.
- Add a new standalone Valentine message section component with a short one- to two-line message that includes the exact text “Bee 🐝”, and insert it into the main page flow near the top (e.g., between Hero and Timeline) via `frontend/src/App.tsx`.
- Update the floating hearts effect to derive heart colors from the site theme tokens (no hard-coded fill color) while keeping the animation subtle and respecting reduced-motion behavior.

**User-visible outcome:** The site displays a cohesive, permanent Valentine-themed pink/red palette, includes a new sweet “Bee 🐝” message section near the top of the page, and shows subtle floating hearts colored to match the updated theme.
