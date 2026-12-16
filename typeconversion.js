//type conversion 


let car = "BMW";
console.log(car, typeof car);

let num = 5;
console.log(num, typeof num);

let str = "123";
console.log(str, typeof str);


//we use Number() function to convert string to number
let num1 = Number(str);
console.log(num1, typeof num1);

//If the string is not a valid number, the result of such a conversion is NaN

let str1 = "Hello";
let num2 = Number(str1);
console.log(num2, typeof num2); // NaN

//We can also use parseInt() and parseFloat() functions to convert string to number
let str2 = "123.45";
let num3 = parseInt(str2);
console.log(num3, typeof num3); // 123  

let num4 = parseFloat(str2);
console.log(num4, typeof num4); // 123.45

//We can also use the unary plus operator (+) to convert string to number
let str3 = "456";
let num5 = +str3;
console.log(num5, typeof num5); // 456      

//We can use the String() function to convert number to string
let num6 = 789;
let str4 = String(num6);
console.log(str4, typeof str4); // "789"