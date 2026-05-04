
// ------------------------------
// PSEUDOCODE
// 1. Store income and expenses
// 2. Add all expense categories
// 3. Calculate total expenses
// 4. Calculate balance
// 5. Display results
// 6. Use arrays + loops to summarize data
// ------------------------------


// ------------------------------
// Values, Data Types, and Operations
// ------------------------------

let income = 3000;//Given input income
//Expenses
let rent = 1200;
let transportation = 300;
let carLoan = 300;
let food = 200;
let health = 200; // NEW EXPENSE

let totalExpenses = rent + transportation + carLoan + food + health;//total expenses
let balance = income - totalExpenses;//calculating balance

console.log("===== BUDGET SUMMARY =====");
console.log("Income: $" + income);
console.log("Total Expenses: $" + totalExpenses);
console.log("Balance: $" + balance);

// Calculation check:
// totalExpenses = 1200 + 300 + 300 + 200 + 200 = 2200
// balance = 3000 - 2200 = 800

// ------------------------------
// Stringing Characters Together
// ------------------------------

console.log("You spent $" + rent + " on Rent");
console.log("You spent $" + transportation + " on Transportation");
console.log("You spent $" + carLoan + " on Car Loan");
console.log("You spent $" + food + " on Food");
console.log("You spent $" + health + " on Health");

// ------------------------------
// Control Structures and Logic
// ------------------------------

if (balance > 0) {//balance greater than Zero will have some money for savings
  console.log("Status: You are saving money!");
} else if (balance === 0) {//no savings
  console.log("Status: You broke even.");
} else {//need to work on budget again and reduce unnecessary expenses
  console.log("Status: You are overspending!");
}

// ------------------------------
// Building Arrays
// ------------------------------

let expenses = [rent, transportation, carLoan, food, health];
let categories = ["Rent", "Transportation", "Car Loan", "Food", "Health"];

// ------------------------------
// Using Arrays
// ------------------------------

// Add extra expense
expenses.push(150);
categories.push("Entertainment");//sometimes it is required to spend but it is optional we can save

// ------------------------------
// Working With Loops
// ------------------------------

let total = 0;

console.log("===== EXPENSE BREAKDOWN =====");

for (let i = 0; i < expenses.length; i++) {
  console.log(categories[i] + ": $" + expenses[i]);
  total += expenses[i];
}

console.log("Calculated Total Expenses: $" + total);
console.log("Final Balance from $" + (income - total) + " to $" + (income - total + expenses[5]));//Sometimes Entertainment as optional to save extra money