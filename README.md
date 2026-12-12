# Evergreen Landscaping

A responsive portfolio demo for a fictional landscaping company in Kalamazoo, Michigan. The garden illustration uses CSS. The quote and service links lead to a demo contact section. The site accepts no requests or bookings.

## Run locally

Open [index.html](index.html) in a browser with [style.css](style.css) in the same directory. Refresh after editing. No installation, build step or server is required.

The HTML contains the page content and a small inline script for mobile navigation. The stylesheet controls layout, illustration, focus styles and reduced motion.

## Automated browser checks

The development suite opens the local HTML file in Playwright-managed Chromium. Only the tests need Node.js and npm. The verified setup uses Node.js 26.15.0 and npm 11.21.3.

From the repository root, install the locked packages and browser, then run the tests.

```sh
npm ci
npx playwright install chromium
npm test
```

On Linux hosts missing browser libraries, use `npx playwright install --with-deps chromium` for the browser step. Repeat setup after a Playwright update. On Windows, if PowerShell blocks npm scripts, use `npm.cmd` and `npx.cmd`.

- Run the short-window cases with `npm test -- -g "height 160"` (both motion settings) or a file with `npm test -- tests/navigation.spec.js`.
- Watch the tests with `npm run test:headed` or explore them with `npm run test:ui`. Use `npm test -- --debug -g "Layout at 320px"` to step through a test.
- Inspect failed assertions and screenshots in `test-results/` before the next run. Open a saved trace with `npx playwright show-trace "path/to/trace.zip"` using the path printed by Playwright.

Tests cover the nine widths below plus 160, 187, 260 and 261 CSS pixels, menu states, keyboard controls, both directions across 768px, fragment links, ARIA references, JavaScript-disabled navigation and browser errors. Breakpoint checks include the full keyboard outline after resizing at four heights with both motion preferences.

These are effective CSS viewport sizes. For example, 160px exercises narrow reflow similar to a 320px window at 200% zoom. It does not change browser zoom. Keep the manual zoom, visual, contrast and assistive technology checks. In short windows, also inspect the bottom edge of the outline when tabbing through the open menu before resizing.

## Manual checks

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
