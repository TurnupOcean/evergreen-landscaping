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

module.exports = { test, expect };
