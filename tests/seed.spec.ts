import { test, expect } from '../src/fixtures/baseTest';

test.describe('Seed', () => {

    test('seed', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle('Automation Exercise');
    });

});