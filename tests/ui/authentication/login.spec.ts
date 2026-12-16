//import {test, expect} from '@playwright/test';
import { test, expect } from '../../../src/fixtures/baseTest';

test.describe('Login Page Tests', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('/', {waitUntil: 'networkidle'});
    });

    test('1. Verify that home page is visible successfully', async ({loginPage}) => {
        await loginPage.verifyHomePageIsLoaded();
    });

    test('2. Verify that the user can click on top "Signup/Login" button', async ({loginPage}) => {
        await loginPage.clickNavbarSignUpLoginButton();
    });

    test('3. Verify "Login to your account" is visible', async ({loginPage}) => {
        await loginPage.clickNavbarSignUpLoginButton();
        await expect(loginPage.loginToYourAccountText).toBeVisible();
        await expect(loginPage.emailInputField).toBeVisible();
        await expect(loginPage.passwordInputField).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('4. Enter correct email address and password', async ({page, loginPage, signupPage, newUser}) => {
        
        //create a new user account
        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();
        
        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);
        
        await signupPage.clickSignupButton();         
        await signupPage.navigateToCreateAccountPage(page);
        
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
        await loginPage.fillLoginFieldsAndlog(newUser.email, newUser.password);
        await loginPage.verifyUserIsLoggedIn(newUser.name);
    });

});