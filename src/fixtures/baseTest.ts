import { test as base, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { LoginPage } from '../pages/LoginPage';
import { createUser, User } from '../test-data/factories/userFactory';
import { ContactUsPage } from '../pages/ContactUsPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

type Fixtures = {
    signupPage: SignupPage;
    loginPage: LoginPage;
    newUser: User;
    contactUsPage: ContactUsPage;
    productsPage: ProductsPage;
    productDetailsPage: ProductDetailsPage;
};

// Third-party ads slow page loads and are not under test
const AD_HOSTS = /^https?:\/\/([^/]+\.)?(googlesyndication\.com|doubleclick\.net|fundingchoicesmessages\.google\.com|adtrafficquality\.google)\//;

export const test = base.extend<Fixtures>({

    context: async ({ context }, use) => {
        await context.route(AD_HOSTS, route => route.abort());
        await use(context);
    },

    signupPage: async ({ page }, use) => {
        await use(new SignupPage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    newUser: async ({}, use) => {
        await use(createUser());       // a fresh user for every test, every browser
    },
    
    contactUsPage: async ({page}, use) => {
        await use(new ContactUsPage(page));
    },

    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },

    productDetailsPage: async ({ page }, use) => {
        await use(new ProductDetailsPage(page));
    },

});


export { expect };


