let basket = null; 
console.log(basket); // আউটপুট দেখাবে: null

let currentUser = null; // বর্তমানে কোনো ইউজার লগ-ইন করা নেই

// যখন ইউজার লগ-ইন করবে তখন ভ্যালু আপডেট হবে
currentUser = { name: "Arif", id: 101 };
console.log(typeof null); // আউটপুট: "object"

console.log(null == undefined); // true (কারণ দুইটার মানই 'খালি' নির্দেশ করে)
console.log(null === undefined); // false (কারণ তাদের ডাটা টাইপ আলাদা)