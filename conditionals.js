// Ask user for input

// 1. If Statement
let age = prompt("Enter age of a person:");
age = parseInt(age); // convert input to number

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult yet.");
}

// 2. If...Else Statement
let number = prompt("Enter number:");
number = parseInt(number);

if (number % 2 === 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}

// 3. Nested If Statement
let score = prompt("Enter score of a student:");
score = parseInt(score);

if (score >= 90) {
    console.log("Excellent");
} else {
    if (score >= 80) {
        console.log("Good");
    } else {
        if (score >= 70) {
            console.log("Fair");
        } else {
            console.log("Failed");
        }
    }
}
