import {test, expect} from '@playwright/test';
import {SignupPage} from '../../../src/pages/SignupPage';

test.describe('Signup Page Tests', () => {

    let signupPage: SignupPage;
    
    test.beforeEach(async ({page}) => {

        await page.goto('/');
        signupPage = new SignupPage(page);
        //await signupPage.verifyHomePageIsLoaded();
    
    });

    test('1. Verify that home page is visible successfully', async ({page}) => {
        await signupPage.verifyHomePageIsLoaded();
    });

    test('2. Verify that the user can click on top "Signup/Login" button', async ({page}) => {
        await signupPage.clickNavbarSignUpLoginButton();
    });

    // test('Verify that the user can successfully sign up with valid credentials', async ({page}) => {

    //     await signupPage.navigateTologinPage(page);
    //     //verify the presence of the "New User Signup!" text
    //     await expect(signupPage.newUserSignupText).toBeVisible();

    // });

});    