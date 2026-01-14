const person = {
    name: "Alice",
    age: 30,
    city: "New York"
};
console.log(person.name); // আউটপুট: Alice
console.log(person.age);  // আউটপুট: 30
console.log(typeof person); // আউটপুট: "object"

// Adding a new property
person.country = "USA";
console.log(person.country); // আউটপুট: USA          
// Modifying an existing property
person.age = 31;
console.log(person.age); // আউটপুট: 31   
// Deleting a property
delete person.city;
console.log(person.city); // আউটপুট: undefined   
// Nested Object
const student = {
    name: "Bob",
    marks: {
        math: 90,
        science: 85
    }
};
console.log(student.marks.math); // আউটপুট: 90