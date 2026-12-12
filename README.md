# Evergreen Landscaping

A responsive portfolio demo for a fictional landscaping company in Kalamazoo, Michigan. The garden illustration uses CSS. The quote and service links lead to a demo contact section. The site accepts no requests or bookings.

## Run locally

Open [index.html](index.html) in a browser with [style.css](style.css) in the same directory. Refresh after editing. No installation, build step or server is required.

The HTML contains the page content and a small inline script for mobile navigation. The stylesheet controls layout, illustration, focus styles and reduced motion.

## Manual checks

There is no automated test suite in the repository.

1. Check 320, 375, 680, 681, 768, 769, 900, 901 and 1280 CSS pixels. Look for horizontal scrolling, clipped text and overlapping content. Repeat at 200% browser zoom without resizing the window. Record `window.innerWidth` and compare `document.documentElement.scrollWidth` with `document.documentElement.clientWidth`. A 320px viewport can shrink to 160 CSS pixels. Check with the menu both closed and open.
2. Tab to the skip link and activate it. Check that keyboard navigation continues in the main content and focus stays visible.
3. At 768px or below, open the menu with Enter or Space. Tab into the links. Escape should close it and return focus to the button. Reopen and activate a link to check that the menu closes and the target section appears.
4. At 768 CSS pixels, focus the menu button and widen to 769. Focus should move to Services. Narrow back to 768 and check that the closed menu button has focus. Repeat starting on a link in the open menu. The link should retain focus when widening. Repeat several times to catch timing issues.
   - Repeat in both directions at effective viewport heights of 160, 200, 320 and 850 CSS pixels. Confirm dimensions with `window.innerWidth` and `window.innerHeight` at 100% and 200% zoom.
   - Tab to Let’s talk and let scrolling settle before widening. After each resize, check that the expected control has focus and its entire outline is visible. Compare `document.activeElement.getBoundingClientRect()` with the viewport, allowing room for the outline and its offset.
   - Repeat with focus on Get a Free Quote. Focus should stay there without a jump to the navigation.
5. Disable JavaScript and reload. Check that all three navigation links are visible and reachable by keyboard and the menu button is hidden.
6. Follow each internal link. Back to top should reveal the header. Enable reduced motion and check that scrolling is immediate. Check the browser console for errors.
7. Check text contrast against each background (4.5:1 for normal text, 3:1 for large text). Check control indicators and keyboard outlines for at least 3:1 contrast with adjacent colors, especially Browse the services on dark green.

## Hosting

The two site files can be served together from a static host over HTTPS. No deployment workflow is configured in this repository. After publishing, repeat the checks on the public URL.
