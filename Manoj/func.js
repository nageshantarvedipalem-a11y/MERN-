//functions in Js
// Named Function
function name() {
  document.write("this is my first function");
}
name();
document.write("<br>");

// function with parameter
function greet(name) {
  document.write("Warm Welcome and Greetings to " + name);
}
greet("ravi");
document.write("<br>");

// Multiple Arguments
function great(name, course) {
  document.write(`hi this is ${name} and i am learning ${course}`);
}
great("Ram", "MERN stack");
document.write("<br>");

// Named Function
const named = function (name, age) {
  document.write(`this is ${name} with ${age} years of age`);
};
named("ramu", 12);
document.write("<br>");

// arrow function
const ar = () => {
  document.write("this is arrow function without any parameters");
};
ar();
document.write("<br>");

// arrow function with parameters
const b = (product, company) => {
  document.write(`${product} is manufactured by ${company}`);
};
b("laptop", "HP");
document.write("<br>");

// without return
function addit(a, b) {
  document.write(a + b);
}
addit(10, 20);
document.write("<br>");

function addd(a, b) {
  document.write(a + b);
}
addd(40, 120);
document.write("<br>");

// Basic Example with return
function sub() {
  return 10 + 20;
}
document.write(sub());
document.write("<br>");

// mul
function mul() {
  return 26 * 57457;
}
res = mul();
document.write(res);
document.write("<br>");

// Parameters
function addi(a, b) {
  return a + b;
}
document.write(addi(10, 45));
document.write(addi(1436, 45));
document.write("<br>");

// Return vs console.log
// using return
function greeting() {
  return "Hello";
}
document.write(greeting());

// using console.log

function greeti() {
  console.log("hello");
}
let message = greeti();
console.log(message);

document.write("<br>");

// Return Stops Function Execution

function test() {
  document.write("First<br>");
  document.write("Third<br>");

  return 100;
  document.write("second");
}

document.write(test());
document.write("<br>");

function greeti() {
  console.log("hello");
}
// let messaged=greeti()
console.log(greeti());
document.write(greeti());
document.write("<br>");

// callback Function

function one(color) {
  color();
}
function two() {
  document.write("this is call back function");
}
one(two);
document.write("<br>");

// Another example for Call back function
function A(callback) {
  callback();
  document.write("first function<br>");
}
function B(callback) {
  callback();
  document.write("Second function<br>");
}
function C(callback) {
  callback();
  document.write("third function<br>");
}
function D(callback) {
  callback();
  document.write("Fourth function<br>");
}
A(function () {
  B(function () {
    C(function () {
      D(function () {});
    });
  });
});

function greet() {
  document.write("Hello");
}
function welcome(callback) {
  callback();
}
welcome(greet);
document.write("<br>");

// Callback with Parameters
function add(a, b) {
  document.write(a + b);
}
function caluclate(callback) {
  callback(10, 20);
}
caluclate(add);
document.write("<br>");

// Arrow callback function
function display(callback) {
  callback();
}
display(() => {
  document.write("Hello Java script Learner");
});
document.write("<br>");

// Callback with return value
function add(a, b) {
  return a + b;
}
function caluclate(callback) {
  let resu = callback(10, 45);
  document.write(resu);
}
caluclate(add);

// Asynchronous Callback Using Set time out
document.write('<hr>')
document.write('first<br>')
setTimeout(function(){
    document.write("second<br>")
},3000)
document.write("third <br>")
// Asynchronous Callback Using Set time out with arrow function
document.write('<hr>')
document.write('first execute<br>')
setTimeout(() => {
    document.write("second executed<br>")
}, 2000);
document.write("third executed <br>")
