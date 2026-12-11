import { test as base, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
//import { LoginPage } from '../pages/LoginPage';
import { createUser, User } from '../test-data/factories/userFactory';

type Fixtures = {
    signupPage: SignupPage;
    //loginPage: LoginPage;
    newUser: User;
};

export const test = base.extend<Fixtures>({
    signupPage: async ({ page }, use) => {
        await use(new SignupPage(page));
    },
    // loginPage: async ({ page }, use) => {
    //     await use(new LoginPage(page));
    // },
    newUser: async ({}, use) => {
        await use(createUser());       // a fresh user for every test, every browser
    },
});

export { expect };