## 2024-05-16 - Accessible Section Highlighting
**Learning:** Using IntersectionObserver to highlight navigation links based on scroll position is a great UX touch, but it MUST be accompanied by accessibility markers like 'aria-current="page"' to ensure screen reader users understand their current location within the single-page layout.
**Action:** Always synchronize visual active states with ARIA current attributes.

## 2024-05-17 - Unified Success Feedback
**Learning:** For transient feedback (like "Copied!"), updating the triggering button's text and style (using a `.success` class) while setting `aria-live="polite"` on the button itself provides a clear, focused feedback loop. This avoids introducing extra DOM elements (like feedback spans) that can clutter the layout and confuse screen reader focus.
**Action:** Use the triggering element for status updates when possible, combined with `aria-live`.
