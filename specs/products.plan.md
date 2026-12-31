# Products Page Test Plan

## Application Overview

Small plan for https://automationexercise.com Products page: navigation, product list, search. All tests start from the home page in a fresh state, need no account, and submit no form except product search. Implement in tests/ui/products/05-products.spec.ts (single grouped file), importing test/expect from src/fixtures/baseTest.ts, using the productsPage fixture, navigating with waitUntil 'domcontentloaded', no waitForTimeout. Search terms go in src/test-data/static/. Prefer role/label/text locators. Observed: the site may show ad iframes/console errors, which are not test failures.

## Test Scenarios

### 1. Products Page

**Seed:** `tests/seed.spec.ts`

#### 1.1. 1. Verify that the Products page opens from the navbar

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Navigate to https://automationexercise.com/ (waitUntil domcontentloaded)
    - expect: Home page loads
  2. Click the 'Products' link in the top navbar
    - expect: URL is https://automationexercise.com/products
    - expect: Page title is 'Automation Exercise - All Products'
    - expect: Heading 'All Products' is visible (rendered uppercase via CSS)

#### 1.2. 2. Verify that the product list is displayed on the Products page

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products
    - expect: Product cards are displayed (34 at time of exploration; assert count > 0)
  2. Inspect the first product card (e.g. 'Blue Top', 'Rs. 500')
    - expect: Card shows a non-empty name and a price in the form 'Rs. <number>'
    - expect: Card has an 'Add to cart' control and a 'View Product' link (href /product_details/<id>)

#### 1.3. 3. Verify that searching for a product shows relevant results

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products and type 'Saree' into the search box (placeholder 'Search Product')
    - expect: Search box accepts the text
  2. Click the search submit button
    - expect: URL contains ?search=<term>
    - expect: Heading 'Searched Products' is visible
    - expect: At least one result is shown and every result name contains the search term (use a term that matches by name, e.g. 'Saree' returns the 3 sarees; 'Blue Top' returns Blue Top)
    - expect: Each result has price, 'Add to cart' and 'View Product'

#### 1.4. 4. Verify that searching for a non-existent product shows no results

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products, type 'zzzxyz' into the search box and click the submit button
    - expect: URL contains ?search=zzzxyz
    - expect: Heading 'Searched Products' is visible
    - expect: Zero product cards are displayed and no error page appears

#### 1.5. 5. Verify that clicking View Product opens the product details page

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products (waitUntil domcontentloaded)
    - expect: The 'Blue Top' card has a 'View Product' link
  2. Click 'View Product' on the 'Blue Top' card
    - expect: URL is https://automationexercise.com/product_details/1
    - expect: Page title is 'Automation Exercise - Product Details'
    - expect: Heading 'Blue Top' is visible

#### 1.6. 6. Verify that the product details page shows name, category, price, availability, condition and brand

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /product_details/1 (waitUntil domcontentloaded)
    - expect: Heading 'Blue Top' is visible
  2. Inspect the product information panel
    - expect: 'Category: Women > Tops' is visible
    - expect: Price 'Rs. 500' is visible
    - expect: 'Availability: In Stock' is visible
    - expect: 'Condition: New' is visible
    - expect: 'Brand: Polo' is visible

#### 1.7. 7. Verify that filtering by a category shows that category's products

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products and click 'Women' under 'Category' in the left sidebar
    - expect: The panel expands with links 'Dress', 'Tops' and 'Saree'
  2. Click 'Dress'
    - expect: URL is https://automationexercise.com/category_products/1
    - expect: Page title is 'Automation Exercise - Dress Products'
    - expect: Heading 'Women - Dress Products' is visible (rendered uppercase via CSS)
    - expect: Breadcrumb shows 'Women > Dress'
    - expect: At least one product is shown, including 'Sleeveless Dress'
    - expect: 'Blue Top' is not shown

#### 1.8. 8. Verify that filtering by a brand shows that brand's products

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products
    - expect: 'Brands' list is visible in the left sidebar
  2. Click 'Polo' in the Brands list (link text also includes a product count, so do not match the count)
    - expect: URL is https://automationexercise.com/brand_products/Polo
    - expect: Page title is 'Automation Exercise - Polo Products'
    - expect: Heading 'Brand - Polo Products' is visible (rendered uppercase via CSS)
    - expect: Breadcrumb shows 'Polo'
    - expect: At least one product is shown, including 'Blue Top'
    - expect: 'Sleeveless Dress' is not shown

#### 1.9. 9. Verify that searching in lowercase finds the same products

**File:** `tests/ui/products/05-products.spec.ts`

**Steps:**
  1. Open /products, search for 'Saree' and record the result names
    - expect: At least one result is shown
  2. Open /products again, type 'saree' into the search box and click the submit button
    - expect: URL contains ?search=saree
    - expect: Heading 'Searched Products' is visible
    - expect: Result names are the same as those recorded for 'Saree' (observed: 'Cotton Silk Hand Block Print Saree', 'Rust Red Linen Saree', 'Beautiful Peacock Blue Cotton Linen Saree')
