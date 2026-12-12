import {expect, Locator, Page} from '@playwright/test';
import { Address, DateOfBirth, Title } from '../test-data/factories/userFactory';

export class SignupPage { 

    readonly page: Page;

    //Locators
    readonly categoryText: Locator;
    readonly featuredItemsText: Locator;
    readonly navbarSignUpLoginButton: Locator;
    readonly newUserSignupText: Locator;
    readonly nameInputField: Locator;
    readonly emailInputField: Locator
    readonly signupButton: Locator;
    readonly enterAccountInformationNameText: Locator;

    readonly titleMrMrsRadioButtons: Locator;
    readonly nameInputFieldInAccountInformationPage: Locator;
    readonly emailInputFieldInAccountInformationPage: Locator;
    readonly passwordInputFieldInAccountInformationPage: Locator;
    readonly dateOfBirthInputFieldDayInAccountInformationPage: Locator;
    readonly dateOfBirthInputFieldMonthInAccountInformationPage: Locator;
    readonly dateOfBirthInputFieldYearInAccountInformationPage: Locator;
    readonly signupForOurNewsletterCheckbox: Locator;
    readonly receiveSpecialOffersCheckbox: Locator;

    readonly firstNameInputField: Locator;
    readonly lastNameInputField: Locator;
    readonly companyInputField: Locator;
    readonly addressInputField: Locator;
    readonly address2InputField: Locator;
    readonly countryDropdown: Locator
    readonly stateInputField: Locator;
    readonly cityInputField: Locator;
    readonly zipcodeInputField: Locator;
    readonly mobileNumberInputField: Locator
    readonly createAccountButton: Locator;

    readonly accountCreatedText: Locator;
    readonly continueButton: Locator;

    readonly deleteAccountButton: Locator;
    readonly accountDeletedText: Locator;


    constructor(page: Page) {

        this.page = page;

        //Initialize locators
        this.categoryText = page.getByRole('heading', { name: 'Category' });
        this.featuredItemsText = page.getByRole('heading', { name: 'Features Items' });
        this.navbarSignUpLoginButton = page.getByText('Signup / Login', { exact: true });
        this.newUserSignupText = page.getByText('New User Signup!', { exact: true });
        this.nameInputField = page.getByPlaceholder('Name', { exact: true });
        this.emailInputField = page.locator("//input[@data-qa='signup-email']");
        this.signupButton = page.getByRole('button', { name: 'Signup' });
        
        this.enterAccountInformationNameText = page.getByRole('heading', { name: 'Enter Account Information' });
        this.titleMrMrsRadioButtons = page.locator('input[name="title"]');
        this.nameInputFieldInAccountInformationPage = page.locator('[data-qa="name"]');
        this.emailInputFieldInAccountInformationPage = page.getByRole('textbox', { name: 'Email *' });
        this.passwordInputFieldInAccountInformationPage = page.getByLabel('Password *', { exact: true });
        this.dateOfBirthInputFieldDayInAccountInformationPage = page.locator('#days');
        this.dateOfBirthInputFieldMonthInAccountInformationPage = page.locator('#months');
        this.dateOfBirthInputFieldYearInAccountInformationPage = page.locator('#years');

        this.signupForOurNewsletterCheckbox = page.getByRole('checkbox', { name: 'Sign up for our newsletter!' });
        this.receiveSpecialOffersCheckbox = page.getByRole('checkbox', { name: 'Receive special offers from our partners!' });

        this.firstNameInputField = page.locator('[name="first_name"]');
        this.lastNameInputField = page.getByRole('textbox', { name: 'Last name *' });
        this.companyInputField = page.getByLabel('Company', { exact: true });
        this.addressInputField = page.getByLabel('Address * (Street address, P.O. Box, Company name, etc.)', { exact: true });
        this.address2InputField = page.getByRole('textbox', { name: 'Address 2' });
        this.countryDropdown = page.locator("//select[@id='country']");
        this.stateInputField = page.locator("//input[@id='state']");
        this.cityInputField = page.locator("//input[@id='city']");
        this.zipcodeInputField = page.locator("//input[@id='zipcode']");
        this.mobileNumberInputField = page.getByRole('textbox', { name: 'Mobile Number *' });
        this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    
        this.accountCreatedText = page.getByRole('heading', { name: 'Account Created!' });
        this.continueButton = page.getByRole('link', { name: 'Continue' });
    
        this.deleteAccountButton = page.getByRole('link', { name: 'Delete Account' });
        this.accountDeletedText = page.getByRole('heading', { name: 'Account Deleted!' });
    };

    //verify the home page is loaded correctly by checking the presence of the "Category" and "Features Items" text
    async verifyHomePageIsLoaded() {
        await expect(this.page).toHaveURL('/');
        await expect(this.page).toHaveTitle('Automation Exercise');
        await expect(this.categoryText).toBeVisible();
        await expect(this.featuredItemsText).toBeVisible();
    };

    //Click the "Signup / Login" button in the navbar
    async clickNavbarSignUpLoginButton() {
        await expect(this.navbarSignUpLoginButton).toBeVisible();
        await this.navbarSignUpLoginButton.click();
        await expect(this.page).toHaveURL('/login');
        // await expect(this.newUserSignupText).toBeVisible();
        // await expect(this.nameInputField).toBeVisible();
        // await expect(this.emailInputField).toBeVisible();
        // await expect(this.signupButton).toBeVisible();
    };

    //Fill the signup form
    async fillSignupForm(name: string, email: string) {
        await this.nameInputField.fill(name);
        await this.emailInputField.fill(email);
    };

    //Click the signup button
    async clickSignupButton() {
        await this.signupButton.click();
    };

    //after successful signup, navigate to the signup page and create account page
    async navigateToCreateAccountPage(page: Page) {
        await expect(this.page).toHaveURL('/signup');
        await expect(this.enterAccountInformationNameText).toBeVisible();
    };

    //Fill the account information form
    async fillAccountInformationForm(title: Title, name: string, email: string, password: string, dateOfBirth: DateOfBirth) {
        const titleRadio = this.titleMrMrsRadioButtons.and(this.page.locator(`[value="${title}"]`));
        await titleRadio.check();
        await expect(titleRadio).toBeChecked();
    
        await expect(this.nameInputFieldInAccountInformationPage).toHaveValue(name);
        await expect(this.emailInputFieldInAccountInformationPage).toHaveValue(email);
        await expect(this.emailInputFieldInAccountInformationPage).toBeDisabled();

        await this.passwordInputFieldInAccountInformationPage.fill(password);
        await expect(this.passwordInputFieldInAccountInformationPage).toHaveValue(password);

        await this.dateOfBirthInputFieldDayInAccountInformationPage.selectOption(dateOfBirth.day);
        await this.dateOfBirthInputFieldMonthInAccountInformationPage.selectOption(dateOfBirth.month);
        await this.dateOfBirthInputFieldYearInAccountInformationPage.selectOption(dateOfBirth.year);

        await expect(this.dateOfBirthInputFieldDayInAccountInformationPage).toHaveValue(dateOfBirth.day);
        //await expect(this.dateOfBirthInputFieldMonthInAccountInformationPage).toHaveText(dateOfBirth.month);
        await this.dateOfBirthInputFieldMonthInAccountInformationPage.selectOption({ label: dateOfBirth.month });
        await expect(this.dateOfBirthInputFieldMonthInAccountInformationPage.locator('option:checked')).toHaveText(dateOfBirth.month);
        await expect(this.dateOfBirthInputFieldYearInAccountInformationPage).toHaveValue(dateOfBirth.year);
    };

    //click the "Sign up for our newsletter!" checkbox
    async clickSignupForOurNewsletterCheckbox() {
        await this.signupForOurNewsletterCheckbox.check();
        await this.signupForOurNewsletterCheckbox.uncheck();
        await this.signupForOurNewsletterCheckbox.check();
        await expect(this.signupForOurNewsletterCheckbox).toBeChecked();
    };

    //click the "Receive special offers from our partners!" checkbox
    async clickReceiveSpecialOffersCheckbox() {
        await this.receiveSpecialOffersCheckbox.check();
        await this.receiveSpecialOffersCheckbox.uncheck();
        await this.receiveSpecialOffersCheckbox.check();
        await expect(this.receiveSpecialOffersCheckbox).toBeChecked();
    };

    //Fill the address information form
    async fillAddressInformationForm(data: Address) {
        await this.firstNameInputField.fill(data.firstName);
        await this.lastNameInputField.fill(data.lastName);
        await this.companyInputField.fill(data.company);
        await this.addressInputField.fill(data.address);
        await this.address2InputField.fill(data.address2);
        await this.countryDropdown.selectOption({ label: data.country });
        await this.stateInputField.fill(data.state);
        await this.cityInputField.fill(data.city);
        await this.zipcodeInputField.fill(data.zipcode);
        await this.mobileNumberInputField.fill(data.mobileNumber);
    };

    //Click the "Create Account" button
    async clickCreateAccountButton() {
        await this.createAccountButton.click();
    };

    //Verify that the "Account Created!" text is visible
    async verifyAccountCreatedTextIsVisible() {
        await expect(this.page).toHaveURL('/account_created');
        await expect(this.accountCreatedText).toBeVisible();
    };

    //Click the "Continue" button
    async clickContinueButton() {
        await this.continueButton.click();
        await expect(this.page).toHaveURL('/');
    };

    //Verify that the user is logged in
    async verifyUserIsLoggedIn(name: string) {
        const loggedInAsText = this.page.getByText(`Logged in as ${name}`, { exact: true });
        await expect(loggedInAsText).toBeVisible();
    };

    //Click the "Delete Account" button
    async clickDeleteAccountButton() {
        await this.deleteAccountButton.click();
    };

    //Verify that the "Account Deleted!" text is visible
    async verifyAccountDeletedTextIsVisible() {
        await expect(this.page).toHaveURL('/delete_account');
        await expect(this.accountDeletedText).toBeVisible();
    };

    //Click the "Continue" button after account deletion
    async clickContinueButtonAfterAccountDeletion() {
        await this.continueButton.click();
        await expect(this.page).toHaveURL('/');
    };

}