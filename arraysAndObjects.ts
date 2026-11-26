/**
 * 
 * ARRAYS AND OBJECTS - PART 1
 * 
 * @Notes
 * 1. Arrays are an ordered list of values stored in one variable.
 * 2. Instead of creating name1, name2, name3, you keep them alltogether
 * 3. 
 * 
 */


// example 1

const namesOfFamilyMembers: string[] = ["Gerard", "Shamitha", "Rohit", "Ritika"]
let agesOfFamilyMemebers: number[] = [58, 53, 28, 26]
let fmailyFlags: Array<boolean> = [true, false] // same as boolean[]
let cities: string[] = ["Chennai", "Bengaluru"]
let scores: number[] = []
namesOfFamilyMembers.push("Harry")


console.log(namesOfFamilyMembers);

// we can have mixed elements too in an array
let mixedSignals: (string | number)[] = ["Happy", 20, "Sad", 19, "Flirt", 18, "Indifferent", 17]



/**
 * 
 * Reading, changing, and counting items
 * 
 * @Notes
 * 1. In order to read elements in array, we use [index] to read
 * 2. We use .length for how many items there are . The last item is always length - 1
 * 3. Reading an index that doesnt exist gives undefined at runtime and Ts wont warn you by default.
 * 
 */


// example
const fruits: string[] = ["Apple", "Banana", "CFruit", "Dragon Fruit"]
console.log(fruits[0]);  //print Apple
console.log(fruits[fruits.length - 1]); //prints the last item in the list
console.log(fruits.length);
fruits[2] = "CSomeFruit"
console.log(fruits);
console.log(fruits[10]); // this will result in undefined because there is no such thing as a tenth index

// const arrays can still change  but readonly arrays cant. A const array means you can't replace the whole array , but you can change what's inside it.
const colours = ["Red", "Black", "White"]
colours.push("Navy Blue")
// colours = ["off white"]  --> Cannot assign to 'colours' because it is a constant.
const days: readonly string[] = ["Mon", "Tue", "Wed", "Thur", "Fri"]
// days.push("Saturday") --> this property .push() does not exist on readonly string


// 2D arrays - array inside an array
const exAndOhGame: string[][] = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["X", "O", "X"]
]

console.log(exAndOhGame[2][1]); 



/**
 * 
 * For...of loop
 * 
 * @notes
 * 1. for...of is the cleanest when you just need each item
 * 2. The classic for loop is for when you also need the index or want more control
 * 
 * 
 */

// example
for (const fruit of fruits){
    console.log(`Wow so I like ${fruit} so much!`);
}

// basic for loop
for (let f=0; f<fruits.length; f++){
    console.log(`${f+1}. ${fruits[f]}`);
}



/**
 * 
 * ARRAYS AND OBJECTS - PART1 PRACTICE
 * 
 */


// Q1 - Create a typed array movies containing "Inception", "Interstellar", "Tenet", and print it.
const amcTheatreShowingMoviesToday: String[] = ['Iception', 'Interstellar', 'Tenet']
console.log(amcTheatreShowingMoviesToday);

// Q2 - Create an empty, properly typed array marks for numbers. Then add 78, 92 and 65 to it, and print it.
const costOfTheAMCTheatreMovies: number[] = []
costOfTheAMCTheatreMovies.push(10.99, 20.99, 21.99, 16.8)
console.log(costOfTheAMCTheatreMovies);

// Q3 - Using movies, print the first movie, the last movie (without typing the number 2) and the total count, in one sentence.
console.log(`First: ${amcTheatreShowingMoviesToday[0]}`);
console.log(`Last: ${amcTheatreShowingMoviesToday[amcTheatreShowingMoviesToday.length - 1]}`);
console.log(`Total: ${amcTheatreShowingMoviesToday.length}`);

// Q4 - Replace the second movie with "Dunkirk" and print the array
amcTheatreShowingMoviesToday[1] = 'Dunkirk'
console.log(amcTheatreShowingMoviesToday);

// Q5 - Create an array ids that can hold both numbers and strings, containing 101, "A-102" and 103.
const personInfo: (string | number)[] = ["A10", 10, "A-1019", 19]

// Q6 - Create a weekdays array with "Mon", "Tue", "Wed" that cannot be changed. Print its length. Then try to push "Thu" and read the error (then remove that line).
const weekdaysArray: readonly string[] = ["Mon", "Tue", "Wed"]
console.log(weekdaysArray.length);
// weekdaysArray.push("thur") -> Property 'push' does not exist on type 'readonly string[]



/**
 * 
 * MINI PROJECT BASED OFF OF ARRAYS AND OBJECTS
 * 
 * @Notes
 * 1. This is a mini project that I have done based off my knowledge on arrays and objects
 * 2. I have labelled "claude code" that claude has done
 * 3. I have labelled "my code" that i have done on my own beneath and also written notes for my understanding
 * 4. This is app is basically a console app hat stores students and their marks, then adds, shows, searches, sorts,
 *    calculates averages and toppers, updates and removes. It uses nearly everything in the module.
 */


// CLAUDE CODE
/**
 * 
 * @Notes
 * An array is an ordered list. We can use arrays when we have many items of the same kind.
 * Items are reached by their index, starting at 0.
 */

// simple example - a list of similar things
const marks: number[] = [90, 99, 100, 71]
marks[2] //reads 100
console.log(marks[2]); //prints 100
marks.push(50) //adds 50 as new element at the last
console.log(marks) //prints entire array


// Objects: one thing described by named properties
/**
 * 
 * @Notes
 * An object is described by its properties. It describes one thing using key-value pairs.
 * One can only access its values by its name not by its position.
 * In TS, we need to describe the object's shape by its type and not by interface.
 */


type Student = {
    readonly name: string,
    age: number,
    readonly studentId: string | number
    studentClass: string
}

const stud: Student = {
    name: "Rohit Paul",
    age: 28,
    studentId: "S000010",
    studentClass: "E2 - Jr Dev."
}

stud.name //reads Rohit Paul
stud.age //reads 28

console.log(`Student ${stud.studentId} is doing well.`); //template literal
console.log(stud.studentClass); //prints E2 - Jr Dev.
// Array or object? An array is a list of similar things. An object is one thing described with details.




// Arrays of objects: This is a list of objects. Real data is almost always a list of objects: users, products, tasks, test data, API responses etc.
const studs: Student[] = [
    {name: "Katy Perry", age: 29, studentClass: "E2 - Sr. Dev.", studentId: "K000009"},
    {name: "Taylor Swifr", age: 27, studentClass: "E2 - Tester", studentId: "K000011"},
    {name: "Okish Maine", age: 40, studentClass: "E2 - Super Sr. Dev.", studentId: "OK00010"}
]

// to access a value of an object from the list of objects..
studs[0].name //should read Katy Perry
studs[2].studentClass //should read E2 - Super Sr. Dev.
console.log(studs[0].name); //should print Katy Perry
console.log(studs[2].studentClass); //should print E2 - Super Sr. Dev.




//Nested Objects: Objects within objects
/**
 * 
 * @Notes
 * A property can itself be an array or an object
 * FYI: Union operator denoted by | allows a value to be of one of several types like a logical OR.
 * Whereas, Intersection operator denoted by & combines types into a single type that requires all properties of two or more types
 * like logical AND.
 */
type StudentRecord = Student & {
    rohitMarks: {
        Botany: number,
        Zoology: number,
        ComputerScience: number,
        Enlgish: number,
        Math: number,
        French: number 
    },
    classStrength: [string, number]
}

const studRecords: StudentRecord = {
    rohitMarks: {
        Botany: 95,
        Zoology: 81,
        ComputerScience: 88,
        Enlgish: 99,
        Math: 96,
        French: 77
    },
    classStrength: ["Class E2", 90],
    name: "Rohan Reddy",
    age: 29,
    studentClass: "Amazon - TECH",
    studentId: "US2356"
}

// The way to access the properties of this object...
console.log(`Rohit's score in Math:` , studRecords.rohitMarks.Math);
// the way to access the items of an array is by accessing its index first..
console.log(`The class that Rohit is in is:`, studRecords.classStrength[0]);




//Optional and Readonly properties
/**
 * 
 * @Notes
 * Optional is denoted by '?' - it means the property might not be there (its type becomes type | undefined).
 * Readonly means its property cannot be changed after the object is created.
 * 
 */

type VideoGamer = {
    readonly gamerName: string,
    gamerAge: number,
    gamerHobby?: [
        string, string, string
    ],
    gamerHeight: number | string,
    gamerWeight: number | string
}

const gamerBoy: VideoGamer = {
    gamerName: "Rohit Paul",
    gamerAge: 28,
    gamerHobby: [
        "Singing", "Videgaming", "Working out"
    ],
    gamerHeight: 183,
    gamerWeight: "6.0 Ft"
}

// console.log(gamerBoy.gamerHobby[2]); --> this will error out since our type VideoGamer has a property thats an optional and is possibly undefined
// to still use the property for read/display we can use optional chaining
console.log(gamerBoy.gamerHobby?.[2]);

// another alternative is to use an if stmt
if (gamerBoy.gamerHobby){
    console.log(`There are totally ${gamerBoy.gamerHobby?.length} hobbies.`);
    console.log(`Rohit's favorite hobby is ${gamerBoy.gamerHobby?.[2]} `);
}
// gamerBoy.gamerName = "yoy" --> Cannot assign to 'gamerName' because it is a read-only property.



// Array Methods
/**
 * 
 * @Notes
 * These are built-in methods that are part of an array list intended to do various jobs like
 * transform, filter, find, total, sort etc.
 * 
 * How they work: you pass a small arrow function. And the method calls the item once per each time and uses what it gives back.
 * 
 * @example:
 * (l) => l.name
 * Here it means take one item 'l' and give back its name
 * Without {} it returns automatically. If we specify {} we must write return keyword
 */

// map - gives back new array but same length. Used to transform every item
// filter - gives back new but shorter array. Filters the list and keeps the matches
// find - gives back a specific item in the array or undefined. Used to get a specific item.
// sort - gives back the same array and same length. Used to sort the order of the items
// some/any - check for true/false. Used to check any/all
// reduce - gives back one value. Used to calc total, average, max


// Create an object type and initialize an array of objects
type Learning = {
    name: string,
    city: string,
    score: number
}

const learners: Learning[] = [
    {name: "Rohit Paul", city: "Chennai", score: 95},
    {name: "Kathiravan", city: "Tanjore", score: 97},
    {name: "Murugan", city: "Chennai", score: 97.5},
    {name: "Leon S Kennedy", city: "Raccoon City", score: 98},
    {name: "Ada", city: "Raccoon City", score: 70}
]

const learners2: Learning[] = [
    {name: "Rohit Paul", city: "Chennai", score: 95},
    {name: "Kathiravan", city: "Tanjore", score: 94},
    {name: "Murugan", city: "Chennai", score: 90},
    {name: "Leon S Kennedy", city: "Raccoon City", score: 70},
    {name: "Ada", city: "Raccoon City", score: 92}
]

//if i want to only get the names of the learners...
const learnerNamesOnly = learners.map((l) => l.name)
console.log(learnerNamesOnly);
console.log(`Newest trainee to E2 is ${learnerNamesOnly[0]}`);
console.log(`${learnerNamesOnly[0]}'s trainer is ${learnerNamesOnly[2]}`);


//if i want to get back a certain name or record from the array...
const learnersWhoScoredHighest = learners.filter((l2) => {
    if (l2.score >= 97){
        return l2.name
    }
})
console.log(learnersWhoScoredHighest);
console.log(`${learnersWhoScoredHighest[0].name} scored ${learners[1].score}. Bravo!`);
console.log(`${learnersWhoScoredHighest[1].name} scored ${learners[2].score}. Wow!!`);

//if i want to find only a particular item...
// const findACertainLearnerWithLowestScore = learners.find((l3) => l3.name === "Rohit Paul")
// console.log(findACertainLearnerWithLowestScore?.score)// we use optional here because TS needs to plan if an item isnt found. In that case, it has to return undefined


//If i want to check if theres a record or name whos score is particularly less -> we can use some
/**
 * @Notes
 * .some() --> returns true or false. Checks if one element satisfies a specific condition
 * .every() --> Checks if all elements satifies the condition. Both return a boolean without mutating the array
 */
const checkIfTheresALearnerWhoScoredLess = learners.some((l4) => l4.score < 97)
console.log(checkIfTheresALearnerWhoScoredLess);

//If i want to check all elements that satisfies the condition
const checkIfTheresSomeOrAllNames = learners.every((l5) => l5.score <= 95)
console.log(checkIfTheresSomeOrAllNames); // prints false because not all element has the score 95 or below
// Because every asks: "is every single learner's score 95 or less?" One learner who doesn't fit is enough to make the answer false.
// Kathiravan's 97 is above 95, so not all learners pass, and the result is false.
// every stops at the first failure, because one failure already settles the answer.


//another scenrario: when the score is actually 95 and less for all learners...
const checkIfTheresSomeOrAllNames2 = learners2.every((l5) => l5.score <= 95)
console.log(checkIfTheresSomeOrAllNames2); // prints true because all the elements in the array has the score 95 and below

//Say if i want to find the totals or max value or average values...
const findTheTotalScoreOnly = learners.reduce((total, l) => total + l.score, 0)
console.log(findTheTotalScoreOnly);
//here total takes the initial value 0 and then l.score gets the first score value and returns the result
//then the total + l.score which is total + next score value. This returns the total and so on...


//If i want to rank the names of learners from last to first....
const sortOrderFromFirstToLast = [...learners2].sort((a,b) => b.score - a.score).map((l) => l.name)
console.log(sortOrderFromFirstToLast);


/**
 * 
 * Object Destructuring
 * 
 * @Notes
 * Destructuring means to take properties out of an object (or items out of an array) into their own variables.
 * Why? Writing firstLearner.name or firstLearner.age is repetitive again and again.. hence with destructuring, we can do it in 1 line  
 * 
 */

// example
const somethingLearner = learners[0]
const {city} = somethingLearner
console.log(city);


// Destructuring with renaming
/**
 * @Notes
 * Why rename? Sometimes the property name clashes with something that already exists.
 * TS already knows a global called name, so you cant create one at the top of your file. You
 * give it a different name instead.
 * 
 * @syntax
 * { originalName: newName }
 */

const {name: personName, score: personScore} = somethingLearner //here personName and personScore get the object properties of name and score from 
// somethingLearner
console.log(personName, personScore);


// Array Destructuring
/**
 * @Notes
 * It matches by position and not by name. Thats why we use [] instead of {}
 */

// long way
// const firstOne = learners[0]
// const secondOne = learners[1]
// console.log(firstOne.name, secondOne.name);


// short way - [ ] on the left means "take items out of an array by position"
//index: 0         1
const [firstOne, secondOne] = learners
console.log(firstOne.name, secondOne.name);



// Destructuring inside a callback
/**
 * @Notes
 * forEach gives your function one learner object each time it goes round
 */

//long way: l is a parameter that holds one learner object on each turn of the loop. I read its properties with l.name and l.score.
learners.forEach((l) =>{
    console.log(`${l.name} scored ${l.score} marks!`);
})

//short way: I destructure the object right in the parameter. { name, score } takes those two properties out of each learner and turns
//them into variables, so I can use name and score directly. The names inside {} must match real property names in Learning.
learners.forEach(({name, score}) => {
    console.log(`Short way btw: ${name} has scored ${score}`);
})



// Object Spread: copy and change
/**
 * @Notes
 * Object spead uses a 3-dot syntax (...) inside an object literal to copy the enumerable own properties of the existing object into
 * a new object while type checking the result
 */

// example 1 - long way
const firstObj = learners[0]
const updatedObj = {
    name: firstObj.name,
    city: firstObj.city,
    score: 100
}

// example 2 - short way - instead of using objects and accessing its properties like above manually.. we can use the object spread
const secondObj = learners[1]
const thirdObj = learners[2]
const spreadObj = {...secondObj, ...thirdObj}
console.log(spreadObj);
/**
 * @notes
 * Here as you can see in the terminal, when you tried to printout 2 object spreads, the first one '...secondObj' was 
 * overwritten by the second one '...thirdObj'. If you had only given 1 spread, it would have printed only ...secondObj.
 * 
 * Reason: Spread doesn't put two objects side by side. It merges them into one, and the later one wins on any matching names.
 */



// Array Spread
/**
 * @Notes
 * 
 */