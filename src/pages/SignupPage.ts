import {expect, Locator, Page} from '@playwright/test';

export class SignupPage { 

    readonly page: Page;

    //Locators
    readonly newUserSignupText: Locator;
    readonly nameInputField: Locator;
    readonly emailInputField: Locator
    readonly signupButton: Locator;

    // readonly enterAccountInformationNameText: Locator;
    // readonly titleMrRadioButton: Locator;
    // readonly titleMrsRadioButton: Locator;
    // readonly 

    constructor(page: Page) {

        this.page = page;

        //Initialize locators
        this.newUserSignupText = page.getByText('New User Signup!', { exact: true });
        this.nameInputField = page.getByPlaceholder('Name', { exact: true });
        this.emailInputField = page.locator("//input[@data-qa='signup-email']");
        this.signupButton = page.getByRole('button', { name: 'Signup' });
    };

    //navigate to the login page
    async navigateTologinPage(page: Page) {
        await page.goto('/login');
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
        expect(page.url()).toContain('/signup');
    };







}