## 2024-05-16 - Accessible Section Highlighting
**Learning:** Using IntersectionObserver to highlight navigation links based on scroll position is a great UX touch, but it MUST be accompanied by accessibility markers like 'aria-current="page"' to ensure screen reader users understand their current location within the single-page layout.
**Action:** Always synchronize visual active states with ARIA current attributes.
