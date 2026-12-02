import {expect, Locator, Page} from '@playwright/test';

export class SignupPage { 

    readonly page: Page;

    //Locators
    readonly nameInputField: Locator;
    readonly emailInputField: Locator
    readonly signupButton: Locator;

    constructor(page: Page) {

        this.page = page;

        //Initialize locators
        this.nameInputField = page.locator('#name');
        this.emailInputField = page.locator('#email');
        this.signupButton = page.locator('#signup-button');
    };

    //navigate to the login page
    async navigateToSignupPage(page: Page) {
        await page.goto('/login');
    };

    //Fill the signup form
    async fillSignupForm(name: string, email: string) {
        await this.nameInputField.fill(name);
        await this.emailInputField.fill(email);
    };





}