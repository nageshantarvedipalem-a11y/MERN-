/* //symbols are primitive data types
// symbols are always generate unique identifiers
"use strict";
let name = "sai";
let peru = "sai";
console.log(name === peru);

const s1 = Symbol(name);
const s2 = Symbol(peru);

console.log(s1 === s2);

//using symbols in objects

const user = {
  name: "sai",
  [s1]: "value1",
  [s2]: "value2",
};
console.log(Object.keys(user));
 */

let student = {
  name: "sai",
  age: 20,
  marks: undefined,
};
if (student.marks === undefined) {
  console.log("key doesn't exists");
} else {
  console.log("exists");
}
//here the key is present but our statement says it doesn't exist so for this type of condition we use method .hasOwnProperty()
// this method checks only the keys present in that object not in its prototype object
console.log(student.hasOwnProperty("marks"));

let student2 = Object.create(student);
console.log(student2.hasOwnProperty(name));

// to check the property inside the prototype we use "in" operator

console.log("name" in student2);
let student3 = Object.create(student2);

console.log(name in student3); // for prototype inheritance for 3 objects it wasn't possible
