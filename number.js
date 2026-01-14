// Number Data Type
let age = 25;          // পূর্ণসংখ্যা
let price = 99.50;     // দশমিক সংখ্যা
let negativeNum = -10; // ঋণাত্মক সংখ্যা
console.log(typeof age);   // আউটপুট: "number"
console.log(typeof price); // আউটপুট: "number"



// Number Methods
let x = 10;
let y = 3;
console.log(x + y); // যোগ: 13
console.log(x - y); // বিয়োগ: 7
console.log(x * y); // গুণ: 30 
console.log(x / y); // ভাগ: 3.333...
console.log(x % y); // ভাগশেষ (Remainder): 1


// NaN (Not a Number) Example
console.log("Hello" * 5); // আউটপুট: NaN (কারণ টেক্সটকে সংখ্যা দিয়ে গুণ করা যায় না)



// Number Formatting    
let pi = 3.14159;
console.log(pi.toFixed(2)); // আউটপুট: "3.14" (এটি স্ট্রিং হিসেবে রিটার্ন করে)



// Converting String to Number
let str = "100";
let num = Number(str);
console.log(num + 50); // আউটপুট: 150



// Parsing Integers and Floats from Strings
let height = "180.5cm";
console.log(parseFloat(height)); // আউটপুট: 180.5
let weight = "75.8kg";
console.log(parseInt(weight)); // আউটপুট: 75


/* সারাংশ(Summary)
জাভাস্ক্রিপ্টে পূর্ণসংখ্যা এবং দশমিক—উভয়ই Number টাইপ।
অংকে ভুল করলে বা অবৈধ ক্যালকুলেশন করলে NaN আসে।
বড় সংখ্যার ক্ষেত্রে আপনি চাইলে আন্ডারস্কোর ব্যবহার করতে পারেন(যেমন: let million = 1_000_000;), জাভাস্ক্রিপ্ট একে ১০লাখ হিসেবেই পড়বে। */