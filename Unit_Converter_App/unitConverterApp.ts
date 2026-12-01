
// Going thru basics once again...
/**
 * @notes
 * type aliases helps us create custom and reusable name 
 */
type Bottle = {
    content: string,
    quantity: string | number,
    price: number
}
const waterBottle: Bottle = {
    content: "Bisleri Water",
    quantity: "1.1L",
    price: 100
}

// type Availability = string
// const avalabilityStatus: Availability = "Sleeping"


// literal unions - they resticts a variable to a fixed set of hardcoded values (could be string, number, boolean etc) separated by the | operator
let skypeStatus: "Available" | "Unavailable" | "Away" | "Out of Office" | "Unknown"
skypeStatus = "Available"
skypeStatus = "Unavailable"
// skypeStatus = "Ono" --> Error: Type '"Ono"' is not assignable to type '"Available" | "Unavailable" | "Away" | "Out of Office" | "Unknown"'.

// template literal typs - they use these ` backticks to enforce specific string patterns that is to be followed when used as a type
type Greeting = `Dear ${string}`
const sampleGreeting1: Greeting = `Dear Comrade`
// const sampleGreeting2: Greeting = `Hey Bro!` --> Error: Type '"Hey Bro!"' is not assignable to type '`Dear ${string}`'.


// Enum - defines a named set of constants. Unlike types, enums are compiled into JS objects that exists at runtime
enum Fruit {
    name = "Apple",
    shape = "Round",
    diameter = 10,
    diameterUnit = "centimeters"
}

const sampleFruit: Fruit = Fruit.diameter
// console.log(sampleFruit);


// Default parameters
function greetingTheWorld(name: string, sampleMsg: string = "Hello"): string {
    return `${name} wishes you ${sampleMsg}!!`
}
// console.log(greetingTheWorld("Rohit"));


// Switch statements - switch statements 
function checkStatement(value: string | number | boolean) {
    switch (typeof value){
        case "boolean":
            return "Not of string or number"
        case "string":
            return value.toUpperCase()
        case "number":
            return value.toFixed(2)
        default:
            return "Unknown"
    }
}

// console.log(checkStatement(""));
// console.log(checkStatement(true));




/**
 * 
 * UNIT CONVERTER APP 
 * 
 * @Notes
 * 1. In this file, we will focus on learning the logic of a unit converter app
 * 2. The concepts used in this app will be only literal unions, type aliases, switch, default parameters, template literals, enum
 * 
 * 
 * @Important
 * 1. Celsius to Farhenheit formula: F = (C x 9/5) + 32
 * 2. Farhemheit to Celsius: C = (F - 32) x 5/9
 */

// function calculateCelsiusToFarhenheit(celc: unknown): number | undefined {
//     if (typeof celc !== "number"){
//         console.log(`${celc} is not a valid number. Please try again.`);
//         return undefined
//     } else {
//         const farhenheit = (celc * 9/5) + 32
//         return farhenheit
//     }
// }

// console.log(calculateCelsiusToFarhenheit(37));

// This followig function will use the following concepts: Type Aliases, Literal Unions,
// Template Literal Types, Enums, Default Parameters, and Switch Statements



// defining fixed set of units
type AllowedUnit = "celsius" | "fahrenheit" | "km" | "miles" | "kg" | "lbs"

function convertOperation(value: number, from: AllowedUnit, to: AllowedUnit): number | undefined {
    if (Number.isNaN(value)){
        console.log(`${value} is not a real value. Please enter a valid value.`);
        return undefined
    } else if (from === to){
        console.log("WARNING: No conversion performed since 'from' and 'to' are the same.");
        return undefined
    } else if ((from !== "celsius" && value < 0) && (from !== "fahrenheit" && value < 0)){
        console.log(`This operation is not possible for ${from} and ${to} with this value: ${value}`);
        return undefined
    }

    switch (`${from} to ${to}`){
        case `celsius to fahrenheit`:
            const c2f = (value * 9/5) + 32
            return c2f
        case `fahrenheit to celsius`:
            const f2c = (value - 32) * 5/9
            return f2c
        case `km to miles`:
            const kmToMiles = value * 0.621371
            return kmToMiles
        case `miles to km`:
            const milesToKm = value / 0.621371
            return milesToKm
        case `kg to lbs`:
            const kgToLbs = value * 2.20462
            return kgToLbs
        case `lbs to kg`:
            const lbsToKg = value / 2.20462
            return lbsToKg
        default:
            console.log("WARNING: This conversion is not possible.");
            return undefined
    }
}

// TESTS - for conversion of values
console.log(convertOperation(100, "celsius", "fahrenheit"));   // 212
console.log(convertOperation(-40, "fahrenheit", "celsius"));   // -40
console.log(convertOperation(10, "km", "miles"));              // 6.21371
console.log(convertOperation(10, "miles", "km"));              // ~16.09
console.log(convertOperation(5, "kg", "lbs"));                 // 11.0231
console.log(convertOperation(5, "km", "km"));                  // 5
console.log(convertOperation(10, "km", "kg"));                 // WARNING + undefined
console.log(convertOperation(-5, "kg", "lbs"));                // blocked
console.log(convertOperation(NaN, "km", "miles"));             // blocked




// A function to generate a meaningful sentence from the converted values
function formatResult(value: number, from: AllowedUnit, to: AllowedUnit): string | undefined {
    const convertedResult = convertOperation(value, from, to)

    if (convertedResult === undefined) {
        return `WARNING: Conversion failed.`
    }

    return `${value}${from} = ${convertedResult.toFixed(2)}${to}`
}

// TESTS - for generating meaningful sentence from converted values
console.log(formatResult(100, "celsius", "fahrenheit"));   // 212
console.log(formatResult(-40, "fahrenheit", "celsius"));   // -40
console.log(formatResult(10, "km", "miles"));              // 6.21371
console.log(formatResult(10, "miles", "km"));              // ~16.09
console.log(formatResult(5, "kg", "lbs"));                 // 11.0231
console.log(formatResult(5, "km", "km"));                  // 5
console.log(formatResult(10, "km", "kg"));                 // WARNING + undefined
console.log(formatResult(-5, "kg", "lbs"));                // blocked
console.log(formatResult(NaN, "km", "miles"));             // blocked





