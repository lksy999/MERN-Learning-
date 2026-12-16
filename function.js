//dates

let myDate = new Date();
// console.log(myDate.toString());
// console.log(myDate.getFullYear());
// console.log(myDate.toDateString());

console.log(typeof myDate);

let myCreatedDate = new Date(2026,0,23);
// months are zero based
// console.log(myCreatedDate.toDateString());

//comparison should be done using getTime() method
//milliseconds since 1970

let timeStamp = myDate.getTime();

console.log(timeStamp);

//to get the time in seconds divide by 1000

let seconds = Math.floor(timeStamp/1000);
// console.log(seconds);

//to get the time in minutes divide by 60       
let minutes = Math.floor(seconds/60);
// console.log(minutes);   

//to get the time in hours divide by 60
let hours = Math.floor(minutes/60);
// console.log(hours);

