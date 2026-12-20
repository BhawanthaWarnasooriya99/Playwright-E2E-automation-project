import {expect, Locator, Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage{

    //readonly page: Page;

    //Locators
    readonly loginToYourAccountText: Locator;
    readonly emailInputField: Locator;
    readonly passwordInputField: Locator;
    readonly loginButton: Locator
    

    constructor(page: Page) {

        super(page);

        //Initializing locators
        this.loginToYourAccountText = page.getByRole('heading', { name: 'Login to your account' })
        this.emailInputField = page.locator('input[data-qa="login-email"]');
        this.passwordInputField = page.locator('input[data-qa="login-password"]');
        this.loginButton = page.getByRole('button', { name: 'Login' });

    };

    //fill in the login form with the provided email and password, and click the "Login" button
    async fillLoginFieldsAndEnterToSystem(email: string, password: string) {
        await expect(this.emailInputField).toBeVisible();
        await this.emailInputField.fill(email);
        await expect(this.passwordInputField).toBeVisible();
        await this.passwordInputField.fill(password);
        await expect(this.loginButton).toBeVisible();
        await this.loginButton.click();
        await expect(this.page).toHaveURL('/');
    };


};  