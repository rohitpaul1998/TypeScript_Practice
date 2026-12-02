# Shopping Items App

## Notes
1. This is a mini CRUD based application on shopping items list
2. The concepts learned and used in this app are functions, objects, arrays, and array methods like push, includes, indexOf, splice, filter,
for / for...of / forEach

## Inputs
1. First describe the shopping list (use type)
2. Then start adding 2 to 3 existing items in the shopping list (existing objects in the array)
3. Now create the addItems function. In it check if existing item is present or not. If yes, warn. If no, proceed to building your item and then push it to
the array. 
4. Perform other checks in addItem like if it has extra spaces, if it has empty names etc.
5. Once added, write another function for viewing all items: viewItems() and another function that will return the count of the items: countItems()
6. 


## Pseudo Code
1. describe the shopping list or cart with type cart = {
    itemId: number
    itemName: text,
    itemPrice: number
}

2. Then create an array of objects for the cart like let items: cart[] = [
    {itemId: number, itemName: some name, itemPrice: some price},
    {itemId: number2, itemName: some name2, itemPrice: some price2},
    {itemId: number3, itemName: some name3, itemPrice: some price3}
]

3. create a nextId or counter for adding a new item to the items[] and increment on. like this:
let/const counterName: number = some num

4. Now create the addItem func that will return the cart or undefined. Like this:
const addItem = (itemName: string, itemPrice: number): cart | undefined => {
    check if item has an undefined value. if (item === undefined){
        return undefined
    }

    check if itemName is having empty name. if (itemName.trim() === ""){
        console.log("Warning: item name cannot be empty)
        return undefined
    } else if (typeof itemName !== "string"){
        console.log("Warning: please input a text.)
        return undefined
    } else if ((itemPrice < 0) || (Number.isNan(itemPrice))). {
        console.log("WARNING: please input a valid amount")
        return undefined
    } else if (typeof itemPrice !== "number"){
        console.log("WARNING: please input a number value.")
        return undefined
    } else if (items.some((f) => f.itemName.toLowerCase() === itemName.trim().tolowerCase())){
        // checking duplicate names
        console.log("WARNING: this item already exists.")
        return undefined
    }

    // this block will execute if above checks are false. Building the object
    const buildObject: item = {
        itemId: counterName or nextID,
        itemName: item.itemName.trim(), //incase if theres spaces
        itemPrice: item.itemPrice.toFixed(2) //incase its a huge decimal no
    }

    //pushing the new object to the array
    items.push(buildObject)
    counter++
    return buildObject

}

5. Now to view all items in the shopping list. like this:
const some name for getting all products = (): void => {
    // just print the current array
    if (items.length === 0){
        console.log(warn somethingf)
        return
    }
    
    items.forEach((item, index) => {
        console.log(`${index + 1}. ${item.itemName} has a price of ${item.itemPrice.toFixed(2)}`)
    })

}


6. Now to edit items int he shopping list. Like this:
const editProduct = (id: number, newItemName?: string, newItemPrice?: number): cart | undefined =>{
    // first check for the id of the item if exists
    const findItem = items.find((item) => item.itemId === id )
    if (findItem === undefined){
        warn
        return undefined
    }

    if (validate if newItemName is empty){
        warn
        return undefined
    } else if (validate if the same name exists in the arrat){
        warn
        return undefined
    } else if (validate if the newItemPrice is a NaN){
        warn 
        return undefined
    } else if (validate if newItemPrice is less than or equal to 0){
        warn 
        return undefined
    }

    // now making the updates
    if (newItemName !== undefined){
        findItem.itemName = newItemName.trim()
    }
    if (newItemPrice !== undefined){
        findItem.itemPrice = newItemPrice.toFixed(2)
    }

    return findItem
}


7. Now comes deleteItem() func. Here is the pseudo code for this:
const deleteItem = (id: number): cart[] | undefined => {


    // filter the array of objects by id 
    const remaininItems = items.filter((item) => item.itemId !== id)

    // comparing new array length with old array length to see if delete had happened
    if (remaininItems.length === items.length){
        warn that the given id is invalid
        return undefined
    } else {
        items = reminingItems // replaced old array with new
    }

    return old array items
} 