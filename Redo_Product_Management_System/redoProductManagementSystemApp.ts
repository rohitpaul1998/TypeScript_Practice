// /**
//  * 
//  * A REDO OF THE PMS APP 
//  * 
//  */

// // describing a product..
// type Product = {
//     readonly productId: number,
//     productName: string,
//     description: string,
//     price: number,
//     category: "Electronics" | "Vehicles" | "Home & Kitchen",
//     stock: number,
//     availablityStatus: "In Stock" | "Out of Stock",
//     createdDate: string
// }

// // creating sample product objects..
// let products: Product[] = [
//     {
//         productId: 100,
//         productName: "Samsung Galaxy S24",
//         description: "6.2-inch AMOLED smartphone with 128GB storage and triple camera.",
//         price: 799.99,
//         category: "Electronics",
//         stock: 35,
//         availablityStatus: "In Stock",
//         createdDate: "2025-06-12"
//     },
//     {
//         productId: 101,
//         productName: "Honda Activa 6G",
//         description: "110cc automatic scooter with smooth ride and great mileage.",
//         price: 1050.00,
//         category: "Vehicles",
//         stock: 0,
//         availablityStatus: "Out of Stock",
//         createdDate: "2025-09-03"
//     },
//     {
//         productId: 102,
//         productName: "Philips Air Fryer XL",
//         description: "6.2L rapid-air fryer for oil-free cooking.",
//         price: 129.99,
//         category: "Home & Kitchen",
//         stock: 40,
//         availablityStatus: "In Stock",
//         createdDate: "2026-01-20"
//     }
// ]


// // creating counter variable so i can use this every time a new product object is created..
// let nextId: number = 103

// // descibe a new product without id or the created date..
// type NewProduct = {
//     newProductName: string,
//     newDescription: string,
//     newPrice: number,
//     newCategory: "Electronics" | "Vehicles" | "Home & Kitchen",
//     newStock: number,
//     newAvailablityStatus: "In Stock" | "Out of Stock",
//     newCreatedDate: string
// }

// /**
//  * 
//  * ADD PRODUCT
//  *  
//  */ 
// const addProduct = (newProduct: NewProduct): Product | undefined => {
//     // check if item name has spaces in its itemName
//     if (newProduct.newProductName.trim() === ""){
//         console.log("WARNING: Product name cannot be empty.");
//         return undefined
//     }
//     // checking if item price is less than 0 or if its a NaN..
//     if ((newProduct.newPrice <= 0) && (Number.isNaN(newProduct.newPrice))){
//         console.log(`WARNING: ${newProduct.newPrice} is not a valid amount.`);
//         return undefined
//     }
//     // checking for any duplicate product names if exists..
//     if (products.some((prod) => prod.productName.toLowerCase() === newProduct.newProductName.toLowerCase())){
//         console.log(`WARNING: ${newProduct.newProductName} already exists.`);
//         return undefined
//     }

//     // this block will execute if above checks are false. Building the object..
//     const builtProduct: Product = {
//         productId: nextId,
//         productName: newProduct.newProductName.trim(),
//         description: newProduct.newDescription.trim(),
//         price: newProduct.newPrice,
//         category: newProduct.newCategory,
//         stock: newProduct.newStock,
//         availablityStatus: newProduct.newAvailablityStatus,
//         createdDate: newProduct.newCreatedDate
//     }
//     // now using above object im pushing to the products array..
//     products.push(builtProduct)
//     nextId++
//     return builtProduct
// }

// // TEST - add products..
// addProduct({newProductName: "Washing Machine", newDescription: "Wash thoroughly and cleanl.", newPrice: 249.99, newCategory: "Home & Kitchen", newStock: 22, newAvailablityStatus: "In Stock", newCreatedDate: "20-DEC-2021"});
// addProduct({newProductName: "Samsung 4k OLED 75 inch TV", newDescription: "Immerse yourself in the true meaning of High Definition.", newPrice: 499.99, newCategory: "Electronics", newStock: 100, newAvailablityStatus: "In Stock", newCreatedDate: "10-OCT-2026"});
// addProduct({newProductName: "TVS 50 Moped", newDescription: "Vintage, classy, and unique of its own.", newPrice: 99.99, newCategory: "Vehicles", newStock: 0, newAvailablityStatus: "Out of Stock", newCreatedDate: "10-JUN-1999"});


// /**
//  * 
//  * VIEW ALL PRODUCTS
//  *  
//  */ 
// const getAllProducts = (): void => {
//     if (products.length === 0){
//         console.log(`WARNING: No products exist.`);
//         return
//     }
//     // loops through and prints all the product objects available
//     products.forEach((prod) => {
//         console.log(prod);
//     })
// }

// // TEST - view all products
// console.log("------- VIEW ALL PRODUCTS -------");
// // getAllProducts()





// /**
//  * 
//  * UPDATE PRODUCT
//  * @NOTES
//  * 1. First need to describe the shape of the edited product
//  * 2. Then build the update product function
//  *  
//  */ 

// type EditedProduct = {
//     newlyEditedProductName?: string,
//     newlyEditedDescription?: string,
//     newlyEditedPrice?: number,
//     newlyEditedCategory?: "Electronics" | "Vehicles" | "Home & Kitchen",
//     newlyEditedStock?: number,
//     newlyEditedAvailablityStatus?: "In Stock" | "Out of Stock",
//     newlyEditedCreatedDate?: string
// }

// const updateProduct = (id: number, editProduct: EditedProduct): Product | undefined => {
//     // first we need to check if the productId for the product we want to update exists..
//     const getProd = products.find((prod) => prod.productId === id)
//     if (getProd === undefined){
//         console.log(`WARNING: ID ${id} does not exist. Please enter a valid ID.`);
//         return undefined
//     }

//     // check if the product name that we may pass is empty..
//     if (editProduct.newlyEditedProductName?.trim() === ""){
//         console.log("WARNING: The product name you want to edit cannot be empty!");
//         return undefined
//     }
//     // check if the edit product name is empty or not..
//     if (editProduct.newlyEditedDescription?.trim() === ""){
//         console.log("WARNING: Description must not be empty!");
//         return undefined
//     }
//     // check if theres a duplicate product name or not..
//     if (products.some((prod) => prod.productName.toLowerCase() === editProduct.newlyEditedProductName?.toLowerCase())){
//         console.log(`WARNING: ${editProduct.newlyEditedProductName} already exists!`);
//         return undefined
//     }
//     // check if the edited price is a 0 or a NaN..
//     if ((typeof editProduct.newlyEditedPrice === "number" )&&(editProduct.newlyEditedPrice <= 0) || (Number.isNaN(editProduct.newlyEditedPrice))){
//         console.log("WARNING: Please enter a valid price.");
//         return undefined
//     }
//     // check if the edited stock number is a NaN
//     if (Number.isNaN(editProduct.newlyEditedStock)){
//         console.log("WARNING: Please enter a valid stock number.");
//         return undefined
//     }

//     // After passing all above checks.. we now make the updates
//     if (editProduct.newlyEditedProductName !== undefined){
//         getProd.productName = editProduct.newlyEditedProductName.trim()
//     }
//     if (editProduct.newlyEditedDescription !== undefined){
//         getProd.description = editProduct.newlyEditedDescription.trim()
//     }
//     if (editProduct.newlyEditedPrice !== undefined){
//         getProd.price = editProduct.newlyEditedPrice
//     }
//     if (editProduct.newlyEditedCategory !== undefined){
//         getProd.category = editProduct.newlyEditedCategory
//     }
//     if (editProduct.newlyEditedStock !== undefined){
//         getProd.stock = editProduct.newlyEditedStock
//     }
//     if (editProduct.newlyEditedAvailablityStatus !== undefined){
//         getProd.availablityStatus = editProduct.newlyEditedAvailablityStatus
//     }
//     if (editProduct.newlyEditedCreatedDate !== undefined){
//         getProd.createdDate = editProduct.newlyEditedCreatedDate
//     }

//     return getProd // this will return the edited product
// }

// // TESTS - try updating products
// // updateProduct(105, {newlyEditedProductName: "TVS 3000 Moped"})
// // updateProduct(105, {newlyEditedPrice: 499.99})

// updateProduct(102, {newlyEditedStock: 0, newlyEditedAvailablityStatus: "Out of Stock"})
// // getAllProducts()




// /**
//  * 
//  * DELETE PRODUCT
//  * 
//  */
// const deleteProduct = (id: number): Product[] | undefined => {
//     // filtering the products array by id and keep the filtered array as new array..
//     const filteredProducts = products.filter((prod) => prod.productId !== id)
//     // check if the original array and new array match in size.. if it does then deletion never happened and the id is invalid..
//     if (products.length === filteredProducts.length){
//         console.log("Error: Delete operation failed!");
//         return undefined
//     } else {
//         products = filteredProducts
//     }

//     return products

// }



// // TESTS - try deleting products..
// // deleteProduct(102)

// // deleteProduct(6896)
// // getAllProducts()


// /**
//  * 
//  * GET INDIVIDUAL PRODUCT DETAILS
//  *  
//  */ 
// const getIndividualProductByItsId = (id: number): Product | undefined => {
//     const getProduct = products.find((prod) => prod.productId === id)
//     if (getProduct === undefined){
//         console.log(`WARNING: ID ${id} does not exist. Please enter a valid ID.`);
//         return undefined
//     }
//     return getProduct
// }

// // TEST - get individual product details..
// // console.log(getIndividualProductByItsId(104));
// // console.log(getIndividualProductByItsId(500));


// /**
//  * 
//  * SEARCH PRODUCTS BY NAME
//  * 
//  */
// const getProductsByItsName = (name: string): Product[] => {
//     const getName = name.trim().toLowerCase()
//     if (getName === ""){
//         console.log("WARNING: Please enter a name.");
//     }
//     return products.filter((prod) => prod.productName.toLowerCase().includes(getName))
// }
// // TEST - searching products by name..
// // console.log(getProductsByItsName("6G"));
// // getAllProducts()



// /**
//  * 
//  * SORTING PRODUCTS 
//  * 
//  * @notes
//  * 1. sort price from high to low
//  * 2. sort price from low to high
//  * 
//  */
// // sorting price high to low
// const sortPriceHighToLow = (): Product[] => {
//     return [...products].sort((a, b) => b.price - a.price)
// }

// // sorting price low to high
// const sortByPriceLowToHigh = (): Product[] => {
//     return [...products].sort((a, b) => a.price - b.price)
// }

// // TEST
// // console.log(sortByPriceLowToHigh());


// /**
//  * 
//  * FILTER PRODUCTS BY CATEGORY
//  * 
//  */
// const getProductsByCategory = (category: string): Product[] | undefined => {
//     const getCat = products.filter((prod) => prod.category.toLowerCase() === category.toLowerCase())
//     if (getCat.length === 0){
//         console.log(`WARNING: Product wit category "${category}" was not found.`);
//     }
//     return getCat
// }

// // TEST - filter products by category..
// console.log(getProductsByCategory("Home & Kitchen"));


/**
 * 
 * A REDO OF THE PMS APP 
 * @NOTES
 * 1. Products are now read from and saved to a JSON file using async programming (fs/promises)
 * 
 */

// importing node.js built-in filesystem module to access files..
import fs from 'fs/promises'

// describing a product..
interface Product {
    readonly productId: number,
    productName: string,
    description: string,
    price: number,
    category: "Electronics" | "Vehicles" | "Home & Kitchen",
    stock: number,
    availablityStatus: "In Stock" | "Out of Stock",
    createdDate: string
}

// storing the relative path of the file to a constant...
const FILE_LOCATION = "./products.json"

// creating an empty array.. to be filled with data from the JSON file later..
let products: Product[] = []


// creating counter variable so i can use this every time a new product object is created..
let nextId: number = 103


// using async programming, i am now reading the JSON file 
const loadProducts = async (): Promise<void> => {
    try {
        // reading the file based on the location and format + parsing it in JSON and storing it to the array 'products'
        const readProducts = await fs.readFile(FILE_LOCATION, "utf-8")
        products = JSON.parse(readProducts)

        // now looping thru the array of objects to check if the id present is greater than the nextId counter. If so, we increment nextId
        products.forEach((prod) => {
            if (prod.productId >= nextId){
                nextId = prod.productId + 1
            }
        })
    } catch (error) {
        console.log("Error reading products: ", error);
    }
}

// function to save products..
const saveProducts = async (): Promise<void> => {
    try {
        const saveProduct = JSON.stringify(products)
        await fs.writeFile(FILE_LOCATION, saveProduct)
    } catch (error) {
        console.log("Error saving products: ", error);
    }
}

// descibe a new product without id or the created date..
interface NewProduct {
    newProductName: string,
    newDescription: string,
    newPrice: number,
    newCategory: "Electronics" | "Vehicles" | "Home & Kitchen",
    newStock: number,
    newAvailablityStatus: "In Stock" | "Out of Stock",
    newCreatedDate: string
}

/**
 * 
 * ADD PRODUCT
 *  
 */ 
const addProduct = async (newProduct: NewProduct): Promise<Product | undefined> => {
    // check if item name has spaces in its itemName
    if (newProduct.newProductName.trim() === ""){
        console.log("WARNING: Product name cannot be empty.");
        return undefined
    }
    // checking if item price is less than 0 or if its a NaN..
    if ((newProduct.newPrice <= 0) && (Number.isNaN(newProduct.newPrice))){
        console.log(`WARNING: ${newProduct.newPrice} is not a valid amount.`);
        return undefined
    }
    // checking for any duplicate product names if exists..
    if (products.some((prod) => prod.productName.toLowerCase() === newProduct.newProductName.toLowerCase())){
        console.log(`WARNING: ${newProduct.newProductName} already exists.`);
        return undefined
    }

    // this block will execute if above checks are false. Building the object..
    const builtProduct: Product = {
        productId: nextId,
        productName: newProduct.newProductName.trim(),
        description: newProduct.newDescription.trim(),
        price: newProduct.newPrice,
        category: newProduct.newCategory,
        stock: newProduct.newStock,
        availablityStatus: newProduct.newAvailablityStatus,
        createdDate: newProduct.newCreatedDate
    }
    // now using above object im pushing to the products array..
    products.push(builtProduct)
    nextId++
    await saveProducts()
    return builtProduct
}


/**
 * 
 * VIEW ALL PRODUCTS
 *  
 */ 
const getAllProducts = (): void => {
    if (products.length === 0){
        console.log(`WARNING: No products exist.`);
        return
    }
    // loops through and prints all the product objects available
    products.forEach((prod) => {
        console.log(prod);
    })
}


/**
 * 
 * UPDATE PRODUCT
 * @NOTES
 * 1. First need to describe the shape of the edited product
 * 2. Then build the update product function
 *  
 */ 

interface EditedProduct {
    newlyEditedProductName?: string,
    newlyEditedDescription?: string,
    newlyEditedPrice?: number,
    newlyEditedCategory?: "Electronics" | "Vehicles" | "Home & Kitchen",
    newlyEditedStock?: number,
    newlyEditedAvailablityStatus?: "In Stock" | "Out of Stock",
    newlyEditedCreatedDate?: string
}

const updateProduct = async (id: number, editProduct: EditedProduct): Promise<Product | undefined> => {
    // first we need to check if the productId for the product we want to update exists..
    const getProd = products.find((prod) => prod.productId === id)
    if (getProd === undefined){
        console.log(`WARNING: ID ${id} does not exist. Please enter a valid ID.`);
        return undefined
    }

    // check if the product name that we may pass is empty..
    if (editProduct.newlyEditedProductName?.trim() === ""){
        console.log("WARNING: The product name you want to edit cannot be empty!");
        return undefined
    }
    // check if the edit product name is empty or not..
    if (editProduct.newlyEditedDescription?.trim() === ""){
        console.log("WARNING: Description must not be empty!");
        return undefined
    }
    // check if theres a duplicate product name or not..
    if (products.some((prod) => prod.productName.toLowerCase() === editProduct.newlyEditedProductName?.toLowerCase())){
        console.log(`WARNING: ${editProduct.newlyEditedProductName} already exists!`);
        return undefined
    }
    // check if the edited price is a 0 or a NaN..
    if ((typeof editProduct.newlyEditedPrice === "number" )&&(editProduct.newlyEditedPrice <= 0) || (Number.isNaN(editProduct.newlyEditedPrice))){
        console.log("WARNING: Please enter a valid price.");
        return undefined
    }
    // check if the edited stock number is a NaN
    if (Number.isNaN(editProduct.newlyEditedStock)){
        console.log("WARNING: Please enter a valid stock number.");
        return undefined
    }

    // After passing all above checks.. we now make the updates
    if (editProduct.newlyEditedProductName !== undefined){
        getProd.productName = editProduct.newlyEditedProductName.trim()
    }
    if (editProduct.newlyEditedDescription !== undefined){
        getProd.description = editProduct.newlyEditedDescription.trim()
    }
    if (editProduct.newlyEditedPrice !== undefined){
        getProd.price = editProduct.newlyEditedPrice
    }
    if (editProduct.newlyEditedCategory !== undefined){
        getProd.category = editProduct.newlyEditedCategory
    }
    if (editProduct.newlyEditedStock !== undefined){
        getProd.stock = editProduct.newlyEditedStock
    }
    if (editProduct.newlyEditedAvailablityStatus !== undefined){
        getProd.availablityStatus = editProduct.newlyEditedAvailablityStatus
    }
    if (editProduct.newlyEditedCreatedDate !== undefined){
        getProd.createdDate = editProduct.newlyEditedCreatedDate
    }

    await saveProducts()
    return getProd // this will return the edited product
}


/**
 * 
 * DELETE PRODUCT
 * 
 */
const deleteProduct = async (id: number): Promise<Product[] | undefined> => {
    // filtering the products array by id and keep the filtered array as new array..
    const filteredProducts = products.filter((prod) => prod.productId !== id)
    // check if the original array and new array match in size.. if it does then deletion never happened and the id is invalid..
    if (products.length === filteredProducts.length){
        console.log("Error: Delete operation failed!");
        return undefined
    } else {
        products = filteredProducts
    }

    await saveProducts()
    return products

}


/**
 * 
 * GET INDIVIDUAL PRODUCT DETAILS
 *  
 */ 
const getIndividualProductByItsId = (id: number): Product | undefined => {
    const getProduct = products.find((prod) => prod.productId === id)
    if (getProduct === undefined){
        console.log(`WARNING: ID ${id} does not exist. Please enter a valid ID.`);
        return undefined
    }
    return getProduct
}


/**
 * 
 * SEARCH PRODUCTS BY NAME
 * 
 */
const getProductsByItsName = (name: string): Product[] => {
    const getName = name.trim().toLowerCase()
    if (getName === ""){
        console.log("WARNING: Please enter a name.");
    }
    return products.filter((prod) => prod.productName.toLowerCase().includes(getName))
}


/**
 * 
 * SORTING PRODUCTS 
 * 
 * @notes
 * 1. sort price from high to low
 * 2. sort price from low to high
 * 
 */
// sorting price high to low
const sortPriceHighToLow = (): Product[] => {
    return [...products].sort((a, b) => b.price - a.price)
}

// sorting price low to high
const sortByPriceLowToHigh = (): Product[] => {
    return [...products].sort((a, b) => a.price - b.price)
}


/**
 * 
 * FILTER PRODUCTS BY CATEGORY
 * 
 */
const getProductsByCategory = (category: string): Product[] | undefined => {
    const getCat = products.filter((prod) => prod.category.toLowerCase() === category.toLowerCase())
    if (getCat.length === 0){
        console.log(`WARNING: Product wit category "${category}" was not found.`);
    }
    return getCat
}


// Writing an async function to run the tests - loads the JSON file first, then runs the tests
const runApp = async (): Promise<void> => {
    await loadProducts()

    // TEST - add products..
    await addProduct({newProductName: "Washing Machine", newDescription: "Wash thoroughly and cleanl.", newPrice: 249.99, newCategory: "Home & Kitchen", newStock: 22, newAvailablityStatus: "In Stock", newCreatedDate: "20-DEC-2021"});
    await addProduct({newProductName: "Samsung 4k OLED 75 inch TV", newDescription: "Immerse yourself in the true meaning of High Definition.", newPrice: 499.99, newCategory: "Electronics", newStock: 100, newAvailablityStatus: "In Stock", newCreatedDate: "10-OCT-2026"});
    await addProduct({newProductName: "TVS 50 Moped", newDescription: "Vintage, classy, and unique of its own.", newPrice: 99.99, newCategory: "Vehicles", newStock: 0, newAvailablityStatus: "Out of Stock", newCreatedDate: "10-JUN-1999"});

    // TEST - view all products
    console.log("------- VIEW ALL PRODUCTS -------");
    getAllProducts()

    // TESTS - try updating products
    // await updateProduct(105, {newlyEditedProductName: "TVS 3000 Moped"})
    // await updateProduct(105, {newlyEditedPrice: 499.99})

    // await updateProduct(102, {newlyEditedStock: 0, newlyEditedAvailablityStatus: "Out of Stock"})
    // getAllProducts()

    // TESTS - try deleting products..
    // await deleteProduct(102)

    // await deleteProduct(6896)
    // getAllProducts()

    // TEST - get individual product details..
    // console.log(getIndividualProductByItsId(104));
    // console.log(getIndividualProductByItsId(500));

    // TEST - searching products by name..
    // console.log(getProductsByItsName("6G"));
    // getAllProducts()

    // TEST - sorting..
    // console.log(sortByPriceLowToHigh());

    // TEST - filter products by category..
    // console.log(getProductsByCategory("Home & Kitchen"));
}

runApp()