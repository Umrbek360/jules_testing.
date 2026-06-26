## 2024-05-21 - [Email Copy Feedback]

**Learning:** Interaction feedback for the email copy feature uses a temporary '.success' CSS class (changing background to #28a745) and aria-live='polite' on the button itself to prevent redundant visual elements while maintaining accessibility.
**Action:** Use `aria-live` and visual state changes (like color/icons) on the triggering element for immediate, accessible feedback.

## 2024-05-21 - [Dark Mode Focus Indicators]

**Learning:** Explicitly set high-contrast focus indicators (e.g., outline-color: #8ab4f8) in dark mode to ensure keyboard accessibility remains visible against dark backgrounds.
**Action:** Always verify focus indicator visibility in both light and dark themes.

## 2024-05-23 - [Target Highlight for Navigation Orientation]

**Learning:** When users navigate via internal anchor links, they can sometimes feel disoriented by the sudden jump. A brief visual highlight (like a background fade) on the target section helps ground the user and confirm they've arrived at the intended location.
**Action:** Apply a temporary highlight animation to the `:target` element when using internal navigation.

## 2024-05-24 - [Interactive Status Indicator]

**Learning:** A pulsing status indicator ("Open to work") provides immediate professional context and encourages interaction. Linking it to the contact section creates a clear conversion path for potential collaborators.
**Action:** Use a subtle pulse animation and theme-aware colors to make status indicators noticeable but not distracting. Ensure ARIA labels describe both the status and the interaction.

## 2026-06-26 - [Scroll Reveal Animations]

**Learning:** Scroll reveal animations can significantly enhance the perceived quality of a portfolio, but they must be implemented performantly. Using the `IntersectionObserver` API is more efficient than listening to 'scroll' events. Additionally, always respect `prefers-reduced-motion` to ensure the interface remains accessible to users with vestibular disorders.
**Action:** Use `IntersectionObserver` for scroll-based animations and provide a non-animated fallback for users who prefer reduced motion.
