# Product Management System - Redo (Dec 2)

## Pseudo Code
1. First describe how the Product looks:
    productID: should be a number type
    productName: string type
    ...
    category: should be one of possible string combination
    availablityStatus: should be one of 2 possible string combinations like "In Stock" or "Out of Stock"
    createdDate: a date that never changes


2. Then create sample objects inside your Product[] array: [
    {productID: number, productName: string, ... category: one of the combination, availabilityStatus: in stock or out of stock, createdDate: a date object},
    {productID: number, productName: string, ... category: one of the combination, availabilityStatus: in stock or out of stock, createdDate: a date object},
    {productID: number, productName: string, ... category: one of the combination, availabilityStatus: in stock or out of stock, createdDate: a date object}
]

3. define a let variable that holds an id
let counter: number = 4 // to be used later in addProduct

4. In the addProduct(insert required parameters to add as an object): return the products array | undefined {
    // check if the same product exists
    if (){
        return undefined
    }

    // if the same product doesnt exist, build the product
    const addData: Product = {
        productID: nextId
        productName: param.Name
        .
        .
        createdDate: new Date() object here
    }

    products.push(addData)
    counter++

}

5. 

