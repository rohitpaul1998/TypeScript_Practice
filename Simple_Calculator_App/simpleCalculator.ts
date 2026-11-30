/**
 * 
 * CALCULATOR APP 
 * 
 * @Notes
 * 1. In this file, we will focus on learning the logic of a calculator app
 * 2. The concepts used in this app will be only let/const, number/string/boolean, functions, parameters and return types, if, void
 * 
 */


// Addition
function performAddition(a: unknown, b: unknown): number |undefined {
    if (a === undefined || typeof a === "string"){
        console.log(`${a} is not a valid number. Please enter a valid number.`);
        return undefined
    } else if (b === undefined || typeof b === "string"){
        console.log(`${b} is not a valid number. Please enter a valid number.`);
        return undefined
    } else if (a === null || b === null){
        console.log(`${a} and ${b} are not valid numbers. Please enter valid numbers.`);
        return undefined
    } 
    else if (Number.isNaN(a) || Number.isNaN(b)){
        console.log(`${a} and ${b} are not valid numbers. Please enter valid numbers.`);
        return undefined
    }
    else if (typeof a === "number" && typeof b === "number")  {
        return a + b
    } 
}

// TESTS - addtion
// let data = performAddition(10, 90)
// console.log(data);

// let negativeCase = performAddition(1010, NaN)
// console.log(negativeCase);


// Subtraction
const performSubtraction = (a: unknown, b: unknown): number | undefined => {
    if (Number.isNaN(a) || Number.isNaN(b)){
        console.log(`Either ${a} or ${b} is not a valid number.`);
        return undefined
    } else if (typeof a === "string" || typeof b === "string"){
        console.log(`Either ${a} or ${b} is not a valid number.`);
        return undefined
    } else if (typeof a === "number" && typeof b === "number" ) {
        return a - b 
    }
}

// TESTS - subtraction
// let subData = performSubtraction(10, 90)
// console.log(subData);

// let subNaNData = performSubtraction(NaN, 9)
// console.log(subNaNData);

// let negativeCase = performSubtraction(1010, -1)
// console.log(negativeCase);

// let subStringData = performSubtraction("asfa", 1)
// console.log(subStringData);


// Multiplication
function performMultiplication(a: unknown, b: unknown): number | undefined {
    if (Number.isNaN(a) || Number.isNaN(b)){
        console.log(`Either ${a} or ${b} is not a valid number.`);
        return undefined
    } else if (typeof a === "string" || typeof b === "string"){
        console.log(`Either ${a} or ${b} is a string and not a valid number.`);
        return undefined
    } else if (typeof a === "number" && typeof b === "number" ) {
        return a * b 
    }
}


// TESTS - multiplication
// let sampleMulData = performMultiplication(99, 9)
// console.log(sampleMulData);

// let sampleMulData1 = performMultiplication(NaN, NaN)
// console.log(sampleMulData1);

// let sampleMulData2 = performMultiplication(10, "sdg")
// console.log(sampleMulData2);



// Division
const performDivision = (a: unknown, b: unknown): number | undefined => {
    if (Number.isNaN(a) || Number.isNaN(b)){
        console.log(`Either ${a} or ${b} is not a valid number.`);
        return undefined
    } else if (typeof a === "string" || typeof b === "string"){
        console.log(`Either ${a} or ${b} is a string and not a valid number.`);
        return undefined
    } else if (b === 0){
        console.log("No infinity operation allowed.");
        return undefined
    } else if (typeof a === "number" && typeof b === "number" ) {
        return a / b //returns the quotient
    } 
}

const getRemainderFromDivision = (a: number, b: number): number | undefined => {
    if (b === 0){
        console.log("No infinity operation allowed.");
        return undefined
    } else if (typeof a === "number" && typeof b === "number"){
        // getting the remainder
        const getRemainder = a % b
        return getRemainder //returns the remainder
    }
}

// TESTS - division and its remainder
let sampleDivData = performDivision(0, 0)
console.log(sampleDivData);

// let sampleDivData1 = performDivision(NaN, NaN)
// console.log(sampleDivData1);

// let sampleDivData2 = performDivision(10, "sdg")
// console.log(sampleDivData2);

// let sampleDivRemainderData = getRemainderFromDivision(1, 0)
// console.log(`The remainder is: ${sampleDivRemainderData}`);
