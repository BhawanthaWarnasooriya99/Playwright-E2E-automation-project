import {expect, Locator, Page} from "@playwright/test";
import { ContactUsMessage } from '../test-data/factories/contactUsFactory';
import { BasePage } from "./BasePage";

export class ContactUsPage extends BasePage{

    //Locators
    readonly navbarContactUsButton: Locator;
    readonly contactUsHeaderText: Locator;
    readonly getInTouchHeaderText: Locator;
    readonly nameInputField: Locator;
    readonly emailInputField: Locator;
    readonly subjectInputField: Locator;
    readonly yourMessageHereInputField: Locator;
    readonly chooseFileInputField: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    readonly homeSuccessButton: Locator;

    constructor(page: Page) {

        super(page);

        this.navbarContactUsButton = page.getByRole('link', { name: 'Contact us' });
        this.contactUsHeaderText = page.getByRole('heading', { name: 'Contact Us' });
        this.getInTouchHeaderText = page.getByRole('heading', { name: 'Get In Touch' });
        this.nameInputField = page.getByRole('textbox', { name: 'Name' });
        this.emailInputField = page.getByRole('textbox', { name: 'Email', exact: true });
        this.subjectInputField = page.getByRole('textbox', { name: 'Subject' });
        this.yourMessageHereInputField = page.getByRole('textbox', { name: 'Your Message Here' });
        this.chooseFileInputField = page.locator('input[name="upload_file"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');
        this.successMessage = page.locator('div').filter({ hasText: 'Success! Your details have been submitted successfully.' }).first();
        this.homeSuccessButton = page.locator('a').filter({ hasText: 'Home' }).last();

    };

    //click nav bar contact us button
    async clicknNavbarContactUsButton() {
        await this.navbarContactUsButton.click();
    };

    //verify navigated to the contactus page
    async verifyUserNavigatedToTheContactUsPage() {
        await expect(this.page).toHaveURL('/contact_us');
        //await this.page.waitForLoadState('domcontentloaded'); 
        await expect(this.contactUsHeaderText).toBeVisible();
        await expect(this.getInTouchHeaderText).toBeVisible();
    };

    //fill the get in touch form
    async FillTheGetInTouchForm(data: ContactUsMessage) {
        await this.nameInputField.fill(data.name);
        await this.emailInputField.fill(data.email);
        await this.subjectInputField.fill(data.subject);
        await this.yourMessageHereInputField.fill(data.message);
        await this.chooseFileInputField.setInputFiles(data.filePath);
        await expect(this.chooseFileInputField).toHaveValue(/contact-upload\.txt$/);
        //await this.page.waitForTimeout(30000); 
    };

    //verify the successs message displayed
    async verifySubmitedSuccessMessage() {
        await expect(this.page).toHaveURL('/contact_us');
        await expect(this.successMessage).toBeVisible();
    };

    // Clicks Submit, presses OK on the confirm dialog and returns the dialog text. */
    async submitAndAccept(): Promise<string> {

        await this.page.waitForLoadState('domcontentloaded');
        
        // Start listening before the click: the click does not finish until the dialog is handled
        const [message] = await Promise.all([
        this.page.waitForEvent('dialog', { timeout: 30_000 }).then(async (dialog) => {
            const text = dialog.message();
            await dialog.accept();
            return text;
        }),
        this.submitButton.click(),
        ]);
        return message;
    };

    //Click home button in the success page
    async clickhomeSuccessButtonInSuccessPage() {
        await this.homeSuccessButton.click();
    }

};