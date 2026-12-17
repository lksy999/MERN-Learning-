//variables in js

//it can be declared using var, let and const and automatically assigned a value:

let name = "Lakshay";
let x = 10;

const y = 20;

//rules for identifiers is 

// variables Names can contain letters, digits, underscores, and dollar signs.
// varNames must begin with a letter, a $ sign or an underscore (_).
// varNames are case sensitive (X is different from x).
// Reserved words (JavaScript keywords) cannot be used as names.

/// const array 

const cars = ["Saab", "Volvo", "BMW"];

cars[0] = "Toyota"; // This adds a new element (Toyota) to the array

cars.splice(0, 2, "Honda" , "Nissan", "Hyundai"); // This removes the first two elements of the array and adds three new elements (Honda, Nissan, Hyundai) in their place

cars.push("BMW"); // This adds a new element (BMW) to the end of the array

console.log(cars); // Output: ["Honda", "Nissan", "Hyundai", "BMW"]

///const objects 

const student = {
    name: "Lakshay",
    age: 22,
    branch: "CSE",
    college: "VGI"
};


//dot notation is used to access the properties of an object.

console.log(student.name); // Output: Lakshay

//to update the properties of an object, we can use dot notation or bracket notation.

student.age = 23; // This updates the age property of the student object to 23

//adding new properties to an object can be done using dot notation or bracket notation.

student.semester = 6; // This adds a new property semester to the student object with a value of 6
//to freeze an object and prevent any changes to it, we can use Object.freeze() method.

Object.freeze(student);
console.log(student); // Output: {name: "Lakshay", age: 23, branch: "CSE", college: "VGI", semester: 6}

// Nullish Coalescing Operator (??) in JavaScript is used to provide a default value when a variable is null or undefined.

// In simple words:

// If the value on the left is null or undefined, use the value on the right. Otherwise, use the left value.

let username = null;

let name1 = username ?? "Guest";

console.log(name1);