import { test, expect } from '../../../src/fixtures/baseTest';
import { ContactUsPage } from '../../../src/pages/ContactUsPage';
import { createContactMessage } from '../../../src/test-data/factories/contactUsFactory';

test.describe('Contact Us Page Tests', () => {
    
    test.beforeEach(async ({page}) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
    });

    test('1. Verify user navigated to the Contact us page after clicking the contact us nav bar button', async ({contactUsPage}) => {
        await contactUsPage.clicknNavbarContactUsButton();
        await contactUsPage.verifyUserNavigatedToTheContactUsPage();
    });

    test('2. Verify success message "Success! Your details have been submitted successfully." is visible ', async ({contactUsPage, page}) => {
        await contactUsPage.clicknNavbarContactUsButton();
        await contactUsPage.verifyUserNavigatedToTheContactUsPage();
        await contactUsPage.FillTheGetInTouchForm(createContactMessage());
        await contactUsPage.submitAndAccept();
        //await page.waitForTimeout(30000);   // waits 3 seconds
        await contactUsPage.verifySubmitedSuccessMessage();
        
    });

    test('3. Click "Home" button and verify that landed to home page successfully ', async ({contactUsPage, page}) => {
        await contactUsPage.clicknNavbarContactUsButton();
        await contactUsPage.verifyUserNavigatedToTheContactUsPage();
        await contactUsPage.FillTheGetInTouchForm(createContactMessage());
        await contactUsPage.submitAndAccept();
        //await page.waitForTimeout(30000);   // waits 3 seconds
        await contactUsPage.verifySubmitedSuccessMessage();
        await contactUsPage.clickhomeSuccessButtonInSuccessPage();
        await contactUsPage.verifyHomePageIsLoaded();
        
    });
    

});