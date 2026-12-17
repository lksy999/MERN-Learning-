//dates

let myDate = new Date();
// console.log(myDate.toString());
// console.log(myDate.getFullYear());
// console.log(myDate.toDateString());

// console.log(typeof myDate);

let myCreatedDate = new Date(2026,0,23);
// months are zero based
// console.log(myCreatedDate.toDateString());

//comparison should be done using getTime() method
//milliseconds since 1970

let timeStamp = myDate.getTime();

// console.log(timeStamp);

//to get the time in seconds divide by 1000

let seconds = Math.floor(timeStamp/1000);
// console.log(seconds);

//to get the time in minutes divide by 60       
let minutes = Math.floor(seconds/60);
// console.log(minutes);   

//to get the time in hours divide by 60
let hours = Math.floor(minutes/60);
// console.log(hours);



//function 
//
function myName(){
    console.log("lak");
    console.log("shay");
}
//myName is the reference of the function and () with paranthesis then this is the
//execution
// myName();

//function to add to number

function addTwonumber(Number1,Number2){
    // console.log(Number1 + Number2);
    let result = Number1 + Number2;
    return result;
}

let result = addTwonumber(2,3);

// console.log(result);

//to get username name and console it 

function isLoggedin(username){
    return `${username} thanku! for login`;
}

// console.log(isLoggedin("lakshay"));

//... rest operatar and spread operator 

function calculateCartprice(...prices){
    return prices;
}
// //array me ye sab add ho jaenge
// console.log(calculateCartprice(100,200,300,400,500));

//how to pass an object in function

const user = {
    username : "lakshay",
    email : "lakshaysharma999@gmail.com"
};

// function getUserDetails({username,email}){
//     return `username is ${username} and email is ${email}`;
// };
//or u can do this way also

function getUser(anyobject){
    console.log(`username is ${anyobject.username} and email is ${anyobject.email}`);
};

// console.log(getUser(user));
// console.log(getUserDetails(user)); 

//how can we pass an array in function

const newArray = [100,200,300];

function getUserarray(getArray){
    // console.log(`this is the index [1] of an array ${getArray[1]}`);
    //or
    return getArray[1];
}

console.log(getUserarray(newArray));