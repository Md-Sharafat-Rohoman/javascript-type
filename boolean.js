const isTrue = true;
const isFalse = false;

console.log(typeof isTrue); // আউটপুট: "boolean"
console.log(typeof isFalse); // আউটপুট: "boolean"

// Boolean Logic Examples
const a = 10;
const b = 5;
console.log(a > b);  // আউটপুট: true
console.log(a < b);  // আউটপুট: false
console.log(a === 10); // আউটপুট: true
console.log(b !== 5);  // আউটপুট: false  
// Logical Operators
console.log((a > b) && (b < 10)); // আউটপুট: true
console.log((a < b) || (b < 10)); // আউটপুট: true
console.log(!(a > b));             // আউটপুট: false