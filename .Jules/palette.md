## 2024-05-21 - [Email Copy Feedback]

**Learning:** Interaction feedback for the email copy feature uses a temporary '.success' CSS class (changing background to #28a745) and aria-live='polite' on the button itself to prevent redundant visual elements while maintaining accessibility.
**Action:** Use `aria-live` and visual state changes (like color/icons) on the triggering element for immediate, accessible feedback.

## 2024-05-21 - [Dark Mode Focus Indicators]

**Learning:** Explicitly set high-contrast focus indicators (e.g., outline-color: #8ab4f8) in dark mode to ensure keyboard accessibility remains visible against dark backgrounds.
**Action:** Always verify focus indicator visibility in both light and dark themes.

## 2024-05-24 - Accessibility for Motion Preferences

**Learning:** Some users find smooth scrolling and animations disorienting or nauseating. Respecting 'prefers-reduced-motion' is a critical accessibility standard that enhances inclusivity.
**Action:** Always include a CSS block to disable or minimize animations and set 'scroll-behavior: auto' when 'prefers-reduced-motion: reduce' is detected.

## 2024-05-24 - Visual Continuity in Copy Feedback

**Learning:** For small icons like section permalinks (#), changing the icon itself to a checkmark (✅) provides immediate and intuitive feedback without requiring additional UI elements or text.
**Action:** Use temporary icon/text swaps for compact interactive elements to signal success.

## 2024-05-25 - [Sticky Header and Anchor Navigation]

**Learning:** Sticky headers often obscure section headings when using anchor links. 'scroll-margin-top' is a clean CSS solution to ensure the target section is perfectly framed below the header.
**Action:** Always apply 'scroll-margin-top' to sections when a sticky header is present.

## 2024-05-25 - [Motion-Aware Programmatic Scrolling]

**Learning:** CSS 'scroll-behavior: smooth' is caught by 'prefers-reduced-motion' media queries, but programmatic 'window.scrollTo' calls need manual checks to respect user preferences.
**Action:** Use 'window.matchMedia("(prefers-reduced-motion: reduce)")' to conditionally set scroll behavior in JavaScript handlers.

## 2024-05-27 - [Focus Management after Back to Top]

**Learning:** Programmatic scrolling to the top of the page doesn't automatically move the keyboard focus. This leaves keyboard users at the bottom of the document's tab order despite being at the top visually.
**Action:** Always programmatically move focus to a logical start element (like a skip-link or the main heading) after a "Back to Top" interaction.

## 2024-05-28 - [Transitions and the 'hidden' Attribute]

**Learning:** The HTML 'hidden' attribute maps to 'display: none', which removes the element from the layout flow and prevents CSS transitions from executing. For smooth entry/exit animations, managed classes controlling 'opacity' and 'visibility' are required.
**Action:** Use a '.visible' class (with opacity/visibility) instead of the 'hidden' attribute for interactive elements that require smooth state transitions.

## 2026-05-30 - [Pulse Animation for Success Feedback]

**Learning:** Adding a subtle pulse animation (`@keyframes pulse`) to a success state provides a delightful micro-interaction that confirms an action (like copying an email) was successful, moving beyond static color changes.
**Action:** Use animations to enhance visual feedback for critical user actions, ensuring they are brief (e.g., 0.5s) and respect motion preferences.

## 2026-05-30 - [Navigation Landmarks for Screen Readers]

**Learning:** In a single-page localized application, explicitly labeling the `<nav>` element with `aria-label` in the user's language (e.g., "Asosiy navigatsiya") helps screen reader users quickly identify and navigate the primary menu.
**Action:** Always provide descriptive ARIA labels for landmark elements in the appropriate language.
