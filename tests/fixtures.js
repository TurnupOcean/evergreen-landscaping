const { test: base, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const site = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

const test = base.extend({
    page: async ({ page }, use) => {
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('console', message => {
            if (message.type() === 'error') errors.push(message.text());
        });
        await page.goto(site);
        await use(page);
        expect(errors, 'Browser errors').toEqual([]);
    },
});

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

module.exports = { test, expect, expectKeyboardFocus };
