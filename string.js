/* Single Quotes: 'Hello'
Double Quotes: "Hello"
Backticks: `Hello` (এটি ES6-এ এসেছে, যা ডায়নামিক টেক্সটের জন্য খুব কার্যকর) */

// String Declaration
let name = "Arif";           // ডাবল কোট ব্যবহার করে
let city = 'Dhaka';          // সিঙ্গেল কোট ব্যবহার করে
let message = `Hello, I live in ${city}`; // ব্যাকটিক ব্যবহার করে (Template Literal)

console.log(name);    // আউটপুট: Arif
console.log(message); // আউটপুট: Hello, I live in Dhaka

// String Properties
let text = "JavaScript";
console.log(text.length); // আউটপুট: 10


// String Methods
let fruit = "Apple";
console.log(fruit.toUpperCase()); // আউটপুট: APPLE
console.log(fruit.toLowerCase()); // আউটপুট: apple

// String Concatenation
let firstName = "Abdul";
let lastName = "Kalam";
let fullName = firstName + " " + lastName;
console.log(fullName); // আউটপুট: Abdul Kalam


// Accessing Characters in a String
let word = "Hello";
console.log(word[0]); // আউটপুট: H
console.log(word[1]); // আউটপুট: e


// String Slicing
let texts = "JavaScript is fun!";
let result = texts.slice(0, 10); // ০ থেকে শুরু করে ১০ নম্বর ইনডেক্সের আগে পর্যন্ত
console.log(result); // আউটপুট: JavaScript




// Splitting Strings
let fruits = "Mango, Apple, Orange";
let fruitArray = fruits.split(", "); // কমা এবং স্পেস দেখে ভাগ করবে
console.log(fruitArray); // আউটপুট: ["Mango", "Apple", "Orange"]
console.log(fruitArray[0]); // আউটপুট: Mango



// Replacing Substrings
let messages = "I love Python!";
let newMessage = messages.replace("Python", "JavaScript");
console.log(newMessage); // আউটপুট: I love JavaScript!



// Example: Date String Splitting
let date = "2026-01-14";
let parts = date.split("-"); 
console.log(parts); // ["2026", "01", "14"]
console.log("বছর হলো: " + parts[0]); // বছর হলো: 2026