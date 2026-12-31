/*fixed values that never change (product names, messages) */

//search term that matches several products by name
export const SEARCH_TERM = 'Saree';

//search term that matches no product
export const NON_EXISTENT_SEARCH_TERM = 'zzzxyz';

//same term as SEARCH_TERM in lowercase, to check that search ignores case
export const LOWERCASE_SEARCH_TERM = 'saree';

//product used by the product details and brand filter tests
export const BLUE_TOP = {
    id: 1,
    name: 'Blue Top',
    category: 'Women > Tops',
    price: 'Rs. 500',
    availability: 'In Stock',
    condition: 'New',
    brand: 'Polo',
};

//product that is in the Women > Dress category and not in the Polo brand
export const SLEEVELESS_DRESS_NAME = 'Sleeveless Dress';

//category used by the category filter test
export const WOMEN_DRESS_CATEGORY = {
    name: 'Women',
    subcategories: ['Dress', 'Tops', 'Saree'],
    subcategory: 'Dress',
    url: '/category_products/1',
    title: 'Automation Exercise - Dress Products',
    heading: 'Women - Dress Products',
    breadcrumb: 'Women > Dress',
};

//brand used by the brand filter test
export const POLO_BRAND = {
    name: 'Polo',
    url: '/brand_products/Polo',
    title: 'Automation Exercise - Polo Products',
    heading: 'Brand - Polo Products',
    breadcrumb: 'Polo',
};
