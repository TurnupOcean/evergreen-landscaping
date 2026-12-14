# Evergreen Landscaping

[View the live GitHub Pages site](https://turnupocean.github.io/evergreen-landscaping/)

A responsive portfolio demo for a fictional landscaping company in Kalamazoo, Michigan. All garden scenes are concepts. The site accepts no requests or bookings.

## Run locally

Open [index.html](index.html) in a browser. Keep [style.css](style.css) and the [assets](assets/) directory alongside it. No installation, build step or server is required.

The inline scripts handle navigation, the quote demo and the manual image gallery. With scripting disabled the first garden scene and navigation links remain available. No fonts or pictures are loaded from other websites.

## Visual assets

The five WebP files were generated for this fictional site on December 14, 2026 with OpenAI's built-in image generation tool and encoded locally. No reference photos or stock assets were used. These images do not depict actual customers, employees or completed work. The evergreen mark, location pin and arrow are original inline SVG drawings in `index.html`.

| Asset | Generation brief |
| --- | --- |
| [garden.webp](assets/garden.webp) | Panoramic Michigan backyard in late summer, shaded oak canopy on the left, a curving lawn, limestone steps and a sunlit cedar home on the right. |
| [lawn.webp](assets/lawn.webp) | Low view of a striped lawn edged with hydrangeas and yews in afternoon light. |
| [design.webp](assets/design.webp) | A winding flagstone path between purple sage, grasses and boxwood. |
| [cleanup.webp](assets/cleanup.webp) | A wooden-handled fan rake resting on copper and gold leaves in a fall garden. |
| [planting.webp](assets/planting.webp) | Close view of gloved hands settling an ornamental grass into garden soil. |

## Try the quote demo

Follow Get a Free Quote or choose Add to quote under a service to preselect it. Adding another service keeps earlier choices. Choose one or more services, a property type, a project area in whole square feet (1–999999, no commas) and a preferred start. Use only the supplied fictional name and email, Alex Green and `alex@demo.test`. Never enter real contact information, including during testing.

Choose **Simulate quote request**. Errors appear beside the affected controls and focus moves to the first invalid field. A valid example produces a local confirmation. Editing a field clears the confirmation.

The controls have no HTML form owner or submission names. A regular button runs local checks. The page's Content Security Policy blocks form actions and script connections. The site does not send, store or log entries. Browsers and extensions can have their own autofill or history behavior. Without JavaScript the interactive demo stays hidden and a message links visitors back to the services.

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
- Run `npm test -- tests/quote.spec.js` for the quote flow, including keyboard use, error recovery, narrow layouts and the no-script fallback. These tests block and flag requests after page load and check for navigation and console output during interactions.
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
8. Try the demo empty, then correct the fields using only the keyboard. Verify that error descriptions and the confirmation are announced with a screen reader. Check for clipped values at 200% zoom. With JavaScript disabled, verify the explanation and service link remain available.

## GitHub Pages deployment

Verified on December 14, 2026. The public HTML, stylesheet and five WebP images matched commit `8bde2e3` byte for byte.

1. Run `npm test` and `npm run test:headed`. Keep `index.html`, `style.css` and `assets/` together. Use relative paths such as `assets/garden.webp` so the site works under `/evergreen-landscaping/`.
2. For [branch-based publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), check **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, `main` and `/ (root)`, then save if needed. No application build or Node.js runtime is required.
3. Push reviewed changes to the configured publishing branch when ready to publish. Check the Pages deployment in **Actions** and confirm HTTPS is enforced in **Settings → Pages**.
4. Repeat the manual checks on the live URL. Verify that all five images load, the gallery wraps in both directions and Add to quote preserves earlier choices. Check the browser network panel for missing assets and confirm that simulating a quote sends no data. The automated suite opens the local file.
