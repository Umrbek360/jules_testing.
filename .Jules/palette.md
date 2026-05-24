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
