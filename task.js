// Task 1: E-commerce Cart System
let cart1 = [{name: "Shirt", price: 500}, {name: "Shoes", price: 1500}];
let cart2 = [{name: "Watch", price: 2000}];

// Merge, add, and remove
let mergedCart = [...cart1, ...cart2];
mergedCart.push({name: "Hat", price: 300});
mergedCart.pop();

// Calculate Total
let total = mergedCart.reduce((sum, item) => sum + item.price, 0);
console.log("Task 1 Total Price:", total);

// Task 2: User Profile Management
let user = { name: "Naveen", role: "Trainee", salary: 20000 };
let update = { role: "Developer", salary: 50000 };

let updatedUser = { ...user, ...update };
let { name, role, salary } = updatedUser; // Destructuring
console.log(`Task 2: ${name} is now a ${role} earning ${salary}`);

// Task 3: Team Score System
function teamScore(teamName, ...scores) {
    let total = scores.reduce((a, b) => a + b, 0);
    let highest = Math.max(...scores);
    console.log(`Task 3: Team ${teamName} | Total: ${total} | High: ${highest}`);
}
teamScore("Avengers", 10, 20, 30);

// Task 4: Nested Data Extraction
let apiData = { user: { name: "Naveen", address: { city: "Bangalore", pincode: 560001 }}};
let { name: uName, address: { city, pincode }} = apiData.user;
console.log(`Task 4: ${uName} lives in ${city} - ${pincode}`);

// Task 5: Array Dashboard
let users = ["A", "B", "C", "D", "E"];
users.splice(2, 2, "X", "Y"); // Remove C,D and add X,Y
console.log("Task 5 Users:", users.slice(0, 3)); // First 3
console.log("B exists?", users.includes("B"), "| Index of E:", users.indexOf("E"));

// Task 6: Data Cleaning Tool
let messyData = [1, 2, [3, 4, [5]], null, undefined, "hello"];
let cleanData = messyData.flat(Infinity).filter(val => val != null);
console.log("Task 6 Clean Array:", cleanData);

// Task 7: Sorting Bug Fix
let prices = [1000, 200, 50, 5000];
// Default sort fails because it converts numbers to strings (alphabetical)
prices.sort((a, b) => a - b); 
console.log("Task 7 Correct Sort:", prices);

// Task 8: Analytics Report
let orders = [{id:1, amount:100}, {id:2, amount:200}, {id:3, amount:300}];
let revenue = orders.reduce((total, order) => total + order.amount, 0);
console.log("Task 8 Revenue:", revenue, "| Avg:", revenue / orders.length);

// Task 9: Inventory System (Example logic)
let inventory = ["Apple", "Banana"];
inventory.splice(1, 1, "Orange"); // Update Banana to Orange
console.log("Task 9 Update:", inventory);

// Task 10: Interview Challenge
function processData(...data) {
    let flat = data.flat(Infinity);
    let unique = [...new Set(flat)]; // Remove duplicates
    return unique.sort((a, b) => a - b);
}
console.log("Task 10 Result:", processData(1, 2, [3, 4], [5, [6, 2]]));

