## 2024-05-21 - [Email Copy Feedback]

**Learning:** Interaction feedback for the email copy feature uses a temporary '.success' CSS class (changing background to #28a745) and aria-live='polite' on the button itself to prevent redundant visual elements while maintaining accessibility.
**Action:** Use `aria-live` and visual state changes (like color/icons) on the triggering element for immediate, accessible feedback.

## 2024-05-21 - [Dark Mode Focus Indicators]

**Learning:** Explicitly set high-contrast focus indicators (e.g., outline-color: #8ab4f8) in dark mode to ensure keyboard accessibility remains visible against dark backgrounds.
**Action:** Always verify focus indicator visibility in both light and dark themes.
