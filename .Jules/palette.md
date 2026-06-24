## 2024-05-21 - [Email Copy Feedback]

**Learning:** Interaction feedback for the email copy feature uses a temporary '.success' CSS class (changing background to #28a745) and aria-live='polite' on the button itself to prevent redundant visual elements while maintaining accessibility.
**Action:** Use `aria-live` and visual state changes (like color/icons) on the triggering element for immediate, accessible feedback.

## 2024-05-21 - [Dark Mode Focus Indicators]

**Learning:** Explicitly set high-contrast focus indicators (e.g., outline-color: #8ab4f8) in dark mode to ensure keyboard accessibility remains visible against dark backgrounds.
**Action:** Always verify focus indicator visibility in both light and dark themes.

## 2024-05-23 - [Target Highlight for Navigation Orientation]

**Learning:** When users navigate via internal anchor links, they can sometimes feel disoriented by the sudden jump. A brief visual highlight (like a background fade) on the target section helps ground the user and confirm they've arrived at the intended location.
**Action:** Apply a temporary highlight animation to the `:target` element when using internal navigation.
