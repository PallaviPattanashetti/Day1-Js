// comments is js use two foward slashes

//alert("JS IS WORKING!");

console.log("This is message from the app.js!");

// this is how we would declare variable
// we know that C# is stritch programme language we have to declare the data type
// js is a loosely typed programing language

//we use  the let to declare the variables 

let myString ="Ken";
let anotherString ='Martinez';
let myInt =4; // This is an integer
let myBool = true; // This is Boolean
let myNull = null; // This my null value
var oldWay = "This is the old way to create variable"; // avoid using var
myString ="Karla";
console.log("myString");

// we use Const to prevent reassignment of the variable
const pi = 3.14;
//pi = 4;

console.log(myInt + pi);
//Js will implicity convert data type when neccessary
console.log(myString + myInt);// js will convert the integer to a string and concatenate

console.log(myString + "" + anotherString);// concatenation is JS
console.log('FullNan: ${myString} ${anotherString}');//Template literals in JS(ES6)

let myArray = [1,2,3,4, "Five", true];
console.log(myArray);

let myElement = document.getElementById("myElement");
console.log(myElement);

myElement.textContent="I changed the text from JS!";

//This is coment in my app Is on Pallavi Branch