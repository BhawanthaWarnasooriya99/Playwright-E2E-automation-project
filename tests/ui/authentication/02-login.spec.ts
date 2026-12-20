import { test, expect } from '../../../src/fixtures/baseTest';

test.describe('Login Page Tests', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('/', {waitUntil: 'networkidle'});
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
        
        //create a new user account
        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();
        
        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);
        
        await signupPage.clickSignupButton();         
        await signupPage.verifyCreateAccountPageIsVisible();
        
        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);
        await signupPage.fillAddressInformationForm(newUser.address);
        
        await expect(signupPage.firstNameInputField).toHaveValue(newUser.address.firstName);
        await expect(signupPage.lastNameInputField).toHaveValue(newUser.address.lastName);
        await expect(signupPage.addressInputField).toHaveValue(newUser.address.address);
        await expect(signupPage.address2InputField).toHaveValue(newUser.address.address2);
        await expect(signupPage.countryDropdown).toHaveValue(newUser.address.country);
        await expect(signupPage.stateInputField).toHaveValue(newUser.address.state);
        await expect(signupPage.cityInputField).toHaveValue(newUser.address.city);
        await expect(signupPage.zipcodeInputField).toHaveValue(newUser.address.zipcode);
        await expect(signupPage.mobileNumberInputField).toHaveValue(newUser.address.mobileNumber);
        
        await signupPage.clickCreateAccountButton();
        await signupPage.verifyAccountCreatedTextIsVisible();
        await signupPage.clickContinueButton();
        await signupPage.verifyUserIsLoggedIn(newUser.name);

        // Log out, then log in with the same account
        await loginPage.clickLogoutButton();
        await loginPage.fillLoginFieldsAndEnterToSystem(newUser.email, newUser.password);
        await loginPage.verifyUserIsLoggedIn(newUser.name);
    });

    test('5. Verify that account deleted text visible when clicking the "Delete Account" button', async ({loginPage, signupPage, newUser}) => {
        //create a new user account
        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();
        
        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);
        
        await signupPage.clickSignupButton();         
        await signupPage.verifyCreateAccountPageIsVisible();
        
        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);
        await signupPage.fillAddressInformationForm(newUser.address);
        
        await expect(signupPage.firstNameInputField).toHaveValue(newUser.address.firstName);
        await expect(signupPage.lastNameInputField).toHaveValue(newUser.address.lastName);
        await expect(signupPage.addressInputField).toHaveValue(newUser.address.address);
        await expect(signupPage.address2InputField).toHaveValue(newUser.address.address2);
        await expect(signupPage.countryDropdown).toHaveValue(newUser.address.country);
        await expect(signupPage.stateInputField).toHaveValue(newUser.address.state);
        await expect(signupPage.cityInputField).toHaveValue(newUser.address.city);
        await expect(signupPage.zipcodeInputField).toHaveValue(newUser.address.zipcode);
        await expect(signupPage.mobileNumberInputField).toHaveValue(newUser.address.mobileNumber);
        
        await signupPage.clickCreateAccountButton();
        await signupPage.verifyAccountCreatedTextIsVisible();
        await signupPage.clickContinueButton();
        await signupPage.verifyUserIsLoggedIn(newUser.name);

        // Log out, then log in with the same account
        await loginPage.clickLogoutButton();
        await loginPage.fillLoginFieldsAndEnterToSystem(newUser.email, newUser.password);
        await loginPage.verifyUserIsLoggedIn(newUser.name);

        // Delete the account
        await loginPage.clickDeleteAccountButton();
        await loginPage.verifyAccountDeletedTextIsVisible();
    });



});