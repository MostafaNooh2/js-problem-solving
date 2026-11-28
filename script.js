// =============================================================================================
// 1-
// Ask user for their name and age, then display a personalized message using console.log()

var name = prompt("Enter your name:")
var age = prompt("Enter your age:")

console.log(`Hello ${name}! You are ${age} years old and you were born around ${2026 - age}`);

// ================================================================================================

// 2-
// Problem Description
// Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95

var amount = Number(prompt("Enter amount in EGP:"))

var USD = Math.round((amount / 47.22) * 100) / 100;
var EUR = Math.round((amount / 54.35) * 100) / 100 +"0";
var GBP = Math.round((amount / 61.95) * 100) / 100;

console.log(`${amount} EGP = $${USD} USD, €${EUR} EUR, £${GBP} GBP`);

// ===================================================================================================
// 3-
// Problem Description
// Get a number from user, check if it's even or odd, display result

var num = Number(prompt("Enter a Number:"));

if(num %2==0){
console.log(`${num} is an even number`)
}

else{
console.log(`${num} is an odd number`)
}

// =========================================================================================================
// 4-
// Problem Description
// Declare a variable `hour` and assign it a number between 0 and 23. Use an `if-else if-else` statement to log "Good morning!" (0-11), "Good afternoon!" (12-17), or "Good evening!" (18-23)
// Key Concepts

var hour = Number(prompt("enter the hour now:"));

if(hour <=17 && hour > 8){
console.log('Good afternoon!')
}
else if(hour<=8 && hour >=0){
console.log("Good morning!")
}
else{
console.log("Good evening!")
}
// ====================================================================================================
// 5-
// Problem Description
// Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)

var score1 = Number(prompt('Enter first score'));
var score2 = Number(prompt('Enter second score'));
var score3 = Number(prompt('Enter third score'));

var avg = ((score1 + score2 + score3) / 3).toFixed(2);

if (avg >= 50) {
    console.log(`Average: ${avg}, Status: Pass`);
}
else {
    console.log(`Average: ${avg}, Status: Fail`);
}

// ====================================================================================================
// 6-
// Problem Description
// Get two numbers and an operator (+,-,*,/), perform calculation and display result


var num1 =Number(prompt(`Enter the first num:`));
var num2 =Number(prompt(`Enter the second num:`));
var operator =prompt(`Enter the operator:`);
 
if (operator == "+") {
    console.log(`${num1} + ${num2} = ${num1 + num2}`);
}

else if(operator =="-"){
console.log(`${num1} - ${num2} = ${num1 - num2}`);
}

else if(operator =="*"){
console.log(`${num1} * ${num2} = ${num1 * num2}`);
}

else if(operator =="/"){
console.log(`${num1} / ${num2} = ${num1 / num2}`);
}
else{
console.log(`inv operator`);
}

// =========================================================================================================

// 7-
// Problem Description
// Get a number, print its multiplication table from 1 to 10 with formatting

var num = Number(prompt("Enter your Number:"));
var result = "";

for (var i = 1; i <= 10; i++) {
  
 result += `${num} x ${i} = ${num * i}\n`;
}

console.log(result)
// =============================================================================================================

// 8-
// Problem Description
// Use a `for` loop to print even numbers from 2 to 10

for( i=2;i<=10;i+=2){
console.log(i);
}
// =======================================================================================================

// 9-
// Problem Description
// Use a `for` loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps

var factorial=1;
 for( var i=1; i<=5;i++){
 factorial*=i;
}
console.log(factorial);

// ==================================================================================================================
// 10-
// Problem Description
// Use a `while` loop to find the smallest integer `n` such that `n * n` is greater than 50. Log `n`

var n= 1;
while( n*n <=50){
n++;
}
console.log(n)
// =======================================================================================================
// 11-
// Problem Description
// Get two numbers from user, swap their values without using a third variable, display them after swapping

var num1 = Number(prompt('Enter the first num:'));
var num2 = Number(prompt('Enter the second num:'));

console.log(`After Swapping: num1=${num2}, num2=${num1}`)
// ==========================================================================================================
// 12-Problem Description
// Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)

var age = Number(prompt("Enter your age:"));

var hasTicket = Boolean(prompt("Do you have a ticket?") === "yes");

if (age >= 18 || hasTicket) {
    console.log("Access granted: true");
}
else {
    console.log("Access granted: false");
}

// ==========================================================================================================

// 13-Problem Description
// Get three numbers, find and display the largest using nested if statements

var a = Number(prompt("Enter the num:"));
var b = Number(prompt("Enter the num:"));
var c = Number(prompt("Enter the num:"));

if( a>=b && a>=c){
console.log( `Largest number is: ${a}`);
}

else if( b>=a && b>=c){
console.log( `Largest number is: ${b}`);
}

else{
console.log( `Largest number is: ${c}`);
}

// ===========================================================================================================

// 14-Problem Description
// Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)

var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regular = Math.min(hours, 40) * rate;
var overtime = 0;

if (hours > 40) {
    overtime = (hours - 40) * rate * 1.5;
}

var total = regular + overtime;

console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);
// ====================================================================================================

// 15-Problem Description
// BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-29.9), Obese(30+)

var weight= Number(prompt("enter your weight:"));
var height= Number(prompt("enter your height:"));

var BMI = weight / (height*height)

if (BMI < 18.5) {
    console.log(`BMI: ${BMI.toFixed(2)} - Underweight`);
}
else if (BMI < 25) {
    console.log(`BMI: ${BMI.toFixed(2)} - Normal weight`);
}
else if (BMI < 30) {
    console.log(`BMI: ${BMI.toFixed(2)} - Overweight`);
}
else {
    console.log(`BMI: ${BMI.toFixed(2)} - Obese`);
}

// ======================================================================================

// 16-Problem Description
// Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price

var amount = Number(prompt("Enter amount:"));

var tax = 0.1 * amount;
var disc = 0;

if (amount > 100) {
    disc = 0.05 * amount;
}

console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${disc}, Final: $${amount + tax - disc}`);

// ============================================================================================
// 17-Problem Description
// Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
var operation = Number(prompt("Enter operation:"));

switch (operation) {
    case 1: {
        var currentBalance = Number(prompt("Enter current balance:"));
        console.log(`Your balance is: $${currentBalance}`);
        break;
    }

    case 2: {
        var amount = Number(prompt("Enter amount:"));
        var currentBalance = Number(prompt("Enter current balance:"));

        currentBalance -= amount;

        console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
        break;
    }

    case 3: {
        var amount = Number(prompt("Enter amount:"));
        var currentBalance = Number(prompt("Enter current balance:"));

        currentBalance += amount;

        console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
        break;
    }

    default:
        console.log("Invalid operation");
}
// ========================================================================================================
// 18-Problem Description
// Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'

var result = "";

for (var i = 1; i <= 100; i++) {

    if (i % 3 == 0 && i % 5 == 0) {
        result += "FizzBuzz ";
    }
    else if (i % 3 == 0) {
        result += "Fizz ";
    }
    else if (i % 5 == 0) {
        result += "Buzz ";
    }
    else {
        result += i + " ";
    }

}

console.log(result.trim());
// ======================================================================================================================
// 19-Problem Description
// The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the number of stars per line increases incrementally, forming a triangular structure.
//   *      
//   ** 
//   ***
//   ****
//   *****

var n = Number(prompt("Enter number:"));

for (var i = 1; i <= n; i++) {
    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars += "*";
    }

    console.log(stars +"\n");
}

// ==================================================================================================
// 20-Problem Description
// The Right Triangular Star Pattern involves printing a series of stars in a triangular shape, with each line having an incrementally increasing number of stars from left to right. This pattern is an excellent opportunity to practice loops and string concatenation in JavaScript.
//     *
//    **
//   ***
//  ****
// *****

var n = Number(prompt("Enter number:"));
var result = [];

for (var i = 1; i <= n; i++) {
    var row = "";

    for (var j = 1; j <= n - i; j++) {
        row += " ";
    }

    for (var j = 1; j <= i; j++) {
        row += "*";
    }

    result.push(row);
}

console.log(result.join("\n"));
// =========================================================================================================================

