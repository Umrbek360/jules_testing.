## 2024-05-24 - [Back to Top Progress Ring]

**Learning:** A circular scroll progress indicator integrated into a "Back to Top" button provides dual utility: it visually communicates the user's position on a long page and offers a quick return path. Using `stroke-dashoffset` controlled by scroll position is an efficient way to implement this without heavy assets.
**Action:** Use SVG progress rings for lightweight, accessible scroll indicators. Always update the `aria-label` with the numerical percentage for screen reader users.
