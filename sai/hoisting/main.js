// a varibale declared with var is hoisted to the top of its scope and initialized with undefined
console.log(a);
var a = 10; // output: undefined
console.log(a); // output: 10

// let and const are hoisted to the top of their scope but are not initialized
console.log(b);
let b = 20; // output: ReferenceError: Cannot access 'b' before initialization
console.log(b);

console.log(add());
var add = function () {
  console.log("add function called");
};
console.log(add());

//usually function declarations are hoisted to the top of their scope and can be called before they are defined
//but function expressions are not hoisted and cannot be called before they are defined
// function declaration are added to the window object and can be called from anywhere in the code
console.log(this);
console.log(window);
console.log(this === window); // true
// window always refers to the global object in the browser and this refers to the current execution context
// this depends on how the function is called and where it is called from
