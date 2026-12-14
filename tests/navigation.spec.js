const { test, expect } = require('./fixtures');

test.use({ reducedMotion: 'reduce' });

test('Concept gallery changes only on request and wraps in both directions', async ({ page }) => {
    const gallery = page.getByRole('group', { name: 'Concept images' });
    const image = page.locator('.hero-photo');
    for (const [direction, file] of [['Previous', 'cleanup'], ['Next', 'garden'], ['Next', 'lawn'], ['Next', 'design']]) {
        const button = gallery.getByRole('button', { name: direction + ' concept' });
        await button.press('Enter');
        await expect(button).toBeFocused();
        await expect(image).toHaveAttribute('src', 'assets/' + file + '.webp');
        await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
        await expect(gallery.locator('[aria-live]')).toContainText(await image.getAttribute('alt'));
    }
});

test('Service links add the matching choices without clearing an earlier selection', async ({ page }) => {
    const form = page.getByRole('form');
    for (const service of ['Landscape design', 'Seasonal cleanup', 'Landscape design']) {
        await page.getByRole('link', { name: 'Add to quote: ' + service }).press('Enter');
        await expect(page).toHaveURL(/#contact$/);
        await expect(form.getByLabel(service)).toBeChecked();
    }
    await expect(form.getByLabel('Seasonal cleanup')).toBeChecked();
    await expect(form.getByLabel('Lawn maintenance')).not.toBeChecked();
});

test('Mobile keyboard controls and link activation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 850 });
    const button = page.locator('header').getByRole('button');
    const nav = page.getByRole('navigation');
    async function checkMenu(open) {
        await expect(button).toHaveAttribute('aria-expanded', String(open));
        await expect(button).toHaveAccessibleName(open ? 'Close navigation menu' : 'Open navigation menu');
        await expect(nav).toBeVisible({ visible: open });
    }

    await checkMenu(false);
    await button.press('Enter');
    await checkMenu(true);
    await page.keyboard.press('Space');
    await checkMenu(false);
    await page.keyboard.press('Space');
    await checkMenu(true);
    await page.keyboard.press('Tab');
    await expect(nav.getByText('Services')).toBeFocused();
    await page.keyboard.press('Escape');
    await checkMenu(false);
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await checkMenu(false);
    await expect(page).toHaveURL(/#services$/);
    await expect(page.locator('#services-title')).toBeInViewport();
});

test('Internal destinations, unique IDs, ARIA references and Back to top', async ({ page }) => {
    const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const attr of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
        const references = await page.locator('[' + attr + ']').evaluateAll(
            (nodes, name) => nodes.flatMap(node => node.getAttribute(name).split(/\s+/)), attr);
        for (const id of references) expect(ids).toContain(id);
    }
    for (const link of await page.locator('a[href^="#"]').all()) {
        const hash = await link.getAttribute('href');
        expect(ids).toContain(hash.slice(1));
        if (await link.evaluate(a => a.matches('.button, .service-card a'))) expect(hash).toBe('#contact');
        if (hash === '#main') continue; // Exercised by the keyboard skip-link test.
        await link.click();
        await expect.poll(() => page.evaluate(() => location.hash)).toBe(hash);
        await expect(page.locator(hash)).toBeInViewport();
    }
    await page.getByRole('link', { name: /Back to top/ }).press('Enter');
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await page.keyboard.press('Tab');
    await expect(page.getByText('Skip to content')).toBeFocused();
});

test.describe('Without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    for (const width of [320, 768, 769, 1280]) {
        test(`Keyboard navigation at ${width}px`, async ({ page }) => {
            await page.setViewportSize({ width, height: 850 });
            await expect(page.locator('header button')).toBeHidden();
            await expect(page.locator('.gallery')).toBeHidden();
            await expect(page.getByRole('link', { name: 'Quote demo' })).toHaveCount(3);
            const links = page.getByRole('navigation').getByRole('link');
            await expect(links).toHaveCount(3);
            for (const link of await links.all()) {
                await expect(link).toBeVisible();
                const hash = await link.getAttribute('href');
                await link.press('Enter');
                await expect(page.locator(hash)).toBeInViewport();
                await expect.poll(() => page.evaluate(() => location.hash)).toBe(hash);
            }
        });
    }
});
