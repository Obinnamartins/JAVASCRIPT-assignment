//Answers to level One Questions
var myName = "Martins";
console.log(myName);

var myAge = 92;
console.log(`I'm ${myAge} years old`);

var isStudent = true;
console.log(isStudent);

// Answers to level two questions
var myName = "Martins";
var welcome = `Hi dear, my name is ${myName} how can i help you?`;
console.log(welcome);

var birthYear = 1881;
var now = 2025;
var currentAge = now - birthYear;
console.log(`I just clocked ${currentAge} years today,glory be to God`)


//Answers to level three questions
var myFavoriteFruit = 'Apple';
favoriteFruit = 'mango';
console.log(`I like ${myFavoriteFruit} and now I prefer ${favoriteFruit}.`);

// const pi = 3.14159;
// const pi = 3.33;
// It will show an error the const have  been decleared already.

// Answer to module three
let x = 171;
let y = 29;
console.log(x + y);
console.log(x - y);
console.log(x / y);
console.log(x * y);

let remainder = 25 % 4;
console.log(remainder);

// Answers to operators 
let a = 171;
let b = 29;
console.log(a === b);
console.log(a < b);
console.log(a > b);
console.log(a == b);

// compare string and number
console.log("10" == 10);
// "10" == 10 because == does type coercion
console.log("10" === 10);
// false,=== checks for both type and value

// Answers to logical operators
let isSunny = true;
let hasUmbrella = false;
console.log(isSunny && hasUmbrella);
console.log(isSunny || hasUmbrella);
console.log(!isSunny);

// check if a number is positive
let number = 10;
if (number > 0 && number % 2 === 0){
    console.log('The number is positive and even');
}

// Answer to challenge 
let userAge = prompt("What is your age?");
if (userAge >= 10 && userAge <= 17) {
    console.log("You'r not qualify to drive.");
} else{
    console.log("You can drive.")
}

// check if a number is between 10 and 20 or divisible by 5.
let num =18;
if ((num >=10 && num <= 20) || (num % 5 == 0)) {
    console.log("The number is between 10 and 20 or divisible by 5.");
} else{
    console.log(invalid)
}

