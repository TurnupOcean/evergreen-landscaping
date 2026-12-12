const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    reporter: 'list',
    use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 850 },
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
});
