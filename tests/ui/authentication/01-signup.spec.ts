import { test, expect } from '../../../src/fixtures/baseTest';

test.describe('Signup Page Tests', () => {
    
    test.beforeEach(async ({page}) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
    });

    test('1. Verify that home page is visible successfully', async ({signupPage}) => {
        await signupPage.verifyHomePageIsLoaded();
    });

    test('2. Verify that the user can click on top "Signup/Login" button', async ({signupPage}) => {
        await signupPage.clickNavbarSignUpLoginButton();
    });

    test('3. Verify "New User Signup!" is visible', async ({signupPage}) => {
        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();
        await expect(signupPage.nameInputField).toBeVisible();
        await expect(signupPage.emailInputField).toBeVisible();
        await expect(signupPage.signupButton).toBeVisible();
    });

    test('4. Verify enter name, email address and click Signup button user navigated to create account page', async ({signupPage, newUser}) => {
   
        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.verifyCreateAccountPageIsVisible();
    });

    test('5. Verify fill details Title, Name, Email, Password, Date of birth', async ({signupPage, newUser}) => {

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.verifyCreateAccountPageIsVisible();

        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);
    });

    test('6. Verify Select checkbox Sign up for our newsletter', async ({signupPage, newUser}) => {

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.verifyCreateAccountPageIsVisible();

        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);

        await signupPage.clickSignupForOurNewsletterCheckbox();
    });

    test('7. Select checkbox Receive special offers from our partners', async ({signupPage, newUser}) => {

        await signupPage.clickNavbarSignUpLoginButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await expect(signupPage.nameInputField).toHaveValue(newUser.name);
        await expect(signupPage.emailInputField).toHaveValue(newUser.email);

        await signupPage.clickSignupButton();
        
        await signupPage.verifyCreateAccountPageIsVisible();

        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);

        await signupPage.clickReceiveSpecialOffersCheckbox();
    });

    test('8. Verify fill details First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number', async ({signupPage, newUser}) => {
     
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
        await expect(signupPage.companyInputField).toHaveValue(newUser.address.company);
        await expect(signupPage.addressInputField).toHaveValue(newUser.address.address);
        await expect(signupPage.address2InputField).toHaveValue(newUser.address.address2);
        await expect(signupPage.countryDropdown).toHaveValue(newUser.address.country);
        await expect(signupPage.stateInputField).toHaveValue(newUser.address.state);
        await expect(signupPage.cityInputField).toHaveValue(newUser.address.city);
        await expect(signupPage.zipcodeInputField).toHaveValue(newUser.address.zipcode);
        await expect(signupPage.mobileNumberInputField).toHaveValue(newUser.address.mobileNumber);
    });

    test('9. Verify that Account created is visible after click create account button', async ({signupPage, newUser}) => {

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
        await expect(signupPage.companyInputField).toHaveValue(newUser.address.company);
        await expect(signupPage.addressInputField).toHaveValue(newUser.address.address);
        await expect(signupPage.address2InputField).toHaveValue(newUser.address.address2);
        await expect(signupPage.countryDropdown).toHaveValue(newUser.address.country);
        await expect(signupPage.stateInputField).toHaveValue(newUser.address.state);
        await expect(signupPage.cityInputField).toHaveValue(newUser.address.city);
        await expect(signupPage.zipcodeInputField).toHaveValue(newUser.address.zipcode);
        await expect(signupPage.mobileNumberInputField).toHaveValue(newUser.address.mobileNumber);

        await signupPage.clickCreateAccountButton();
        await signupPage.verifyAccountCreatedTextIsVisible();
    });

    test('10. Verify that Logged in as username is visible after click continue button', async ({signupPage, newUser}) => {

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
        await expect(signupPage.companyInputField).toHaveValue(newUser.address.company);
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
    });

    test('11. Verify clicking delete account button then ACCOUNT DELETED is visible and click Continue button to direct to home page', async ({signupPage, newUser}) => {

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
        await expect(signupPage.companyInputField).toHaveValue(newUser.address.company);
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

        await signupPage.clickDeleteAccountButton();
        await signupPage.verifyAccountDeletedTextIsVisible();
        await signupPage.clickContinueButton();
    });

    test('12. Verify error Email Address already exist! is visible when regisetering user with exisiting email', async ({signupPage, newUser}) => {

        //register the user so the email exists
        await signupPage.clickNavbarSignUpLoginButton();
        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await signupPage.clickSignupButton();
        await signupPage.verifyCreateAccountPageIsVisible();
        await signupPage.fillAccountInformationForm(newUser.title, newUser.name, newUser.email, newUser.password, newUser.dateOfBirth);
        await signupPage.fillAddressInformationForm(newUser.address);
        await signupPage.clickCreateAccountButton();
        await signupPage.verifyAccountCreatedTextIsVisible();
        await signupPage.clickContinueButton();
        await signupPage.verifyUserIsLoggedIn(newUser.name);

        //log out, which lands on /login with the signup form visible
        await signupPage.clickLogoutButton();
        await expect(signupPage.newUserSignupText).toBeVisible();

        //try to sign up again with the same email
        await signupPage.fillSignupForm(newUser.name, newUser.email);
        await signupPage.clickSignupButton();

        await expect(signupPage.page).toHaveURL('/signup');
        await signupPage.verifyEmailAlreadyExisitErrorMessageVisible();
    });

});    