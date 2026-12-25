import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
    readonly page: Page;
    
    //Locators
    readonly categoryText: Locator;
    readonly featuredItemsText: Locator;
    readonly navbarSignUpLoginButton: Locator;
    readonly logoutButton: Locator;
    readonly deleteAccountButton: Locator;
    readonly accountDeletedText: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        //Initializing locators
        this.categoryText = page.getByRole('heading', { name: 'Category' });
        this.featuredItemsText = page.getByRole('heading', { name: 'Features Items' });
        this.navbarSignUpLoginButton = page.getByText('Signup / Login', { exact: true });
        this.continueButton = page.getByRole('link', { name: 'Continue' });
        this.deleteAccountButton = page.getByRole('link', { name: 'Delete Account' });
        this.accountDeletedText = page.getByRole('heading', { name: 'Account Deleted!' });
        this.logoutButton = page.getByRole('link', { name: 'Logout' });

    };

    //verify the home page is loaded correctly by checking the presence of the "Category" and "Features Items" text
    async verifyHomePageIsLoaded() {
        await this.page.waitForLoadState('domcontentloaded');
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

    //click the "Logout" button in the navbar
    async clickLogoutButton() {
        await expect(this.logoutButton).toBeVisible();
        await this.logoutButton.click();
        await expect(this.page).toHaveURL('/login');
    };

    //Click the "Delete Account" button
    async clickDeleteAccountButton() {
        await expect(this.deleteAccountButton).toBeVisible();
        await this.deleteAccountButton.click();
        await expect(this.page).toHaveURL('/delete_account');
    };

    //Verify that the "Account Deleted!" text is visible
    async verifyAccountDeletedTextIsVisible() {
        await expect(this.page).toHaveURL('/delete_account');
        await expect(this.accountDeletedText).toBeVisible();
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
    
    };