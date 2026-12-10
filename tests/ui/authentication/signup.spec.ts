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

    test('3. Verify "New User Signup!" is visible', async ({page}) => {
        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();
        await expect(signupPage.nameInputField).toBeVisible();
        await expect(signupPage.emailInputField).toBeVisible();
        await expect(signupPage.signupButton).toBeVisible();
    });

    // test('4. Enter name and email address ', async ({page}) => {
    //     await signupPage.clickNavbarSignUpLoginButton();
    //     await expect(signupPage.newUserSignupText).toBeVisible();
    //     await expect(signupPage.nameInputField).toBeVisible();
    //     await expect(signupPage.emailInputField).toBeVisible();
    //     await expect(signupPage.signupButton).toBeVisible();
    // });

});    