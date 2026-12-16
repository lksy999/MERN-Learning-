//singleton objects are objects that can only have one instance. They are often used to represent a single entity or concept in an application, such as a configuration object or a database connection. In JavaScript, singleton objects can be created using the module pattern or by using the Object.create() method.

const tinder = new Object();

// console.log(tinder); // Output: {}
tinder.id = 1;
tinder.name = "Tinder"; 

// console.log(tinder); // Output: {id: 1, name: "Tinder"}

//objects ke andar hum kaisare objects ko create kar sakte hai, unke properties ko access kar sakte hai, unke properties ko update kar sakte hai, aur unke properties ko delete kar sakte hai.

const student = {
    name: {
        firstName: "Lakshay",
        middleName: "Kumar",
        lastName: "Sharma"
    },
    age: 22,
    branch: "CSE",
    college: "VGI"
};

// console.log(student.name.firstName); // Output: Lakshay

// to combine an objects

const obj1 = {1:"a",2:"b",3:"c"};
const obj2 = {4:"a",5:"b",6:"c"};
const obj3 = {7:"a",8:"b",9:"c"};

const obj4 = Object.assign({},obj1,obj2,obj3);
//{} taget where the result added objects will be stored 
//in this obj1 obj2 ... are the sources to add the objects.

// console.log(obj4); // Output: {1: "a", 2: "b", 3: "c", 4: "a", 5: "b", 6: "c", 7: "a", 8: "b", 9: "c"}

//object destruction is a feature in JavaScript that allows us to extract values from objects and assign them to variables in a more concise and readable way. It can be used to extract properties from an object and assign them to variables with the same name as the property, or to assign them to variables with different names.

const student1 = {
    name: "Lakshay",
    age: 22,
    branch: "CSE",
    college: "VGI"
};

const {age,branch,college} = student;

console.log(age); // Output: 22
console.log(branch); // Output: CSE
console.log(college); // Output: VGI

//json (JavaScript Object Notation) is a lightweight data interchange format that is easy for humans to read and write, and easy for machines to parse and generate. It is often used to transmit data between a server and a web application as an alternative to XML.

const student2 = {
    name: "Lakshay",
    age: 22,
    branch: "CSE",
    college: "VGI"
};

const jsonString = JSON.stringify(student);

// console.log(jsonString); // Output: {"name":"Lakshay","age":22,"branch":"CSE","college":"VGI"}

const jsonObject = JSON.parse(jsonString);

// console.log(jsonObject); // Output: {name: "Lakshay", age: 22, branch: "CSE", college: "VGI"}   