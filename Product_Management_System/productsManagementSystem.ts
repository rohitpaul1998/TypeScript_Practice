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


// Describing a product
type Product = {
    readonly productID: number,
    productName: string,
    description: string,
    price: number,
    category: Category,
    stock: number,
    availabilityStatus: Availability,
    readonly createdDate: Date
}

// Describing category and availability
type Category = "Electronics" | "Accessories" | "Home & Kitchen" | "Footwear"
type Availability = "In Stock" | "Out of Stock"

// Creating the product objects
let products: Product[] = [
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
]

// Creating nextId to act as an incremental counter.
/**
 * @notes
 * If we use products.length + something, when calling delete function, letngth can go down and the product that already has its id can be utilized as the next id
 * this can create duplicates.
 */
let nextId: number = 104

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

function getAllProducts(): Product[] {
    return [...products]
}
// console.log(getAllProducts()); - testing out


/**
 * @Notes_View_Individual_Product_By_Id
 * This will return individual product by its id. We use .find() array method and compare if that id exists. If not, we let the user know that it doesnt.
 */
// Get individual product details
const getIndividualProductByItsId = (id: number): Product | undefined => {
    return products.find((prod) => prod.productID === id)
}
// console.log(getProductByItsId(500));





/**
 * 
 * Adding a new product
 * 
 * @Notes
 * Here I am adding a new product with basic syntax. Here's the logic I followed:
 * 1. Describe the new product, its content and stuff
 * 2. Check if the same product exists or not
 * 2a. If the same exists, give an error message
 * 3. What if the name is empty, the price is 0 or negative number or the stock is -3. These should give error message too.
 * 4. Build the product
 * 5. Add it to the array 
 * 
 * @Once_done
 * 1. Once added, check if user is able to view the new product alongside other products
 * 2. Check if the individual new product details is able to be displayed
 */

type NewProduct = {
    newProductName: string,
    newProductDescription: string,
    newProductPrice: number,
    newProductCategory: Category,
    newProductStock: number
}


// checking if same product exists or not. To be used in the addProduct()
function checkingIfSameProductExists (newProdName: string): boolean {
    // checking if same product exists here: returns true or false
   const checker = newProdName.trim().toLowerCase()
   return products.some((newProd) => newProd.productName.toLowerCase() === checker)
}

// Checking to see the availability status from the stock
function getAvailabilityStatusFromStock(stockValue: number): Availability {
    if (stockValue <= 0){
        return "Out of Stock"
    }
    return "In Stock"
}

//Adding a product
const addProduct = (newProduct: NewProduct): Product | undefined => {
    //code here
    if (newProduct.newProductName.trim() === "") {
        console.log("WARNING: Please enter a valid Product name!");
        return undefined
    } else if (checkingIfSameProductExists(newProduct.newProductName)){
        console.log("WARNING: This Product already exists!");
        return undefined
    }  else if (newProduct.newProductPrice <= 0) {
        console.log("WARNING: Please enter a valid price. No free Products!");
        return undefined
    } else if (newProduct.newProductStock < 0 || !Number.isInteger(newProduct.newProductStock)){
        console.log("WARNING: Please enter a valid stock number.");
        return undefined
    } else {
        // copying newProduct to the properties fields of Product array
        const productToAdd: Product = {
            productID: nextId,
            productName: newProduct.newProductName.trim(),
            description: newProduct.newProductDescription.trim(),
            price: newProduct.newProductPrice,
            category: newProduct.newProductCategory,
            stock: newProduct.newProductStock,
            availabilityStatus: getAvailabilityStatusFromStock(newProduct.newProductStock),
            createdDate: new Date()
        }

        // pushing this new product to the products array
        products.push(productToAdd)
        nextId++
        return productToAdd
    }        
}


// Test cases to add products
addProduct({newProductName: "Sony Bravia 4K OLED", newProductCategory: "Electronics", newProductDescription: "Immerse yourself in the true meaning of High Definition.", newProductPrice: 229.99, newProductStock: 10})
addProduct({newProductName: "Air Jordans 10 Max", newProductCategory: "Footwear", newProductDescription: "Comfort has a new meaning now: Jordans. Soft. Athletic. Makes you feel like Usain Bolt himself.", newProductPrice: 99.99, newProductStock: 100})
addProduct({newProductName: "Anker USB-C Charging Cable 2m", newProductCategory: "Accessories", newProductDescription: "Braided fast-charging cable for phones and laptops.", newProductPrice: 15.99, newProductStock: 200})
addProduct({newProductName: "Prestige Pressure Cooker 5L", newProductCategory: "Home & Kitchen", newProductDescription: "Stainless steel pressure cooker with safety valve.", newProductPrice: 54.99, newProductStock: 5})
// console.log(getAllProducts());

// Test cases to view individual products
const data = 107
function testingProducts():void {
    const testProduct = getIndividualProductByItsId(data)
    if (testProduct === undefined){
    console.log("WARNING: Please enter a valid ID.");
    } else {
        console.log(testProduct);
    }
}
// calling above function
// testingProducts()




/**
 * 
 * Editing a product
 * 
 * @Notes
 * Here i would like to edit a product that already exists in the products array. How do i do that?
 * 1. Find the product by id                             → getProductByItsId
 * 2. Not found? warn and stop                           → if (=== undefined) ... return undefined
 * 3. For each change that was provided, validate it:   → if (changes.price !== undefined && changes.price <= 0) ...
 * 4. Apply each change that was provided                → product.price = changes.price
 * 5. If stock changed, update the status                → your helper
 * 6. Return the updated product                         → return product
 * 
 * 
 */


// describing the changes type..
// using optional ? here since user will want to have the ability to update any field they choose and not all
// so for example productName?: string either returns string or undefined
type ProductChanges = {
    productName?: string,
    description?: string,
    price?: number,
    category?: Category,
    stock?: number
}

// Updating a product..
function updateProduct(id: number, change: ProductChanges): Product | undefined {
    // getting the individual product Id
    const product = getIndividualProductByItsId(id)

    // incase there there's an incorrect id
    if (product === undefined){
        console.log("WARNING: Please enter a valid Product ID!")
        return undefined
    }

    // validating every provided change before changing anything 
    if (change.productName !== undefined) {
        const newName = change.productName.trim()
        if (newName === "") {
            console.log("WARNING: Product name cannot be empty.");
            return undefined
        }
        // another product (not this one) already has this name?
        const nameTakenByAnother = products.some(
            (prod) => prod.productID !== id && prod.productName.toLowerCase() === newName.toLowerCase()
        )
        if (nameTakenByAnother) {
            console.log(`WARNING: Another product is already named "${newName}".`);
            return undefined
        }
    }
    if (change.description !== undefined && change.description.trim() === "") {
        console.log("WARNING: Description cannot be empty.");
        return undefined
    }
    if (change.price !== undefined && change.price <= 0) {
        console.log("WARNING: Please enter a valid price. No free Products!");
        return undefined
    }
    if (change.stock !== undefined && (change.stock < 0 || !Number.isInteger(change.stock))) {
        console.log("WARNING: Please enter a valid stock number.");
        return undefined
    }

    // all checks passed. now im applying each provided change
    if (change.productName !== undefined) {
        product.productName = change.productName.trim()
    }
    if (change.description !== undefined) {
        product.description = change.description.trim()
    }
    if (change.price !== undefined) {
        product.price = change.price
    }
    if (change.category !== undefined) {
        product.category = change.category
    }
    if (change.stock !== undefined) {
        product.stock = change.stock
        product.availabilityStatus = getAvailabilityStatusFromStock(change.stock)   // status follows stock
    }

    // returning the updated product
    return product

}



/**
 * Deleting a product
 * 1. Find the product by id – not found? warn and stop
 * 2. Rebuild the array with every product EXCEPT this one
 * 3. Return the deleted product
 */
function deleteProduct(id: number): Product | undefined {
    const product = getIndividualProductByItsId(id)
    if (product === undefined) {
        console.log("WARNING: Please enter a valid Product ID!");
        return undefined
    }

    products = products.filter((prod) => prod.productID !== id)
    return product
}


/**
 * Searching products by name
 * Case-insensitive, matches any part of the name ("sony" finds "Sony WH-1000XM5 Headphones")
 */
function searchProductsByName(searchText: string): Product[] {
    const text = searchText.trim().toLowerCase()
    if (text === "") {
        return []
    }
    return products.filter((prod) => prod.productName.toLowerCase().includes(text))
}


/**
 * Filtering products by category
 */
function filterProductsByCategory(category: Category): Product[] {
    return products.filter((prod) => prod.category === category)
}


/**
 * Sorting products
 * Each function sorts a COPY, so the original products array stays in its original order.
 */

// Sort by price – low to high
function sortByPriceLowToHigh(): Product[] {
    return [...products].sort((a, b) => a.price - b.price)
}

// Sort by price – high to low
function sortByPriceHighToLow(): Product[] {
    return [...products].sort((a, b) => b.price - a.price)
}

// Sort by name – A to Z
function sortByNameAToZ(): Product[] {
    return [...products].sort((a, b) => a.productName.localeCompare(b.productName))
}


// ===== TESTS =====

// UPDATE
console.log(updateProduct(101, { price: 89.99 }));                              // price changes
console.log(updateProduct(105, { stock: 0 }));                                  // Anker cable → Out of Stock
console.log(updateProduct(102, { stock: 30 }));                                 // Hydro Flask → In Stock
console.log(updateProduct(101, { productName: "Sony WH-1000XM5 Headphones" })); // WARN: name taken
console.log(updateProduct(101, { price: -5 }));                                 // WARN: price
console.log(updateProduct(999, { price: 10 }));                                 // WARN: not found

// DELETE
console.log(deleteProduct(102));      // returns the deleted product
console.log(deleteProduct(999));      // WARN: not found
console.table(getAllProducts());      // 102 is gone

// SEARCH, FILTER, SORT
console.table(searchProductsByName("sony"));             // Sony headphones + Sony Bravia
console.table(filterProductsByCategory("Footwear"));
console.table(sortByPriceLowToHigh());
console.table(sortByPriceHighToLow());
console.table(sortByNameAToZ());