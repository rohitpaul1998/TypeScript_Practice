/**
 * 
 * Array Methods
 * @notes
 * 1. Map -- map takes an array and returns a function on every item of the array and builds a new array from the results. The new array has
 * the same number of items as the original array and the original remains untouched. Use this whenever you want to turn something into
 * something else.
 * 
 * The function we pass to map gets called once per each item. It recieves that item (and optionally the index/position), and whatever it returns goes
 * to the new array. With a one liner arrow function, the value is returned automatically. If we use {} then we need to specify the return keyword ourselves.
 * Otherwsie every slot comes back as undefined, with no error.
 * 
 * To return an object from a one-line arrow function, use the () instead of the {} so that TS doesnt read this as a function body.
 * 
 * 2. Reduce
 * 3. Every -- every asks a yes/no question about all items in an array: "Does every single item pass this test?" It doesnt return an array, rather returns
 * a boolean 'true' or 'false'
 * 
 * Tuples
 * @Notes
 * 
 * Nested Objects
 * @Notes
 * 
 * 
 */

// Array Method - MAP example1
const lostNumbers: number[] = [4,8,15,16,23,42]
const incrementalLostNumbers: number[] = lostNumbers.map((m) => m+1)
console.log(lostNumbers); //old array
console.log(incrementalLostNumbers); //new array    

// Array Method - MAP example2
const randomFruits: string[] = ["Apple", "Banana", "Cantaloupe", "Dragon Fruit"]
const meaningfulList: string[] = randomFruits.map((m, i) => {
    return `${i + 1}. Item: ${m}.`
})
console.log(meaningfulList); //new array
console.log(randomFruits); //old array

// Array Method - MAP example3
type StudentMarks = {
    name: string,
    score: number
}
const studMarks: StudentMarks[] = [
    {name: "Rohit", score: 90},
    {name: "Paul", score: 49}
]
const studentRecord = studMarks.map((m) => ({
    name: m.name,
    passed: m.score >= 50
}))
console.log(studentRecord);



// Array method - every - example 1 - every only returns true or false once
// for the whole array, not once per item. The callback runs on each item,
// but every combines all the results with AND (&&) into one final answer.
// It stops at the first item that fails (short-circuit) and returns false.
// If all items pass, it returns true. An empty array also returns true.
const listOfNums: number[] = [4,8,15,16,23,42]
const checkingNums: boolean = listOfNums.every((e) => e > 0 && e < 100)
console.log(checkingNums);


// Array method - every - example 2 
const scores1 = [20,30,40,60,90]
console.log(scores1.every((s) => s >= 50)); //will print false since not all of the items in scores1 are >= 50 

// Array method - every - example 3
const emptyVessel: number[] = []
const checkingNums1: boolean = emptyVessel.every((e) => e >= 50)
console.log(checkingNums1);


// Array method - every - example 4 - with arrays of objects, 'every' checks property of each object in the array. A common use is validating data before
// you process it so that bad data never reaches our calculations.
type FourWheeler = {
    vehicle: string,
    vehicleName: string,
    vehiclePrice: number
}

const vehicles: FourWheeler[] = [
    {vehicle: "Car", vehicleName: "Kia Seltos IVT 2026", vehiclePrice: 1650000},
    {vehicle: "", vehicleName: "Mahindra XUV 2XO", vehiclePrice: 1050000},
    {vehicle: "Mini-Van", vehicleName: "Volkswagen wagonR", vehiclePrice: 2500000},
    {vehicle: "ATV", vehicleName: "Nexus - quad bike 2026", vehiclePrice: 98000}
]

// checking if all prices fall under 100000 or not..
// ternary operator (?:) - what i understood from ternary operator is that it returns a whatever value is in the branch 
// that get chosen (could be string, number, boolean etc) and works like a short if/else stmt. 
// But this operator must be used only when there are 2 outcomes but have 1 line. If there a multiple outcomes, we need to use if/else
const isPriceLessThan1Lakh = vehicles.every((e) => e.vehiclePrice <= 100000) ? "Yes" : "No"
console.log("Are all vehicles less than Rs. One Lakh?",
    isPriceLessThan1Lakh
);

/**
 * 
 * @notes
 * .map() transforms every item using whatever my function returns and stors the transformed items in a new array 
 * keeping the original intact. It is .filter() that returns a new array with items excluded basis on a condition
 * 
 */



// Array method - reduce - explanation - reduce goes throught an array and combines all the items into one single value, such as a total, maximum or count.
// It carries a running result for one item to the next, and at the end that running result is your answer.
const studentExamMarks: number[] = [89, 90, 100, 60, 40, 20]
const totalMarks: number = studentExamMarks.reduce((runningTotal, currentValue) => runningTotal + currentValue, 0)
console.log(`The total marks of these 6 students are: ${totalMarks}`);


// Array method - reduce - another example
const randomNos: number[] = [89,90,10,50,100]
// const getTheBiggestnumber = randomNos.reduce((r) =>)