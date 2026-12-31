import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {

    //Locators
    readonly productInformation: Locator;

    constructor(page: Page) {
        super(page);
        // the information panel has no role or label, so it is located by its class
        this.productInformation = page.locator('.product-information');
    };

    //locator for the product name heading
    productNameHeading(productName: string): Locator {
        return this.page.getByRole('heading', { name: productName, exact: true });
    };

    //verify the product details page is opened for the given product
    async verifyProductDetailsPageLoaded(productId: number, productName: string) {
        await expect(this.page).toHaveURL(`/product_details/${productId}`);
        await expect(this.page).toHaveTitle('Automation Exercise - Product Details');
        await expect(this.productNameHeading(productName)).toBeVisible();
    };

    //open the details page of a product directly
    async openProductDetailsPage(productId: number) {
        await this.page.goto(`/product_details/${productId}`, { waitUntil: 'domcontentloaded' });
    };

    //verify the product name heading is visible
    async verifyProductNameVisible(productName: string) {
        await expect(this.productNameHeading(productName)).toBeVisible();
    };

    //verify the category, price, availability, condition and brand shown in the information panel
    async verifyProductInformation(details: { category: string; price: string; availability: string; condition: string; brand: string }) {
        const expectedTexts = [
            `Category: ${details.category}`,
            details.price,
            `Availability: ${details.availability}`,
            `Condition: ${details.condition}`,
            `Brand: ${details.brand}`,
        ];

        for (const text of expectedTexts) {
            await expect(this.productInformation.getByText(text, { exact: true })).toBeVisible();
        }
    };

};
