## 2024-05-24 - [Back to Top Progress Ring]

**Learning:** A circular scroll progress indicator integrated into a "Back to Top" button provides dual utility: it visually communicates the user's position on a long page and offers a quick return path. Using `stroke-dashoffset` controlled by scroll position is an efficient way to implement this without heavy assets.
**Action:** Use SVG progress rings for lightweight, accessible scroll indicators. Always update the `aria-label` with the numerical percentage for screen reader users.

## 2026-06-28 - [Theme-Aware Custom Scrollbar]
**Learning:** Custom scrollbars often clash with dark mode if implemented with static colors. Using CSS variables that adapt to `prefers-color-scheme` ensures the scrollbar remains visually harmonious with the rest of the UI across all themes.
**Action:** Always map `::-webkit-scrollbar` components to semantic theme variables (e.g., `--bg-color`, `--secondary-color`) to maintain accessibility and visual delight in both light and dark modes.
