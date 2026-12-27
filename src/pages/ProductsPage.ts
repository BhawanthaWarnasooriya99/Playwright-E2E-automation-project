import {expect, Locator, Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class ContactUsPage extends BasePage{

    //Locators
    readonly navbarProductsButton: Locator;
    readonly allProductsHeaderText: Locator;
    readonly productList: Locator;

    constructor(page: Page) {

        super(page);

        this.navbarProductsButton = page.getByText(' Products', { exact: true });
        this.allProductsHeaderText = page.getByRole('heading', { name: 'All Products' });
        this.productList = page.locator('.features_items .product-image-wrapper');
    
    
    };

    //click nav bar Products button
    async clicknNavbarProductsButton() {
        await this.navbarProductsButton.click();
    };

    //verify the All products text header displayed
    async verifyAllProductsHeaderTextVisible() {
        await expect(this.allProductsHeaderText).toBeVisible();
    };

    //verify the product list is displayed
    async verifyProductListVisible() {
        //await expect(this.productList.first()).toBeVisible();
        await expect(this.productList).toBeVisible();
    };

};    