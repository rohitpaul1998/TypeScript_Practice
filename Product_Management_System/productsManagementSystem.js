"use strict";
/**
 *
 *  PRODUCT MANAGEMENT SYSTEM
 * @Features
View all products
View individual product details
Add a new product
Edit product details
Delete a product
Search products by name
Sorting products
Filter products by category


@Product_fields

Product ID
Product Name
Description
Price
Category
Stock
Availability Status
Created Date
 *
 *
 *
 * @NOTES
 * CRUD operation using mostly functions, arrays, and objects.
 * Improvement to be done: using API calls to fetch data.
 *
 * @Code_Structure
 * 1. Describing what a product is
 * 2. Inserting Data manually
 * 3. Get all products and get one product by its ID
 * 4. Adding a new product
 * 5. Editing a product
 *
 *
 *
 */
// Creating the product objects
let products = [
    {
        productID: 100,
        productName: "Sony WH-1000XM5 Headphones",
        description: "Wireless noise-canceling over-ear headphones with 30-hour battery life.",
        price: 348.00,
        category: "Electronics",
        stock: 45,
        availabilityStatus: "In Stock",
        createdDate: new Date("2024-03-15")
    },
    {
        productID: 101,
        productName: "Logitech MX Master 3S",
        description: "Ergonomic wireless performance mouse with ultra-fast scrolling.",
        price: 99.99,
        category: "Accessories",
        stock: 120,
        availabilityStatus: "In Stock",
        createdDate: new Date("2024-06-22")
    },
    {
        productID: 102,
        productName: "Hydro Flask 32 oz Wide Mouth",
        description: "Insulated stainless steel water bottle with leakproof straw lid.",
        price: 44.95,
        category: "Home & Kitchen",
        stock: 0,
        availabilityStatus: "Out of Stock",
        createdDate: new Date("2025-01-10")
    },
    {
        productID: 103,
        productName: "Nike Air Force 1 '07",
        description: "Classic low-top leather sneakers with responsive Air cushioning.",
        price: 115.00,
        category: "Footwear",
        stock: 8,
        availabilityStatus: "In Stock",
        createdDate: new Date("2025-08-05")
    }
];
// Creating nextId to act as an incremental counter.
/**
 * @notes
 * If we use products.length + something, when calling delete function, letngth can go down and the product that already has its id can be utilized as the next id
 * this can create duplicates.
 */
let nextId = 104;
// Test - checking count of the products
// console.log(products.length);
/**
 * @Questions
 * 1. Why do we declare product with let and productId with readonly?
 * 2. Why does category use a union of exact words instead of string?
 *
 * @Answers
 * 1. We declare products with let because of the delete function.
 * In this function, we use .filter() method and build a new array without a specific product.
 * Then replace this new array with the old one. Doing this with let is allowed but const forbids this.
 *
 * 2. I listed the exact category names that are allowed. If someone types a category wrong in the data,
 * TypeScript shows an error before the code even runs. If I had used plain string, the wrong spelling would be accepted,
 * and when I filter products by category, that product would quietly be left out, with no error to warn me.
 *
 */
// View all products and view individual product
/**
 * @Notes_View_All_Products
 * This returns full list of products. Here i am using array spread
 */
function getAllProducts() {
    return [...products];
}
// console.log(getAllProducts()); - testing out
/**
 * @Notes_View_Individual_Product_By_Id
 * This will return individual product by its id. We use .find() array method and compare if that id exists. If not, we let the user know that it doesnt.
 */
// Get individual product details
const getIndividualProductByItsId = (id) => {
    return products.find((prod) => prod.productID === id);
};
// checking if same product exists or not. To be used in the addProduct()
function checkingIfSameProductExists(newProdName) {
    // checking if same product exists here: returns true or false
    const checker = newProdName.trim().toLowerCase();
    return products.some((newProd) => newProd.productName.toLowerCase() === checker);
}
// Checking to see the availability status from the stock
function getAvailabilityStatusFromStock(stockValue) {
    if (stockValue <= 0) {
        return "Out of Stock";
    }
    return "In Stock";
}
//Adding a product
const addProduct = (newProduct) => {
    //code here
    if (newProduct.newProductName.trim() === "") {
        console.log("WARNING: Please enter a valid Product name!");
        return undefined;
    }
    else if (checkingIfSameProductExists(newProduct.newProductName)) {
        console.log("WARNING: This Product already exists!");
        return undefined;
    }
    else if (newProduct.newProductPrice <= 0) {
        console.log("WARNING: Please enter a valid price. No free Products!");
        return undefined;
    }
    else if (newProduct.newProductStock < 0 || !Number.isInteger(newProduct.newProductStock)) {
        console.log("WARNING: Please enter a valid stock number.");
        return undefined;
    }
    else {
        // copying newProduct to the properties fields of Product array
        const productToAdd = {
            productID: nextId,
            productName: newProduct.newProductName.trim(),
            description: newProduct.newProductDescription.trim(),
            price: newProduct.newProductPrice,
            category: newProduct.newProductCategory,
            stock: newProduct.newProductStock,
            availabilityStatus: getAvailabilityStatusFromStock(newProduct.newProductStock),
            createdDate: new Date()
        };
        // pushing this new product to the products array
        products.push(productToAdd);
        nextId++;
        return productToAdd;
    }
};
// Test cases to add products
addProduct({ newProductName: "Sony Bravia 4K OLED", newProductCategory: "Electronics", newProductDescription: "Immerse yourself in the true meaning of High Definition.", newProductPrice: 229.99, newProductStock: 10 });
addProduct({ newProductName: "Air Jordans 10 Max", newProductCategory: "Footwear", newProductDescription: "Comfort has a new meaning now: Jordans. Soft. Athletic. Makes you feel like Usain Bolt himself.", newProductPrice: 99.99, newProductStock: 100 });
addProduct({ newProductName: "Anker USB-C Charging Cable 2m", newProductCategory: "Accessories", newProductDescription: "Braided fast-charging cable for phones and laptops.", newProductPrice: 15.99, newProductStock: 200 });
addProduct({ newProductName: "Prestige Pressure Cooker 5L", newProductCategory: "Home & Kitchen", newProductDescription: "Stainless steel pressure cooker with safety valve.", newProductPrice: 54.99, newProductStock: 5 });
// console.log(getAllProducts());
// Test cases to view individual products
const data = 107;
function testingProducts() {
    const testProduct = getIndividualProductByItsId(data);
    if (testProduct === undefined) {
        console.log("WARNING: Please enter a valid ID.");
    }
    else {
        console.log(testProduct);
    }
}
// calling above function
testingProducts();
