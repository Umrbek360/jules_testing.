## 2024-05-16 - Accessible Section Highlighting
**Learning:** Using IntersectionObserver to highlight navigation links based on scroll position is a great UX touch, but it MUST be accompanied by accessibility markers like 'aria-current="page"' to ensure screen reader users understand their current location within the single-page layout.
**Action:** Always synchronize visual active states with ARIA current attributes.

## 2024-05-17 - Unified Success Feedback
**Learning:** For transient feedback (like "Copied!"), updating the triggering button's text and style (using a `.success` class) while setting `aria-live="polite"` on the button itself provides a clear, focused feedback loop. This avoids introducing extra DOM elements (like feedback spans) that can clutter the layout and confuse screen reader focus.
**Action:** Use the triggering element for status updates when possible, combined with `aria-live`.

## 2024-05-18 - Visual Affordance and Dark Mode Contrast
**Learning:** Adding icons (like 📋 and ✅) to action buttons and their success states provides immediate visual affordance that transcends language barriers. Additionally, standard focus outlines often disappear in dark mode; explicitly setting `outline-color` for dark themes is crucial for keyboard accessibility.
**Action:** Enhance interaction feedback with icons and ensure high-contrast focus states in all color schemes.
