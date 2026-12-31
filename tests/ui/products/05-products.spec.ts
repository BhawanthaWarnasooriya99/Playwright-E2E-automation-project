import { test, expect } from '../../../src/fixtures/baseTest';
import { BLUE_TOP, LOWERCASE_SEARCH_TERM, NON_EXISTENT_SEARCH_TERM, POLO_BRAND, SEARCH_TERM, SLEEVELESS_DRESS_NAME, WOMEN_DRESS_CATEGORY } from '../../../src/test-data/static/products';

test.describe('Products Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
    });

    test('1. Verify that the Products page opens from the navbar', async ({ productsPage, page }) => {
        await productsPage.verifyHomePageIsLoaded();
        await productsPage.clicknNavbarProductsButton();
        await productsPage.verifytheProductPageURL();
        await expect(page).toHaveTitle('Automation Exercise - All Products');
        await productsPage.verifyAllProductsHeaderTextVisible();
    });

    test('2. Verify that the product list is displayed on the Products page', async ({ productsPage, page }) => {
        await productsPage.clicknNavbarProductsButton();
        await productsPage.verifytheProductPageURL();
        await productsPage.verifyProductListVisible();
        await productsPage.verifyFirstProductCardDetails();
    });

    test('3. Verify that searching for a product shows relevant results', async ({ productsPage }) => {
        await productsPage.clicknNavbarProductsButton();
        await productsPage.verifytheProductPageURL();
        await productsPage.enterSearchTerm(SEARCH_TERM);
        await productsPage.clickSearchProductButton();
        await productsPage.verifySearchResultsPageLoaded(SEARCH_TERM);
        await productsPage.verifySearchResults(SEARCH_TERM);
    });

    test('4. Verify that searching for a non-existent product shows no results', async ({ productsPage }) => {
        await productsPage.clicknNavbarProductsButton();
        await productsPage.verifytheProductPageURL();
        await productsPage.enterSearchTerm(NON_EXISTENT_SEARCH_TERM);
        await productsPage.clickSearchProductButton();
        await productsPage.verifySearchResultsPageLoaded(NON_EXISTENT_SEARCH_TERM);
        await productsPage.verifyNoSearchResults();
    });

    test('5. Verify that clicking View Product opens the product details page', async ({ productsPage, productDetailsPage }) => {
        await productsPage.openProductsPage();
        await productsPage.verifyViewProductLinkVisible(BLUE_TOP.name);
        await productsPage.clickViewProduct(BLUE_TOP.name);
        await productDetailsPage.verifyProductDetailsPageLoaded(BLUE_TOP.id, BLUE_TOP.name);
    });

    test('6. Verify that the product details page shows name, category, price, availability, condition and brand', async ({ productDetailsPage }) => {
        await productDetailsPage.openProductDetailsPage(BLUE_TOP.id);
        await productDetailsPage.verifyProductNameVisible(BLUE_TOP.name);
        await productDetailsPage.verifyProductInformation(BLUE_TOP);
    });

    test('7. Verify that filtering by a category shows that categorys products', async ({ productsPage }) => {
        const { name, subcategories, subcategory } = WOMEN_DRESS_CATEGORY;

        await productsPage.openProductsPage();
        await productsPage.clickCategory(name);
        await productsPage.verifyCategoryExpanded(name, subcategories);
        await productsPage.clickSubcategory(name, subcategory);
        await productsPage.verifyFilteredProductsPageLoaded(WOMEN_DRESS_CATEGORY);
        await productsPage.verifyProductShownAndNotShown(SLEEVELESS_DRESS_NAME, BLUE_TOP.name);
    });

    test('8. Verify that filtering by a brand shows that brand\'s products', async ({ productsPage }) => {
        await productsPage.openProductsPage();
        await productsPage.verifyBrandListVisible();
        await productsPage.clickBrand(POLO_BRAND.name);
        await productsPage.verifyFilteredProductsPageLoaded(POLO_BRAND);
        await productsPage.verifyProductShownAndNotShown(BLUE_TOP.name, SLEEVELESS_DRESS_NAME);
    });

    test('9. Verify that searching in lowercase finds the same products', async ({ productsPage }) => {
        await productsPage.openProductsPage();
        await productsPage.enterSearchTerm(SEARCH_TERM);
        await productsPage.clickSearchProductButton();
        await productsPage.verifySearchResultsPageLoaded(SEARCH_TERM);
        const recordedNames = await productsPage.getProductNames();

        await productsPage.openProductsPage();
        await productsPage.enterSearchTerm(LOWERCASE_SEARCH_TERM);
        await productsPage.clickSearchProductButton();
        await productsPage.verifySearchResultsPageLoaded(LOWERCASE_SEARCH_TERM);
        await productsPage.verifyProductNames(recordedNames);
    });
});
