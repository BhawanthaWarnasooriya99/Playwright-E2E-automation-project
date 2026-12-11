import {expect, Locator, Page} from '@playwright/test';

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

    // readonly titleMrRadioButton: Locator;
    // readonly titleMrsRadioButton: Locator;
    // readonly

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
    async fillAccountInformationForm() {
        // await this.titleMrRadioButton.check();
        // await this.titleMrsRadioButton.check();
    }







}