import {expect, Locator, Page} from '@playwright/test';
import { DateOfBirth, Title } from '../test-data/factories/userFactory';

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





}