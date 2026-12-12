const { test, expect } = require('./fixtures');

async function expectKeyboardFocus(control) {
    await expect(control).toBeFocused();
    await expect(control).toBeVisible();
    // The element box alone excludes the keyboard outline.
    await expect.poll(() => control.evaluate(element => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const width = parseFloat(style.outlineWidth);
        const clearance = Math.min(rect.top, rect.left, innerHeight - rect.bottom, innerWidth - rect.right);
        return element.matches(':focus-visible') && width > 0 && style.outlineStyle !== 'none'
            && clearance >= width + parseFloat(style.outlineOffset);
    }), { message: 'Expected the entire keyboard outline inside the viewport' }).toBe(true);
}

test('Skip to main content and reverse Tab', async ({ page }) => {
    await page.keyboard.press('Tab');
    await expectKeyboardFocus(page.getByText('Skip to content'));
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
    await page.keyboard.press('Tab');
    await expectKeyboardFocus(page.getByRole('link', { name: 'Get a Free Quote' }));
    await page.keyboard.press('Shift+Tab');
    await expectKeyboardFocus(page.getByRole('link', { name: 'Let’s talk' }));
});

for (const reducedMotion of ['reduce', 'no-preference']) {
    test.describe(reducedMotion, () => {
        test.use({ reducedMotion });
        for (const height of [160, 200, 320, 850]) {
            test(`Breakpoint focus at height ${height}`, async ({ page }) => {
                const button = page.getByRole('button');
                const links = page.getByRole('navigation').getByRole('link');
                async function resize(width) {
                    await page.setViewportSize({ width, height });
                    await expect.poll(() => page.evaluate(() => [innerWidth, innerHeight])).toEqual([width, height]);
                    await expect(button).toBeVisible({ visible: width === 768 });
                    await expect(page.locator('button')).toHaveAttribute('aria-expanded', 'false');
                }

                await resize(768);
                await expect(page.locator('html')).toHaveCSS('scroll-behavior',
                    reducedMotion === 'reduce' ? 'auto' : 'smooth');
                for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
                await expectKeyboardFocus(button);
                await resize(769);
                await expectKeyboardFocus(links.first());
                await resize(768);
                await expectKeyboardFocus(button);

                for (let index = 0; index < 3; index++) {
                    await page.keyboard.press('Space');
                    for (let i = 0; i <= index; i++) await page.keyboard.press('Tab');
                    const link = links.nth(index);
                    await expect(link).toBeInViewport({ ratio: 1 });
                    await expectKeyboardFocus(link);
                    await resize(769);
                    await expectKeyboardFocus(link);
                    await resize(768);
                    await expectKeyboardFocus(button);
                }

                await page.keyboard.press('Tab');
                const quote = page.getByRole('link', { name: 'Get a Free Quote' });
                await expectKeyboardFocus(quote);
                // The quote can be visible before native smooth scrolling finishes.
                const settledScrollY = () => page.evaluate(async () => {
                    let last = scrollY;
                    let stableFrames = 0;
                    while (stableFrames < 3) {
                        await new Promise(requestAnimationFrame);
                        stableFrames = scrollY === last ? stableFrames + 1 : 0;
                        last = scrollY;
                    }
                    return last;
                });
                const position = await settledScrollY();
                for (const width of [769, 768]) {
                    await resize(width);
                    await expect(quote).toBeFocused();
                    expect(await settledScrollY()).toBe(position);
                }
            });
        }
    });
}
