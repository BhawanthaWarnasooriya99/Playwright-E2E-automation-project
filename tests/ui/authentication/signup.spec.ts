import {test, expect} from '@playwright/test';
import {SignupPage} from '../../../src/pages/SignupPage';

test.describe('Signup Page Tests', () => {

    let signupPage: SignupPage;
    
    test.beforeEach(async ({page}) => {
        signupPage = new SignupPage(page);
        await signupPage.navigateTologinPage(page);
    });

    test('Verify that the user can successfully sign up with valid credentials', async ({page}) => {

        //verify the presence of the "New User Signup!" text
        await expect(signupPage.newUserSignupText).toBeVisible();

    });

});    