import {test, expect} from '@playwright/test';
import { LoginPage } from '../../../src/pages/LoginPage';

import {SignupPage} from '../../../src/pages/SignupPage';
import {createUser} from '../../../src/test-data/factories/userFactory';

test.describe('Login Page Tests', () => {

    let loginPage: LoginPage;
    let signupPage: SignupPage;

    test.beforeEach(async ({page}) => {

        loginPage = new LoginPage(page);
        signupPage = new SignupPage(page);
        await page.goto('/', {waitUntil: 'networkidle'});
    });

    test('1. Verify that home page is visible successfully', async ({page}) => {
        await loginPage.verifyHomePageIsLoaded();
    });

    test('2. Verify that the user can click on top "Signup/Login" button', async ({page}) => {
        await loginPage.clickNavbarSignUpLoginButton();
    });

    test('3. Verify "Login to your account" is visible', async ({page}) => {
        await loginPage.clickNavbarSignUpLoginButton();
        await expect(loginPage.loginToYourAccountText).toBeVisible();
        await expect(loginPage.emailInputField).toBeVisible();
        await expect(loginPage.passwordInputField).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    // test('4. Enter correct email address and password', async ({page}) => {
    
    //     const newUser = createUser();
        
    //     await signupPage.clickNavbarSignUpLoginButton();
    //     await expect(signupPage.newUserSignupText).toBeVisible();
        
    //     await signupPage.fillSignupForm(newUser.name, newUser.email);
    //     await expect(signupPage.nameInputField).toHaveValue(newUser.name);
    //     await expect(signupPage.emailInputField).toHaveValue(newUser.email);
        
    //     await signupPage.clickSignupButton();
                
    //     await signupPage.navigateToCreateAccountPage(page);
        
    //     await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);
        
    //     await signupPage.fillAddressInformationForm(newUser.address);
        
    //     await expect(signupPage.firstNameInputField).toHaveValue(newUser.address.firstName);
    //     await expect(signupPage.lastNameInputField).toHaveValue(newUser.address.lastName);
    //     await expect(signupPage.addressInputField).toHaveValue(newUser.address.address);
    //     await expect(signupPage.address2InputField).toHaveValue(newUser.address.address2);
    //     await expect(signupPage.countryDropdown).toHaveValue(newUser.address.country);
    //     await expect(signupPage.stateInputField).toHaveValue(newUser.address.state);
    //     await expect(signupPage.cityInputField).toHaveValue(newUser.address.city);
    //     await expect(signupPage.zipcodeInputField).toHaveValue(newUser.address.zipcode);
    //     await expect(signupPage.mobileNumberInputField).toHaveValue(newUser.address.mobileNumber);
        
    //     await signupPage.clickCreateAccountButton();
    //     await signupPage.verifyAccountCreatedTextIsVisible();
        
    //     await signupPage.clickContinueButton();
        
    //     await signupPage.verifyUserIsLoggedIn(newUser.name);

    //     await loginPage.clickLogoutButton();

    //     await loginPage.fillLoginFieldsAndlog(newUser.email, newUser.password);

    //     await loginPage.verifyUserIsLoggedIn(newUser.name);
    // });

});