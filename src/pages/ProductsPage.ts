import {expect, Locator, Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage{

    //Locators
    readonly navbarProductsButton: Locator;
    readonly allProductsHeaderText: Locator;
    readonly productList: Locator;
    readonly firstProductName: Locator;
    readonly firstProductPrice: Locator;
    readonly firstProductAddToCartButton: Locator;
    readonly firstProductViewProductLink: Locator;
    readonly searchProductInput: Locator;
    readonly searchProductButton: Locator;
    readonly searchedProductsHeaderText: Locator;
    readonly categorySidebar: Locator;
    readonly breadcrumb: Locator;
    readonly brandSidebar: Locator;

    constructor(page: Page) {

        super(page);

        this.navbarProductsButton = page.getByText(' Products', { exact: true });
        this.allProductsHeaderText = page.getByRole('heading', { name: 'All Products' });
        this.productList = page.locator('.features_items .product-image-wrapper');
        // each card repeats its name, price and button in a hover overlay, so scope to the non-overlay copy
        const firstProductInfo = this.productList.first().locator('.productinfo');
        this.firstProductName = firstProductInfo.getByRole('paragraph');
        this.firstProductPrice = firstProductInfo.getByRole('heading', { level: 2 });
        this.firstProductAddToCartButton = firstProductInfo.getByText('Add to cart', { exact: true });
        this.firstProductViewProductLink = this.productList.first().getByRole('link', { name: 'View Product' });
        this.searchProductInput = page.getByPlaceholder('Search Product');
        // the search button only holds an icon, so it has no accessible name
        this.searchProductButton = page.locator('#submit_search');
        this.searchedProductsHeaderText = page.getByRole('heading', { name: 'Searched Products' });
        // the sidebar and breadcrumb have no role name or label, so they are located by id and class
        this.categorySidebar = page.locator('#accordian');
        this.breadcrumb = page.locator('.breadcrumb');
        this.brandSidebar = page.locator('.brands_products');

    
    };

    //click nav bar Products button
    async clicknNavbarProductsButton() {
        await this.navbarProductsButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    };

    //verify the product page url
    async verifytheProductPageURL(){
        await expect(this.page).toHaveURL('/products');
    };

    //verify the All products text header displayed
    async verifyAllProductsHeaderTextVisible() {
        await expect(this.allProductsHeaderText).toBeVisible();
    };

    //verify the product list is displayed
    async verifyProductListVisible() {
        await expect(this.productList.first()).toBeVisible();
        //await expect(this.productList).toBeVisible();
    };

    //verify the first product card shows a name, price, Add to cart button and View Product link
    async verifyFirstProductCardDetails() {
        await expect(this.firstProductName).toBeVisible();
        await expect(this.firstProductName).toHaveText(/\S/);
        await expect(this.firstProductPrice).toBeVisible();
        await expect(this.firstProductPrice).toHaveText(/^Rs\. \d+$/);
        await expect(this.firstProductAddToCartButton).toBeVisible();
        await expect(this.firstProductViewProductLink).toBeVisible();
        await expect(this.firstProductViewProductLink).toHaveAttribute('href', /^\/product_details\/\d+$/);
    };

    //type a term into the search box
    async enterSearchTerm(searchTerm: string) {
        // the search button's click handler is only attached once the page has loaded
        await this.page.waitForLoadState('domcontentloaded');
        await this.searchProductInput.fill(searchTerm);
        await expect(this.searchProductInput).toHaveValue(searchTerm);
    };

    //click the search submit button
    async clickSearchProductButton() {
        await this.searchProductButton.click();
    };

    //verify the search results page is loaded
    async verifySearchResultsPageLoaded(searchTerm: string) {
        await expect(this.page).toHaveURL(`/products?search=${encodeURIComponent(searchTerm)}`);
        // wait for the whole results page, so that the result cards are not counted too early
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.searchedProductsHeaderText).toBeVisible();
    };

    //verify every search result matches the term and shows a price, Add to cart button and View Product link
    async verifySearchResults(searchTerm: string) {
        // fails on zero results, which would otherwise skip the loop below
        await this.verifyProductListVisible();

        for (const productCard of await this.productList.all()) {
            const productInfo = productCard.locator('.productinfo');
            await expect(productInfo.getByRole('paragraph')).toContainText(searchTerm, { ignoreCase: true });
            await expect(productInfo.getByRole('heading', { level: 2 })).toHaveText(/^Rs\. \d+$/);
            await expect(productInfo.getByText('Add to cart', { exact: true })).toBeVisible();
            await expect(productCard.getByRole('link', { name: 'View Product' })).toBeVisible();
        }
    };

    //verify no product cards are displayed, call only after the results page is loaded
    async verifyNoSearchResults() {
        await expect(this.productList).toHaveCount(0);
    };

    //open the products page directly
    async openProductsPage() {
        await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
    };

    //locator for the product card with exactly this name
    productCard(productName: string): Locator {
        return this.productList.filter({
            has: this.page.locator('.productinfo').getByText(productName, { exact: true }),
        });
    };

    //locator for the View Product link on a product card
    viewProductLink(productName: string): Locator {
        return this.productCard(productName).getByRole('link', { name: 'View Product' });
    };

    //verify the product card has a View Product link
    async verifyViewProductLinkVisible(productName: string) {
        await expect(this.viewProductLink(productName)).toBeVisible();
    };

    //click View Product on a product card
    async clickViewProduct(productName: string) {
        await this.viewProductLink(productName).click();
    };

    //click a main category in the sidebar to expand it
    async clickCategory(category: string) {
        // the link name starts with an icon, and the word boundary stops 'Men' from also matching 'Women'
        await this.categorySidebar.getByRole('link', { name: new RegExp(`\\b${category}$`) }).click();
    };

    //locator for a subcategory link inside an expanded category panel
    subcategoryLink(category: string, subcategory: string): Locator {
        // each category panel has the category name as its id, and subcategory names repeat between panels
        return this.categorySidebar.locator(`#${category}`).getByRole('link', { name: subcategory, exact: true });
    };

    //verify the category panel is expanded and shows its subcategory links
    async verifyCategoryExpanded(category: string, subcategories: string[]) {
        for (const subcategory of subcategories) {
            await expect(this.subcategoryLink(category, subcategory)).toBeVisible();
        }
    };

    //click a subcategory link
    async clickSubcategory(category: string, subcategory: string) {
        await this.subcategoryLink(category, subcategory).click();
    };

    //read the names of the listed products, call only after the results page is loaded
    async getProductNames(): Promise<string[]> {
        // fails on an empty list, which would otherwise return no names
        await this.verifyProductListVisible();
        const names = await this.productList.locator('.productinfo').getByRole('paragraph').allTextContents();
        return names.map(name => name.trim());
    };

    //verify the listed products have the same names as the expected ones, in any order
    async verifyProductNames(expectedNames: string[]) {
        const actualNames = await this.getProductNames();
        expect(actualNames.sort()).toEqual([...expectedNames].sort());
    };

    //verify the Brands list is visible in the sidebar
    async verifyBrandListVisible() {
        await expect(this.brandSidebar.getByRole('heading', { name: 'Brands' })).toBeVisible();
        await expect(this.brandSidebar.getByRole('list')).toBeVisible();
    };

    //click a brand in the sidebar, the link text also holds a product count so the name is not matched exactly
    async clickBrand(brand: string) {
        await this.brandSidebar.getByRole('link', { name: brand }).click();
    };

    //verify the URL, title, heading and breadcrumb of a category or brand page
    async verifyFilteredProductsPageLoaded(filter: { url: string; title: string; heading: string; breadcrumb: string }) {
        await expect(this.page).toHaveURL(filter.url);
        await expect(this.page).toHaveTitle(filter.title);
        // wait for the whole page, so that the product cards are not checked too early
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.getByRole('heading', { name: filter.heading })).toBeVisible();
        await expect(this.breadcrumb.getByText(filter.breadcrumb, { exact: true })).toBeVisible();
    };

    //verify one product is listed and another is not
    async verifyProductShownAndNotShown(shownProductName: string, hiddenProductName: string) {
        // the list must be loaded first, otherwise the "not shown" check passes on an empty page
        await this.verifyProductListVisible();
        await expect(this.productCard(shownProductName)).toBeVisible();
        await expect(this.productCard(hiddenProductName)).toHaveCount(0);
    };

};    