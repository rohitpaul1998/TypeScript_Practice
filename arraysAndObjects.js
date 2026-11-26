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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a, _b, _c;
// example 1
var namesOfFamilyMembers = ["Gerard", "Shamitha", "Rohit", "Ritika"];
var agesOfFamilyMemebers = [58, 53, 28, 26];
var fmailyFlags = [true, false]; // same as boolean[]
var cities = ["Chennai", "Bengaluru"];
var scores = [];
namesOfFamilyMembers.push("Harry");
console.log(namesOfFamilyMembers);
// we can have mixed elements too in an array
var mixedSignals = ["Happy", 20, "Sad", 19, "Flirt", 18, "Indifferent", 17];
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
var fruits = ["Apple", "Banana", "CFruit", "Dragon Fruit"];
console.log(fruits[0]); //print Apple
console.log(fruits[fruits.length - 1]); //prints the last item in the list
console.log(fruits.length);
fruits[2] = "CSomeFruit";
console.log(fruits);
console.log(fruits[10]); // this will result in undefined because there is no such thing as a tenth index
// const arrays can still change  but readonly arrays cant. A const array means you can't replace the whole array , but you can change what's inside it.
var colours = ["Red", "Black", "White"];
colours.push("Navy Blue");
// colours = ["off white"]  --> Cannot assign to 'colours' because it is a constant.
var days = ["Mon", "Tue", "Wed", "Thur", "Fri"];
// days.push("Saturday") --> this property .push() does not exist on readonly string
// 2D arrays - array inside an array
var exAndOhGame = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["X", "O", "X"]
];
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
for (var _i = 0, fruits_1 = fruits; _i < fruits_1.length; _i++) {
    var fruit = fruits_1[_i];
    console.log("Wow so I like ".concat(fruit, " so much!"));
}
// basic for loop
for (var f = 0; f < fruits.length; f++) {
    console.log("".concat(f + 1, ". ").concat(fruits[f]));
}
/**
 *
 * ARRAYS AND OBJECTS - PART1 PRACTICE
 *
 */
// Q1 - Create a typed array movies containing "Inception", "Interstellar", "Tenet", and print it.
var amcTheatreShowingMoviesToday = ['Iception', 'Interstellar', 'Tenet'];
console.log(amcTheatreShowingMoviesToday);
// Q2 - Create an empty, properly typed array marks for numbers. Then add 78, 92 and 65 to it, and print it.
var costOfTheAMCTheatreMovies = [];
costOfTheAMCTheatreMovies.push(10.99, 20.99, 21.99, 16.8);
console.log(costOfTheAMCTheatreMovies);
// Q3 - Using movies, print the first movie, the last movie (without typing the number 2) and the total count, in one sentence.
console.log("First: ".concat(amcTheatreShowingMoviesToday[0]));
console.log("Last: ".concat(amcTheatreShowingMoviesToday[amcTheatreShowingMoviesToday.length - 1]));
console.log("Total: ".concat(amcTheatreShowingMoviesToday.length));
// Q4 - Replace the second movie with "Dunkirk" and print the array
amcTheatreShowingMoviesToday[1] = 'Dunkirk';
console.log(amcTheatreShowingMoviesToday);
// Q5 - Create an array ids that can hold both numbers and strings, containing 101, "A-102" and 103.
var personInfo = ["A10", 10, "A-1019", 19];
// Q6 - Create a weekdays array with "Mon", "Tue", "Wed" that cannot be changed. Print its length. Then try to push "Thu" and read the error (then remove that line).
var weekdaysArray = ["Mon", "Tue", "Wed"];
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
var marks = [90, 99, 100, 71];
marks[2]; //reads 100
console.log(marks[2]); //prints 100
marks.push(50); //adds 50 as new element at the last
console.log(marks); //prints entire array
var stud = {
    name: "Rohit Paul",
    age: 28,
    studentId: "S000010",
    studentClass: "E2 - Jr Dev."
};
stud.name; //reads Rohit Paul
stud.age; //reads 28
console.log("Student ".concat(stud.studentId, " is doing well.")); //template literal
console.log(stud.studentClass); //prints E2 - Jr Dev.
// Array or object? An array is a list of similar things. An object is one thing described with details.
// Arrays of objects: This is a list of objects. Real data is almost always a list of objects: users, products, tasks, test data, API responses etc.
var studs = [
    { name: "Katy Perry", age: 29, studentClass: "E2 - Sr. Dev.", studentId: "K000009" },
    { name: "Taylor Swifr", age: 27, studentClass: "E2 - Tester", studentId: "K000011" },
    { name: "Okish Maine", age: 40, studentClass: "E2 - Super Sr. Dev.", studentId: "OK00010" }
];
// to access a value of an object from the list of objects..
studs[0].name; //should read Katy Perry
studs[2].studentClass; //should read E2 - Super Sr. Dev.
console.log(studs[0].name); //should print Katy Perry
console.log(studs[2].studentClass); //should print E2 - Super Sr. Dev.
var studRecords = {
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
};
// The way to access the properties of this object...
console.log("Rohit's score in Math:", studRecords.rohitMarks.Math);
// the way to access the items of an array is by accessing its index first..
console.log("The class that Rohit is in is:", studRecords.classStrength[0]);
var gamerBoy = {
    gamerName: "Rohit Paul",
    gamerAge: 28,
    gamerHobby: [
        "Singing", "Videgaming", "Working out"
    ],
    gamerHeight: 183,
    gamerWeight: "6.0 Ft"
};
// console.log(gamerBoy.gamerHobby[2]); --> this will error out since our type VideoGamer has a property thats an optional and is possibly undefined
// to still use the property for read/display we can use optional chaining
console.log((_a = gamerBoy.gamerHobby) === null || _a === void 0 ? void 0 : _a[2]);
// another alternative is to use an if stmt
if (gamerBoy.gamerHobby) {
    console.log("There are totally ".concat((_b = gamerBoy.gamerHobby) === null || _b === void 0 ? void 0 : _b.length, " hobbies."));
    console.log("Rohit's favorite hobby is ".concat((_c = gamerBoy.gamerHobby) === null || _c === void 0 ? void 0 : _c[2], " "));
}
var learners = [
    { name: "Rohit Paul", city: "Chennai", score: 95 },
    { name: "Kathiravan", city: "Tanjore", score: 97 },
    { name: "Murugan", city: "Chennai", score: 97.5 },
    { name: "Leon S Kennedy", city: "Raccoon City", score: 98 },
    { name: "Ada", city: "Raccoon City", score: 70 }
];
var learners2 = [
    { name: "Rohit Paul", city: "Chennai", score: 95 },
    { name: "Kathiravan", city: "Tanjore", score: 94 },
    { name: "Murugan", city: "Chennai", score: 90 },
    { name: "Leon S Kennedy", city: "Raccoon City", score: 70 },
    { name: "Ada", city: "Raccoon City", score: 92 }
];
//if i want to only get the names of the learners...
var learnerNamesOnly = learners.map(function (l) { return l.name; });
console.log(learnerNamesOnly);
console.log("Newest trainee to E2 is ".concat(learnerNamesOnly[0]));
console.log("".concat(learnerNamesOnly[0], "'s trainer is ").concat(learnerNamesOnly[2]));
//if i want to get back a certain name or record from the array...
var learnersWhoScoredHighest = learners.filter(function (l2) {
    if (l2.score >= 97) {
        return l2.name;
    }
});
console.log(learnersWhoScoredHighest);
console.log("".concat(learnersWhoScoredHighest[0].name, " scored ").concat(learners[1].score, ". Bravo!"));
console.log("".concat(learnersWhoScoredHighest[1].name, " scored ").concat(learners[2].score, ". Wow!!"));
//if i want to find only a particular item...
// const findACertainLearnerWithLowestScore = learners.find((l3) => l3.name === "Rohit Paul")
// console.log(findACertainLearnerWithLowestScore?.score)// we use optional here because TS needs to plan if an item isnt found. In that case, it has to return undefined
//If i want to check if theres a record or name whos score is particularly less -> we can use some
/**
 * @Notes
 * .some() --> returns true or false. Checks if one element satisfies a specific condition
 * .every() --> Checks if all elements satifies the condition. Both return a boolean without mutating the array
 */
var checkIfTheresALearnerWhoScoredLess = learners.some(function (l4) { return l4.score < 97; });
console.log(checkIfTheresALearnerWhoScoredLess);
//If i want to check all elements that satisfies the condition
var checkIfTheresSomeOrAllNames = learners.every(function (l5) { return l5.score <= 95; });
console.log(checkIfTheresSomeOrAllNames); // prints false because not all element has the score 95 or below
// Because every asks: "is every single learner's score 95 or less?" One learner who doesn't fit is enough to make the answer false.
// Kathiravan's 97 is above 95, so not all learners pass, and the result is false.
// every stops at the first failure, because one failure already settles the answer.
//another scenrario: when the score is actually 95 and less for all learners...
var checkIfTheresSomeOrAllNames2 = learners2.every(function (l5) { return l5.score <= 95; });
console.log(checkIfTheresSomeOrAllNames2); // prints true because all the elements in the array has the score 95 and below
//Say if i want to find the totals or max value or average values...
var findTheTotalScoreOnly = learners.reduce(function (total, l) { return total + l.score; }, 0);
console.log(findTheTotalScoreOnly);
//here total takes the initial value 0 and then l.score gets the first score value and returns the result
//then the total + l.score which is total + next score value. This returns the total and so on...
//If i want to rank the names of learners from last to first....
var sortOrderFromFirstToLast = __spreadArray([], learners2, true).sort(function (a, b) { return b.score - a.score; }).map(function (l) { return l.name; });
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
var somethingLearner = learners[0];
var city = somethingLearner.city;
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
var personName = somethingLearner.name, personScore = somethingLearner.score; //here personName and personScore get the object properties of name and score from 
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
var firstOne = learners[0], secondOne = learners[1];
console.log(firstOne.name, secondOne.name);
// Destructuring inside a callback
/**
 * @Notes
 * forEach gives your function one learner object each time it goes round
 */
//long way: l is a parameter that holds one learner object on each turn of the loop. I read its properties with l.name and l.score.
learners.forEach(function (l) {
    console.log("".concat(l.name, " scored ").concat(l.score, " marks!"));
});
//short way: I destructure the object right in the parameter. { name, score } takes those two properties out of each learner and turns
//them into variables, so I can use name and score directly. The names inside {} must match real property names in Learning.
learners.forEach(function (_a) {
    var name = _a.name, score = _a.score;
    console.log("Short way btw: ".concat(name, " has scored ").concat(score));
});
// Object Spread: copy and change
/**
 * @Notes
 * Object spead uses a 3-dot syntax (...) inside an object literal to copy the enumerable own properties of the existing object into
 * a new object while type checking the result
 */
// example 1 - long way
var firstObj = learners[0];
var updatedObj = {
    name: firstObj.name,
    city: firstObj.city,
    score: 100
};
// example 2 - short way - instead of using objects and accessing its properties like above manually.. we can use the object spread
var secondObj = learners[1];
var thirdObj = learners[2];
var spreadObj = __assign(__assign({}, secondObj), thirdObj);
console.log(spreadObj);
