//import {test, expect} from '@playwright/test';
import { test, expect } from '../../../src/fixtures/baseTest';
import {SignupPage} from '../../../src/pages/SignupPage';
import {createUser} from '../../../src/test-data/factories/userFactory';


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

    test('4. Verify enter name, email address and click Signup button user navigated to create account page', async ({page}) => {
        const newUser = createUser();

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.navigateToCreateAccountPage(page);
        
    });

    test('5. Verify fill details Title, Name, Email, Password, Date of birth', async ({page}) => {
        const newUser = createUser();

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.navigateToCreateAccountPage(page);

        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);

    });

    test('6. Verify Select checkbox Sign up for our newsletter', async ({page}) => {
        const newUser = createUser();

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.navigateToCreateAccountPage(page);

        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);

        await signupPage.clickSignupForOurNewsletterCheckbox();

    });

    test('7. Select checkbox Receive special offers from our partners', async ({page}) => {
        const newUser = createUser();

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.navigateToCreateAccountPage(page);

        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);

        await signupPage.clickReceiveSpecialOffersCheckbox();

    });



});    