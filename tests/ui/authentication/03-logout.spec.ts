import { test, expect } from '../../../src/fixtures/baseTest';

test.describe('Logout Page Tests', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('/', {waitUntil: 'domcontentloaded'});
    });

    test('1. Verify that user navigated to the login page after clicking logout button', async ({loginPage, newUser, signupPage}) => {
        //registered user
        await signupPage.registerNewUser(newUser);

        //click logout button
        //verify user naviagted to login page
        await loginPage.clickLogoutButton();
        await expect(loginPage.loginToYourAccountText).toBeVisible();
    });

});    
