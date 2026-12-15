import {expect, Locator, Page} from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    //Locators
    readonly categoryText: Locator;
    readonly featuredItemsText: Locator;
    readonly navbarSignUpLoginButton: Locator;
    readonly loginToYourAccountText: Locator;
    readonly emailInputField: Locator;
    readonly passwordInputField: Locator;
    readonly loginButton: Locator
    readonly logoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        //Initializing locators
        this.categoryText = page.getByRole('heading', { name: 'Category' });
        this.featuredItemsText = page.getByRole('heading', { name: 'Features Items' });
        this.navbarSignUpLoginButton = page.getByText('Signup / Login', { exact: true });
        this.loginToYourAccountText = page.getByRole('heading', { name: 'Login to your account' })
        this.emailInputField = page.locator('input[data-qa="login-email"]');
        this.passwordInputField = page.locator('input[data-qa="login-password"]');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.logoutButton = page.getByRole('link', { name: 'Logout' });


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
    };

    //fill in the login form with the provided email and password, and click the "Login" button
    async fillLoginFieldsAndlog(email: string, password: string) {
        await expect(this.emailInputField).toBeVisible();
        await this.emailInputField.fill(email);
        await expect(this.passwordInputField).toBeVisible();
        await this.passwordInputField.fill(password);
        await expect(this.loginButton).toBeVisible();
        await this.loginButton.click();
        await expect(this.page).toHaveURL('/');
    };

    //click the "Logout" button in the navbar
    async clickLogoutButton() {
        await expect(this.logoutButton).toBeVisible();
        await this.logoutButton.click();
        await expect(this.page).toHaveURL('/login');
    }

    //Verify that the user is logged in
    async verifyUserIsLoggedIn(name: string) {
        const loggedInAsText = this.page.getByText(`Logged in as ${name}`, { exact: true });
        await expect(loggedInAsText).toBeVisible();
    };
};  