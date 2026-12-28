/* let a1 = new Array("sai", 1, 2, 3, 4, 5);
const a2 = [1, 2, 3, 4, 5, 6, 7];
a1 = a1.concat(a2);
console.log(a1);
//note we can't concat one array to another array if the arrays are declared as constant

const a3 = a1.copyWithin(a2);

console.log(a3);
a3.entries("sai teja");
console.log(a3);
const a4 = [];
a4.fill();
console.log(a4);

//array of objects

const arr1 = [
  { id: 718, name: "sai" },
  { id: 719, name: "sai" },
  { id: 710, name: "sai" },
  { id: 711, name: "sai" },
];

//console.log(arr1[0]);
for (let i = 0; i < arr1.length; i++) {
  console.log(arr1[i]);
}
 */

//Array methods

// push method
const a = [];
a.push(0);
a.push(1);
console.log(a);
a.push(2, 3, 4);
console.log(a);
/* for (let i = 0; i < 10; i++) {
  let x = Number(prompt("enter number:"));
  a.push(x);
} */
console.log(a);

//appends elements to the end of the array

//pop : deletes the last element of the array
//a.pop();
console.log(a);

console.log(a.pop());
console.log(a);

//shift
//removes first element from the array
console.log(a.shift());

//unshift
//adds element at the begining of the array
a.unshift(10, 20, 30, 40);
console.log(a);
