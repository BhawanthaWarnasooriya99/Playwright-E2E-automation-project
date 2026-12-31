import { test, expect } from '../../../src/fixtures/baseTest';

test.describe('Login Page Tests', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('/', {waitUntil: 'domcontentloaded'});
    });

    test('1. Verify that home page is visible successfully', async ({loginPage}) => {
        await loginPage.verifyHomePageIsLoaded();
    });

    test('2. Verify that the user can open the login page from the "Signup / Login" navbar button', async ({loginPage}) => {
        await loginPage.clickNavbarSignUpLoginButton();
    });

    test('3. Verify that the login form displays the email field, password field and login button', async ({loginPage}) => {
        await loginPage.clickNavbarSignUpLoginButton();
        await expect(loginPage.loginToYourAccountText).toBeVisible();
        await expect(loginPage.emailInputField).toBeVisible();
        await expect(loginPage.passwordInputField).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('4. Verify that a registered user can log in with a valid email and password', async ({loginPage, signupPage, newUser}) => {
        
        //registered user
        await signupPage.registerNewUser(newUser);

        // Log out, then log in with the same account
        await loginPage.clickLogoutButton();
        await loginPage.fillLoginFieldsAndEnterToSystem(newUser.email, newUser.password);
        await loginPage.verifyNavigatedToHomePage();
        await loginPage.verifyUserIsLoggedIn(newUser.name);
    });

    test('5. Verify that account deleted text visible when clicking the "Delete Account" button', async ({loginPage, signupPage, newUser}) => {
        //registered user
        await signupPage.registerNewUser(newUser);
        
        // Delete the account
        await loginPage.clickDeleteAccountButton();
        await loginPage.verifyAccountDeletedTextIsVisible();
    });

    test('6. Verify login user with incorrect email and password', async({loginPage, newUser}) => {

        await loginPage.clickNavbarSignUpLoginButton();
        await expect(loginPage.loginToYourAccountText).toBeVisible();

        await loginPage.fillLoginFieldsAndEnterToSystem(newUser.email, newUser.password);
        await loginPage.verifyLoginErrorIsVisible();
    
    });


});