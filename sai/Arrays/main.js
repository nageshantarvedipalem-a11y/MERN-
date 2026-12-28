/* /* /* // Arrays in JavaScript basic declaration and initialization
let cricketers = ["sachin", "dhoni", "kohli", "rohit"];

//dynamic declaration of array
let players = [];
let n = Number(prompt("Enter the number of players"));
for (let i = 0; i < n; i++) {
  let player = prompt(`Enter the name of player ${i + 1}`);
  players.push(player);
}
console.log(`players list:${players}`); */

//inserting elements in array inside a object using a function
/* let library = {
  books: [],
  totalBooks: 0,
  addBooks: function (title) {
    this.books.push(title); //this is used to refer to the current object
    this.totalBooks++;
  },
};
const bookTitle = prompt("Enter the title of the book to add");
library.addBooks(bookTitle);
console.log(`Total books in library: ${library.totalBooks}`);
console.log(`Books in library: ${library.books}`);

let arr = [1, 2, 3, 4];
console.log(arr.length);
console.log(arr.indexOf(1));
 
//.at() used to give an specific element at a particular index
let arr = [1, 2, 3, 4];
let x = arr.at(1);
console.log(x);
let arr2 = ["a", "b", "c", "d"];
let joinedArr = arr.join(arr2);
console.log(joinedArr);
let aee = [5, 6];
aee.push(7);
console.log(aee);
aee.pop();
console.log(aee);
aee.pop(0);
console.log(aee);

let b = [1, 2, 3, 4];
b.shift(); //removes the first element of the array
console.log(b);
b.unshift(0); //adds an element at the start of the array
console.log(b);
let c = arr.slice(0, 2); // here slice create a new array without changing original array it takes array from 0 to 2-1
console.log(c);
let d = arr.splice(0, 2); // here splice changes the original array it takes array from 0 to 2-1
console.log(d);
console.log(arr);
delete arr[0]; //delete method is not used in array it is used in object
console.log(arr);

let z = arr.copyWithin(0, 2, 4); //copyWithin method is used to copy the elements of an array within the same array it takes 3 parameters first is the index where we want to copy the elements second is the index from where we want to copy the elements and third is the index till where we want to copy the elements
console.log(z);
 */

const arr = []; //array literal

const a1 = new Array(); //array constructor

const a2 = Array.of("sai", 1, 2, 3); //Arrayof method

const a3 = ["sai", , , 1];
console.log(arr);
console.log(a1);
console.log(a2);
console.log(a3);
