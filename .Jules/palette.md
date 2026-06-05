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

## 2024-05-28 - [Responsive Grid for Portfolio Cards]

**Learning:** Using `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` provides a robust responsive layout that handles varying project counts without media queries. Adding a subtle `translateY` on hover improves the tactile feel of the cards.
**Action:** Prefer `auto-fit` with `minmax` for responsive galleries and add interactive lift effects for a premium feel.

## 2024-05-29 - [Visual Affordance with Icons]

**Learning:** Adding universal icons (like 📋 for clipboard) to action-oriented buttons provides immediate visual affordance that transcends language barriers and clarifies the button's intent before the user reads the text.
**Action:** Enhance primary action buttons with relevant icons to improve scanning and clarity.

## 2024-05-29 - [Robustness in UI Progress Indicators]

**Learning:** UI elements that depend on layout calculations (like scroll progress bars) can break or show `NaN` states on short pages or during rapid resizing if divisors aren't guarded.
**Action:** Always include guard clauses for layout-dependent calculations to ensure UI stability.

## 2024-05-30 - [Dynamic Contrast for Primary UI Elements]

**Learning:** Using a static text color (like white) on primary-colored elements can fail WCAG contrast requirements when the primary color shifts between light and dark themes (e.g., from deep blue to light blue).
**Action:** Introduce a semantic contrast variable (e.g., `--on-primary`) that adjusts based on the theme to maintain accessible contrast levels across all interactive states.
