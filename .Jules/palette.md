## 2024-05-24 - [Back to Top Progress Ring]

**Learning:** A circular scroll progress indicator integrated into a "Back to Top" button provides dual utility: it visually communicates the user's position on a long page and offers a quick return path. Using `stroke-dashoffset` controlled by scroll position is an efficient way to implement this without heavy assets.
**Action:** Use SVG progress rings for lightweight, accessible scroll indicators. Always update the `aria-label` with the numerical percentage for screen reader users.

## 2024-05-25 - [Scroll Completion Visual Feedback]

**Learning:** Providing explicit visual and interactive feedback when a user reaches the end of a page (scroll completion) confirms that they have consumed all content. A "completion state" for a scroll progress indicator (e.g., color shift and pulse animation) adds a final touch of delight and closure to the browsing experience.
**Action:** Implement terminal states for progress indicators. Use color transitions (like success green) and subtle animations (like a pulse) to signal completion.

## 2024-05-26 - [Dynamic Navigation Context]

**Learning:** Updating the document title and URL hash as users scroll through different sections provides immediate feedback on their location within the site's structure. This not only aids orientation but also ensures that the browser tab reflects the current content and that the URL remains shareable for specific sections.
**Action:** Synchronize `document.title` and `window.location.hash` with active sections using `IntersectionObserver`. Always restore the base title when returning to the landing (Hero) state.

## 2026-07-03 - [Permalink Visual Feedback and Focus Visibility]

**Learning:** Permalinks are often invisible until hovered, making them inaccessible to keyboard users. Adding `:focus-visible` styles ensures they are discoverable via tabbing. Furthermore, providing a temporary "Copied!" tooltip upon click confirms the action without moving the user's focus or requiring a modal, creating a seamless micro-interaction.
**Action:** Always ensure hidden interaction triggers (like permalink symbols) are visible on focus. Use non-disruptive tooltips for brief confirmation feedback.
