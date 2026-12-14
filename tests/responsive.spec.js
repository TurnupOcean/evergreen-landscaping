const { test, expect } = require('./fixtures');

// Effective CSS widths, including narrow reflow cases and both sides of each breakpoint.
for (const width of [160, 187, 260, 261, 320, 375, 680, 681, 768, 769, 900, 901, 1280]) {
    test(`Layout at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 850 });
        const mobile = width <= 768;
        const nav = page.getByRole('navigation');
        const button = page.locator('header').getByRole('button');
        await expect(nav).toBeVisible({ visible: !mobile });
        await expect(button).toBeVisible({ visible: mobile });
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.getByRole('article')).toHaveCount(3);
        await expect(page.locator('#contact')).toBeVisible();

        const layout = () => page.evaluate(() => {
            const root = document.documentElement;
            const cards = document.querySelectorAll('article');
            return {
                width: innerWidth,
                overflow: root.scrollWidth - root.clientWidth,
                stacked: cards[1].offsetTop > cards[0].offsetTop,
            };
        });
        const expected = { width, overflow: 0, stacked: width <= 680 };
        await expect.poll(layout).toEqual(expected);
        if (mobile) {
            await button.click();
            await expect(nav).toBeVisible();
            await expect.poll(layout).toEqual(expected);
        }
    });
}
