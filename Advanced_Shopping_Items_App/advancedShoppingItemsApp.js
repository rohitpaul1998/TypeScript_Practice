"use strict";
/**
 *
 * ADVANCED SHOPPING ITEMS APP
 * @NOTES
 * 1. Concepts used are: functions, arrays, objects, interface, type annotations, promises etc
 * 2. Following code has been reused, the new parts are interface and promises
 *
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// importing node.js built-in filesystem module to access files..
const promises_1 = __importDefault(require("fs/promises"));
// storing the relative path of the file to a constant...
const FILE_LOCATION = "./shoppingItems.json";
// console.log(FILE_LOCATION); --> checking if compile + running works
// creating a nextId counter..
let nextId = 103;
// creating an empty array.. to be filled with data later..
let items = [];
// using async programming, i am now reading the JSON file 
const loadItem = async () => {
    try {
        // reading the file based on the location and format + parsing it in JSON and storing it to the array 'items'
        const readItem = await promises_1.default.readFile(FILE_LOCATION, "utf-8");
        items = JSON.parse(readItem);
        // now looping thru the array of objects to check if the id present is greater than the nextID counter. If so, we increment nextID
        items.forEach((item) => {
            if (item.itemId >= nextId) {
                nextId = item.itemId + 1;
            }
        });
    }
    catch (error) {
        console.log("Error reading items: ", error);
    }
};
// function to save items..
const saveItems = async () => {
    try {
        const saveItem = JSON.stringify(items);
        await promises_1.default.writeFile(FILE_LOCATION, saveItem);
    }
    catch (error) {
        console.log("Error saving items: ", error);
    }
};
// add item for the shopping cart..
const addItem = async (itemName, itemPrice) => {
    // check if item name is empty 
    if (itemName.trim() === "") {
        console.log("WARNING: Item name cannot be empty.");
        return undefined;
    }
    // checking if item price is less than 0 or if its a NaN..
    if ((itemPrice <= 0) || (Number.isNaN(itemPrice))) {
        console.log(`WARNING: ${itemPrice} is not a valid amount. Please enter a valid amount.`);
        return undefined;
    }
    // checking for any duplicate item names if exists..
    if (items.some((item) => item.itemName.toLowerCase() === itemName.toLowerCase())) {
        console.log(`WARNING: ${itemName} already exists.`);
        return undefined;
    }
    // builing the itemobject..
    const itemObj = {
        itemId: nextId,
        itemName: itemName.trim(),
        itemPrice: itemPrice
    };
    // pushing the itemobj to the array..
    items.push(itemObj);
    nextId++;
    await saveItems();
    return itemObj;
};
// viewing all the items in the cart..
// UPDATE: HOW CAN I USE AN ARRAY METHOD TO DISPLAY SOMETHING MEANINGFUL
const viewItem = () => {
    // check if the cart is empty..
    if (items.length === 0) {
        console.log("WARNING: The cart is empty!");
        return;
    }
    // else.. loop through the list and print
    console.log("----- VIEWING ALL ITEMS -----");
    items.forEach((item, index) => {
        console.log(`${index + 1}. #${item.itemId} ${item.itemName} is valued at ${item.itemPrice} USD.`);
    });
};
// editing a specific item..
const editItem = async (id, newItemName, newItemPrice) => {
    // first find the item, if it exists, for which you want to update..
    const findItem = items.find((item) => item.itemId === id);
    // in case you entered an id that doesnt exist..
    if (findItem === undefined) {
        console.log(`WARNING: Item with ${id} does not exist. Please enter a valid ID.`);
        return undefined;
    }
    // checking if newItemName has an empty string..
    if (newItemName?.trim() === "") {
        console.log("WARNING: Item name cannot be empty.");
        return undefined;
    }
    // check if same name exists in the array..
    if (items.some((item) => item.itemName.toLowerCase() === newItemName?.toLowerCase())) {
        console.log(`WARNING: ${newItemName} already exists.`);
        return undefined;
    }
    // check if theres a NaN value in newItemPrice..
    if (Number.isNaN(newItemPrice)) {
        console.log(`WARNING: ${newItemPrice} is not a valid amount. Please enter a valid amount.`);
        return undefined;
    }
    // check if newItemPrice is less than or equal to 0..
    if ((typeof newItemPrice === "number") && (newItemPrice <= 0)) {
        console.log(`WARNING: Please enter a valid amount. ${newItemPrice} is invalid!`);
        return undefined;
    }
    // now making the updates..
    if (newItemName !== undefined) {
        findItem.itemName = newItemName.trim();
    }
    if (newItemPrice !== undefined) {
        findItem.itemPrice = +newItemPrice.toFixed(2);
    }
    await saveItems();
    return findItem;
};
// deleting a specific item...
const deleteItem = async (id) => {
    // here we are going to filter the old array and keep the remaining items in a new array and store it in a variable..
    const remainingItems = items.filter((item) => item.itemId !== id);
    // check if the size of the new array and the old one match. If it matches, then the delete operation never happened..
    if (items.length === remainingItems.length) {
        console.log("WARNING: Delete operation failed. Please enter a valid ID.");
        return undefined;
    }
    else {
        items = remainingItems; //objects in items old array is now replaced with objects in the new array
    }
    await saveItems();
    return items;
};
// separate function to get the deleted object alone..
// find the id that you are going to delete..
// const deletedId = items.find((item) => item.itemId === id)
// if (deletedId === undefined){
//   return undefined
// } else {
//     return deletedId
// }
// Writing an async function to add tests 
const runApp = async () => {
    await loadItem();
    // to view the items we have..
    // viewItem()
    // To add items..
    // console.log("----- NEWLY ADDED ITEM(S)-----");
    // console.log(await addItem("Shaving Razor", 18.99));
    // console.log(await addItem("Body Wash", 16.99));
    // console.log(await addItem(" ", 9.0));
    // console.log(await addItem("Hair Cream", -7.99));
    // console.log(await addItem("Chicken 4lbs", 18.99));
    // viewItem()
    // // To edit items..
    // console.log("----- EDITED ITEM(S) -----");
    // console.log(await editItem(103, "Just Razor", 7.99));
    viewItem();
    // //  To delete items..
    console.log("----- UPDATED ITEMS LIST -----");
    console.log(await deleteItem(104));
    console.log(await deleteItem(999));
};
runApp();
