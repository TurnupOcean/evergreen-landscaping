const { test: base, expect, expectKeyboardFocus } = require('./fixtures');

// Monitor interactions after the local HTML and CSS have loaded.
const test = base.extend({
    page: async ({ page }, use) => {
        const activity = [];
        page.on('request', request => activity.push(request.resourceType()));
        page.on('framenavigated', () => activity.push('navigation'));
        page.on('console', () => activity.push('console'));
        await page.route('**/*', route => route.abort());
        await expect(page.locator('#contact form, #contact [name]')).toHaveCount(0);
        await use(page);
        expect(activity).toEqual([]);
        expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
    },
});

test.use({ reducedMotion: 'reduce' });

test('Keyboard-only demo, fictional contact and local confirmation', async ({ page }) => {
    const form = page.getByRole('form', { name: 'Plan a sample project' });
    await expect(form).toHaveAccessibleDescription(/Nothing is sent or saved/);
    await expect(form.getByLabel('Name')).toHaveAttribute('readonly', '');
    await expect(form.getByLabel('Name')).toHaveValue('Alex Green');
    await expect(form.getByLabel('Email')).toHaveValue('alex@demo.test');
    const key = value => page.keyboard.press(value);
    await page.getByRole('link', { name: /Browse the services/ }).focus();
    await key('Tab');
    await expect(form.getByLabel('Lawn maintenance')).toBeFocused();
    await key('Tab');
    await key('Space');
    await key('Tab');
    await key('Space');
    await expect(form.locator(':checked[type="checkbox"]')).toHaveCount(2);
    await key('Tab');
    await key('ArrowDown');
    await key('Tab');
    await page.keyboard.type('2500');
    await key('Enter');
    await expect(form.getByRole('status')).toBeEmpty();
    await key('Tab');
    await key('ArrowDown');
    await key('Tab');
    await key('Tab');
    await expect(form.getByLabel('Email')).toBeFocused();
    await key('Enter');
    await expect(form.getByRole('status')).toBeEmpty();
    await key('Tab');
    await expect(form.getByRole('button')).toBeFocused();
    await key('Enter');
    const status = form.getByRole('status');
    await expect(status).toBeFocused();
    await expect(status).toContainText('Demo complete');
    await expect(status).toContainText('Nothing was sent or saved');
    await form.getByLabel('Seasonal cleanup').uncheck();
    await expect(status).toBeEmpty();
});

test('Short viewport shows the first error and the full confirmation outline', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 200 });
    const form = page.getByRole('form');
    const button = form.getByRole('button');
    await button.press('Enter');
    const lawn = form.getByLabel('Lawn maintenance');
    await expect(lawn).toBeFocused();
    await expect(form.getByText('Choose at least one service.')).toBeInViewport({ ratio: 1 });

    await page.keyboard.press('Space');
    await form.getByLabel('Property type').selectOption({ label: 'House' });
    await form.getByLabel(/Project area/).fill('2500');
    await form.getByLabel('Preferred start').selectOption({ label: 'Flexible' });
    await button.press('Enter');
    const status = form.getByRole('status');
    await expectKeyboardFocus(status);
});

test('Required groups, invalid formats and recovery', async ({ page }) => {
    const form = page.getByRole('form');
    const simulate = form.getByRole('button');
    const lawn = form.getByLabel('Lawn maintenance');
    const area = form.getByLabel(/Project area/);
    const email = form.getByLabel('Email');
    await email.clear();
    await simulate.click();
    await expect(lawn).toBeFocused();
    await expect(lawn).toHaveAccessibleDescription('Choose at least one service.');
    await expect(form.getByLabel('Property type')).toHaveAccessibleDescription('Choose a property type.');
    await expect(form.getByLabel('Preferred start')).toHaveAccessibleDescription('Choose a preferred start.');
    await expect(form.locator('.error:not(:empty)')).toHaveCount(5);
    await lawn.check();
    await form.getByLabel('Property type').selectOption({ label: 'House' });
    await form.getByLabel('Preferred start').selectOption({ label: 'Flexible' });
    for (const value of ['0', '1.5', '1000000', '2,500']) {
        await area.fill(value);
        await simulate.click();
        await expect(area).toBeFocused();
        await expect(area).toHaveAttribute('aria-invalid', 'true');
        await expect(area).toHaveAccessibleDescription(/whole number/);
    }
    await area.fill('2500');
    for (const value of ['invalid', 'other@example.com']) {
        await email.fill(value);
        await simulate.click();
        await expect(email).toBeFocused();
        await expect(email).toHaveAccessibleDescription(/Use the fictional email/);
        await expect(form.getByRole('status')).toContainText('Nothing was sent');
    }
    await email.fill('alex@demo.test');
    await simulate.click();
    await expect(form.locator('[aria-invalid=true]')).toHaveCount(0);
    await expect(form.locator('.error:not(:empty)')).toHaveCount(0);
    await expect(form.getByRole('status')).toContainText('Demo complete');
});

for (const width of [160, 261, 319, 320, 680, 681, 1280]) {
    test(`Demo with errors fits at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 650 });
        const form = page.getByRole('form');
        await form.getByRole('button').click();
        await expect(form.getByRole('status')).toContainText('Nothing was sent');
        expect(await form.evaluate(element => {
            const box = element.getBoundingClientRect();
            const root = document.documentElement;
            return root.scrollWidth === root.clientWidth &&
                [...element.querySelectorAll('input, select, button, .error')].every(control => {
                    const rect = control.getBoundingClientRect();
                    return rect.left >= box.left && rect.right <= box.right &&
                        control.scrollWidth <= control.clientWidth;
                });
        })).toBe(true);
    });
}

test.describe('Without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('Demo stays unavailable with an explanation and service link', async ({ page }) => {
        const contact = page.locator('#contact');
        await expect(contact.getByText(/Enable JavaScript/)).toBeVisible();
        await expect(contact.locator('input:visible, select:visible, button:visible')).toHaveCount(0);
        await expect(contact.getByRole('link', { name: /Browse the services/ })).toHaveAttribute('href', '#services');
    });
});
