## 2024-05-31 - [Contextual Success Feedback]

**Learning:** When providing feedback for a copy action, including the copied value in the success message (e.g., "✅ Nusxalandi: umrbek@example.com") helps the user maintain context and confirms exactly what was copied without them needing to check their clipboard.
**Action:** Include the relevant data in success labels/ARIA descriptions when practical.

## 2024-05-31 - [Dark Mode Contrast for Semantic Badges]

**Learning:** Semantic status badges (like success/availability indicators) often need custom color overrides in dark mode to maintain WCAG AA contrast, as standard "green" backgrounds can become muddy against very dark surfaces.
**Action:** Use lighter, more vibrant tints (e.g., #a7f3d0) and reduced background opacity for status badges in dark themes.

## 2026-06-07 - [Localized Technical Term Pronunciation]

**Learning:** In a page localized for a non-English audience (e.g., Uzbek), wrapping English technical terms in `<span lang="en">` ensures that screen readers switch to English pronunciation, preventing jarring phonetic misreadings.
**Action:** Always wrap English technical terms and brand names in `lang="en"` tags when working on localized interfaces.

## 2026-06-07 - [Region-Specific Contact UX]

**Learning:** Providing platform-specific contact methods that are culturally and regionally relevant (e.g., Telegram for the Uzbek developer community) significantly lowers friction for user engagement compared to generic email-only options.
**Action:** Research and include primary local communication platforms in the contact section of portfolio sites.

## 2024-05-31 - [Integrated Scroll Progress]

**Learning:** Integrating the scroll progress indicator into the 'Back to Top' button reduces visual clutter at the top of the page while providing the same utility in a more compact, contextually relevant location.
**Action:** Consider combining secondary status indicators with related interactive elements to save screen real estate.

## 2024-05-31 - [Interactive Status Indicators]

**Learning:** Transforming a static informational badge (like "Open for work") into an interactive link (e.g., to the contact section) improves conversion by providing an immediate call to action when the user's interest is piqued.
**Action:** Add clear action hints to ARIA labels (e.g., "Bog'lanish uchun bosing") when making informational elements interactive.

## 2024-05-31 - [One-Way Scroll Reveal for Focus Retention]

**Learning:** When implementing scroll reveal animations, using `unobserve` after the initial reveal ensures the content remains visible even if the user scrolls back up. This prevents "re-flashing" of content and ensures that if a user has focused an element within that section, it doesn't suddenly disappear or move, which could be disorienting for keyboard and screen reader users.
**Action:** Always stop observing reveal elements after their first activation to prioritize stability and accessibility over repetitive animation.

## 2024-05-31 - [Explicit External Link Affordance]

**Learning:** Combining a visual indicator (e.g., ↗) with an explicit ARIA label (e.g., "yangi oynada ochiladi") for external links provides a robust, multi-modal affordance that ensures both sighted and screen reader users are prepared for a change in context (new tab navigation).
**Action:** Always provide both visual and structural cues for external links that open in new windows.

## 2024-05-31 - [Staggered Entry for Perceived Performance]

**Learning:** Applying staggered reveal animations to individual list items or links within a group (rather than the group container) creates a sense of dynamic flow and visual delight that improves the perceived performance and premium feel of the interface.
**Action:** Use `:nth-child` transition delays to stagger the entrance of repetitive elements like social links or skill items.

## 2024-06-01 - [Animated Underline for Navigation Feedback]

**Learning:** Using a sliding underline animation (via `transform: scaleX`) for navigation links provides a smooth, modern visual cue for interaction and state without causing layout shifts that often occur with traditional border-bottom changes.
**Action:** Implement pseudo-element based animations for navigation states to ensure high-performance, non-disruptive visual feedback.

## 2024-06-01 - [End-of-Page Visual Reward]

**Learning:** Providing a distinct visual change (e.g., color shift and pulse animation) when a user reaches the bottom of a page serves as a "micro-reward" for finishing the content, increasing user satisfaction and signaling that all information has been consumed.
**Action:** Use scroll progress thresholds to trigger "complete" states on navigation or utility elements (like 'Back to Top' buttons) for a polished, interactive feel.

## 2024-06-01 - [Dynamic Scroll Context]

**Learning:** Updating the document title and URL hash dynamically as users scroll provides essential context for browser tab management and deep-linking, making the single-page experience feel more robust and shareable.
**Action:** Use `IntersectionObserver` with a focused `rootMargin` to update `document.title` and `history.replaceState` without polluting the navigation history.

## 2024-06-02 - [Visual Context for Progress Indicators]

**Learning:** Adding a low-opacity background track to circular progress indicators (like on the 'Back to Top' button) provides necessary visual context for the "total" value, making the current progress much more intuitive to interpret at a glance.
**Action:** Always include a background track for progress-based UI elements to anchor the visual representation of completion.

## 2024-06-03 - [Global Reading Progress Bar]

**Learning:** A thin, fixed reading progress bar at the top of the viewport provides a subtle but effective visual anchor for users on long-form pages. It complements local scroll indicators (like progress rings on 'Back to Top' buttons) by offering a constant, peripheral sense of "page depth" without occupying significant screen real estate.
**Action:** Use a high-contrast, brand-consistent color for the progress bar and include a slight transition on the width to ensure smooth movement during fast scrolling.
