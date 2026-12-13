// /**
//  * 
//  * Arrays and Objects - refresher
//  * 
//  */
// UPDATE: HERE I AM IMPORTING FILE SYSTEM which is a built-in node.js module. Without this, TS/JS cannot access files on this system/computer.
import fs from "fs/promises";

// // type Book = {
// //     bookId: number,
// //     title: string,
// //     author: string,
// //     price: number
// // }

// // // imaging books is your SQL table
// // const books: Book[] = [
// //     { bookId: 5,  title: "Clean Code",               author: "Robert Martin", price: 450 }, // index = 0
// //     { bookId: 10, title: "The Pragmatic Programmer", author: "Andy Hunt",     price: 600 }, // index = 1
// //     { bookId: 15, title: "Refactoring",              author: "Martin Fowler", price: 550 }, // index = 2
// //     { bookId: 20, title: "Clean Architecture",       author: "Robert Martin", price: 700 } // index = 3
// // ]

// // /**
// //  * @find_method
// //  * Array Method - .find(): this method when used, it goes through the array from the start to find the match. It returns the first item that matches your condition.
// //  * In SQL, this might look like Select * from books WHERE bookId = 15;
// //  * So the subsequent way in TS is...
// //  * 
// //  * 1. It returns one object and not the entire array
// //  * 2. If there is no match, it returns undefined
// //  * 3. It stops at the first match and because of that it is faster
// //  * 4. It doesnt change the original array
// //  */

// // const getSpecificBookById = books.find((b) => b.bookId === 15)
// // // console.log(getSpecificBookById);


// // // Get book based on the author name..
// // const getBookBySpecificAuthor = books.find((b1) => b1.author === "Robert Martin")
// // // console.log(getBookBySpecificAuthor?.title);

// // // if there is no match?
// // const getBookBySpecificId = books.find((b2) => b2.bookId === 1010)
// // // console.log(getBookBySpecificId);


// // /**
// //  * @findIndex_method
// //  * Array method - .findIndex(): it works the same way as .find() method only that we will return with an element's index instead of the item itself.
// //  * If nothing matches, it returns -1
// //  * 
// //  * @why_need_index ?
// //  * You usually need it when you want to change or remove that row, because methods like splice work with positions.
// //  * 
// //  * Example1 - DELETE a book:
// // const i = books.findIndex(b => b.bookId === 15);
// // if (i !== -1) {
// //   books.splice(i, 1);   // remove 1 item at position i
// // }
// //  * 
// //  * Example2 - REPLACE a whole row:
// // const i = books.findIndex(b => b.bookId === 10);
// // if (i !== -1) {
// //   books[i] = { bookId: 10, title: "Pragmatic Programmer 2nd Ed", author: "Andy Hunt", price: 800 };
// // }
// //  * 
// //  */

// // const getIndexOfABook = books.findIndex((book) => book.author === "Robert Martin")
// // // console.log(getIndexOfABook); //prints 0 becuase it found the first match of Robert Martine and its index was at 0 position

// // // if nothing matches...
// // const getIndexOfANonMatchingBook = books.findIndex((book) => book.bookId === 213)
// // // console.log(getIndexOfANonMatchingBook); //prints -1


// // /**
// //  * @Array_basics_Notes
// //  * 1. An array is an ordered list, like a table.
// //  * 2. Indexes start at 0.
// //  * 3. Read an item with arr[index], and change it with arr[index] = value.
// //  * 4. A missing index gives you undefined, not an error.
// //  * 5. const arrays can still be changed inside. You just can't reassign the variable itself.
// //  */

// // // examples
// // const colors = ["red", "green", "blue"];
// // // console.log(colors[1]); // prints green
// // // console.log(colors[3]); // prints undefined
// // colors[0] = "black"
// // // console.log(colors);


// // /**
// //  * @length
// //  * 1. Its a property and not a method. So to use it we must use with .length and not .length()
// //  * 2. It gives the number of items in the array
// //  * 3. To get last index = length - 1
// //  * 4. It updates automatically when items are added or removed.
// //  * 5. Use filter(...).length to count num of items that match the condition
// //  */

// // // examples
// // const colors2 = ["red", "green", "blue", "yellow"];
// // // console.log(colors2.length);
// // // console.log(`The last index of colors2 is ${colors2.length - 1}`);
// // // console.log(colors2.filter((f) => f.length > 4).length); // here f is one string item from the array at a time so its like saying "green".length which counts 5


// // /**
// //  * @push_method
// //  * 1. Adds one or more items to the end of the arrays.
// //  * 2. What push returns: It returns the new length, not the array
// //  * 3. It changes the original array as we get a new item and new length
// //  * 3. In order to get a new array wihtout chnaging the original, we can use spread:
// // const a = [1, 2];
// // const b = [...a, 3];
// // // a = [1, 2]       (unchanged)
// // // b = [1, 2, 3]
// //  */

// // const colors3 = ["red"];
// // const x = colors3.push("blue", "yellow") // x is a variable that holds the return value 3. The push returns a new value of length of colors3 which is 3
// // // console.log(colors3.length);
// // // console.log(colors3);


// // /**
// //  * @includes_method
// //  * 1. returns true or false boolean value
// //  * 2. checks whether a value exists in an array
// //  * Eg: const colors = ["red", "green", "blue"];
// // colors.includes("green");    // true
// // colors.includes("yellow");   // false
// //  * 3. It doesn't work for finding objects by a field ⚠️
// //  * 4. To find a specific object inside an array we can use the .some() method. Eg:
// //  * books.some(b => b.bookId === 10);   // true ✅
// //  * 
// //  * More examples:
// // "Clean Code".includes("Clean");   // true, because the text contains "Clean"
// // "Clean Code".includes("clean");   // false (case-sensitive)

// // // Books with "Clean" in the title
// // books.filter(b => b.title.includes("Clean"));


// // @Key_Points
// // 1. It returns true or false.
// // 2. It's case-sensitive.
// // 3. It doesn't change the original array.
// // 4. It works for strings and numbers, but not for finding objects by a field. Use some for that.
// // 5. Strings have their own includes, which checks for text inside the string.
// //  */

// // const fruits = ["apple", "banana", "mango"];
// // // console.log(fruits.includes("banana"));
// // // console.log(fruits.includes("kiwi"));
// // // console.log("mango".includes("o"));


// // /**
// //  * 
// //  * @splice_brush_up
// //  * 1. splice() method has 3 jobs: to remove, to insert, and to replace
// //  * 2. syntax: [array].splice(start, deleteCount, replacedValue or itemsToAdd)
// //  * 
// //  */

// // // example 1 - remove something
// // const fruitsBasket = ["Apple", "Banana", "Orange", "Mango"]
// // const removedFruit = fruitsBasket.splice(3, 1)
// // // console.log(removedFruit); // prints the removed fruit
// // // console.log(fruitsBasket); // prints the original array without the removed fruit

// // // example 2 - insert something
// // const addNewFruit = fruitsBasket.splice(2, 0, "Dragon Fruit")
// // // console.log(fruitsBasket);

// // // example 3 - replace something with something else
// // const replaceFruit = fruitsBasket.splice(3, 1, "Kiwi")
// // // console.log(fruitsBasket);



// // /**
// //  * 
// //  * @Filter_brush_up
// //  * 1. when used, it keeps the items that are true and returns them in a new array and doesnt change the original array
// //  * 2. syntax: array.filter(item => condition)
// //  */

// // // example 1
// // const nums = [3, 8, 2, 10];

// // const big = nums.filter(n => n > 4);
// // // console.log(big); // prints a new array
// // // console.log(nums); // prints the original array unmodified

// // // example 2
// // const someColors = ["Red","White","Blue","Yellow", "Green"]
// // const specificColor = someColors.filter(f => f === "Green")
// // // console.log(specificColor);
// // const notSpecificColor = someColors.filter(f1 => f1 !== "Green")
// // // console.log(notSpecificColor);


// /**
//  * ARRAY CONCEPTS REFRESHER - MAP, REDUCE, SPREAD
//  */
// // Array method - map method example
// const setOfShapes: string[] = ["Circle","Square","Rectangle","Octagon"]
// const upperCasedShapes = setOfShapes.map((m) => m.toUpperCase())
// console.log(upperCasedShapes);

// // Formatting data for display: turning raw data into what the user sees
// type Order = {
//   id: number,
//   item: string,
//   amount: number
// }

// const orders: Order[] = [
//   {id: 100, item: "Apple", amount: 20.99},
//   {id: 101, item: "Banana", amount: 19.99},
//   {id: 102, item: "Cucumber", amount: 7.99}
// ]

// const getOrderNames = orders.map((m) => {
//   return m.item
// })
// console.log(getOrderNames); //prints a new array of transformed items

// const getMeaningfulSentenceForOrders: string[] = orders.map((m,i) => {
//   return `${i + 1}. My ${m.item} costs ${m.amount.toPrecision(2)} dollars :(`
// })
// console.log(getMeaningfulSentenceForOrders);

// // Reshaping API data
// const apiUsers = [
//   {user_id: 1, first_name: "Anu", last_name: "R"},
//   {user_id: 2, first_name: "Rohit", last_name: "P"},
//   {user_id: 3, first_name: "Paul", last_name: "R"}
// ]
// // now what if from the api data i only want certain data..
// const users  = apiUsers.map((m) => {
//   return {
//     CompanyUser: m.first_name + " " + m.last_name,
//     CompanyID: m.user_id
//   }
// })
// console.log(users);


/**
 * 
 * SHOPPING ITEMS APP
 *
 * @Notes
 * Basic CRUD app
 * 
 */


// describing the shopping cart..
// UPDATE: HERE I CAN USE INTERFACE.. LEARN THE DIFFERENCES B/W TYPE AND INTERFACE - WHEN TO USE AND WHEN NOT TO USE..
// UPDATE: I AM USING INTERFACE HERE AS IM ONLY WORKING WITH OBJECTS - INTERFACES CAN ONLY DESCRIBE OBJECTS. IF IM DESCRIBING ARRAYS, STRINGS, NUMBERS ETC,
// I CAN USE TYPES
// Also if we want to add more properties to an existing object interface, we can use "extends" to create a new interface that has access to properties of
// the extending interface.

interface ShoppingCart {
  readonly itemId: number,
  itemName: string,
  itemPrice: number
}

// creating sample objects for the cart..
// UPDATED: HERE I CAN USE PROMISES TO FETCH REAL JSON DATA AND WORK WITH THEM..
const FILE_LOCATION = "./shoppingItems.json"
let items: ShoppingCart[] = []
// creating a nextId that we need to use later..
// UPDATE: NEED TO RESEARCH BETTER WAYS TO INCREMENT ID AFTER 102...
let nextItemId: number = 103


// Using async programming, I am loading the books first..
const loadBooks = async(): Promise<void> => {
  
}







// add item for the shopping cart..
const addItem = (itemName: string, itemPrice: number): ShoppingCart | undefined => {
  // check if item name is empty 
  if (itemName.trim() === ""){
    console.log("WARNING: Item name cannot be empty.");
    return undefined
  }

  // checking if item price is less than 0 or if its a NaN..
  if ((itemPrice <= 0) || (Number.isNaN(itemPrice))){
    console.log(`WARNING: ${itemPrice} is not a valid amount. Please enter a valid amount.`);
    return undefined
  }

  // checking for any duplicate item names if exists..
  if (items.some((item) => item.itemName.toLowerCase() === itemName.toLowerCase())){
    console.log(`WARNING: ${itemName} already exists.`);
    return undefined
  }

  // builing the itemobject..
  const itemObj: ShoppingCart = {
    itemId: nextItemId,
    itemName: itemName.trim(),
    itemPrice: itemPrice
  }

  // pushing the itemobj to the array..
  items.push(itemObj)
  nextItemId++
  return itemObj

}

// TESTS - adding items in the list..
console.log("----- NEWLY ADDED ITEM(S)-----");
console.log(addItem("Shaving Razor", 18.99));
console.log(addItem("Body Wash", 16.99));
// console.log(addItem(" ", 9.0));
// console.log(addItem("Hair Cream", -7.99));
// console.log(addItem("Chicken 4lbs", 18.99));



// viewing all the items in the cart..
// UPDATE: HOW CAN I USE AN ARRAY METHOD TO DISPLAY SOMETHING MEANINGFUL
const viewItem = (): void => {
  // check if the cart is empty..
  if (items.length === 0){
    console.log("WARNING: The cart is empty!");
    return 
  }

  // else.. loop through the list and print
  console.log("----- VIEWING ALL ITEMS -----");
  items.forEach((item, index) => {
    console.log(`${index + 1}. #${item.itemId} ${item.itemName} is valued at ${item.itemPrice} USD.`);
  })

}

// TEST - seeing if i can view all my items...
//  viewItem()


// editing a specific item..
const editItem = (id: number, newItemName?: string, newItemPrice?: number): ShoppingCart | undefined => {
  // first find the item, if it exists, for which you want to update..
  const findItem = items.find((item) => item.itemId === id)
  // in case you entered an id that doesnt exist..
  if (findItem === undefined){
    console.log(`WARNING: Item with ${id} does not exist. Please enter a valid ID.`);
    return undefined
  }

  // checking if newItemName has an empty string..
  if (newItemName?.trim() === ""){
    console.log("WARNING: Item name cannot be empty.");
    return undefined
  }

  // check if same name exists in the array..
  if (items.some((item) => item.itemName.toLowerCase() === newItemName?.toLowerCase())){
    console.log(`WARNING: ${newItemName} already exists.`);
    return undefined
  }

  // check if theres a NaN value in newItemPrice..
  if (Number.isNaN(newItemPrice)){
    console.log(`WARNING: ${newItemPrice} is not a valid amount. Please enter a valid amount.`);
    return undefined
  }

  // check if newItemPrice is less than or equal to 0..
  if ((typeof newItemPrice === "number") && (newItemPrice <= 0)){
    console.log(`WARNING: Please enter a valid amount. ${newItemPrice} is invalid!`);
    return undefined
  }

  // now making the updates..
  if (newItemName !== undefined){
    findItem.itemName = newItemName.trim()
  }
  if (newItemPrice !== undefined){
    findItem.itemPrice = +newItemPrice.toFixed(2)
  }

  return findItem
}

// TESTS - editing one object and viewing all
console.log("----- EDITED ITEM(S) -----");
console.log(editItem(103, "Regular Razor", 10.99));
// viewItem()


// deleting a specific item...
const deleteItem = (id: number): ShoppingCart[] | ShoppingCart | undefined => {
  // here we are going to filter the old array and keep the remaining items in a new array and store it in a variable..
  const remainingItems = items.filter((item) => item.itemId !== id)

  // check if the size of the new array and the old one match. If it matches, then the delete operation never happened..
  if (items.length === remainingItems.length){
    console.log("WARNING: Delete operation failed. Please enter a valid ID.");
    return undefined
  } else {
    items = remainingItems //objects in items old array is now replaced with objects in the new array
  }

  return items
}

// TEST - deleting one object and viewing all..
viewItem()
console.log("----- UPDATED ITEMS LIST -----");
console.log(deleteItem(104));
console.log(deleteItem(999));


 // separate function to get the deleted object alone..
  // find the id that you are going to delete..
  // const deletedId = items.find((item) => item.itemId === id)
  // if (deletedId === undefined){
  //   return undefined
  // } else {
  //     return deletedId
  // }
