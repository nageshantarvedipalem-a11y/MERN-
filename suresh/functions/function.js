// without return keyword

// function add(a,b){
//     let result = a+b;
//     document.write(result,"<br>")
// }

// add(25,64);

// function sub(a,b){
//     let result1 = a-b;
//     document.write(result1,"<br>");
// }

// sub(84,54);

// function mul(a,b){
//     let result2 = a * b;
//     document.write(result2,"<br>");
// }

// mul(25,31);

// function div(a,b){
//     let result3 = a / b;
//     document.write(result3,"<br>");
// }

// div(80,14)

// using return keyword

// function add(a,b){
//     return a+b;
// }

// let answer = add(25,64);
// document.write(answer,"<br>");

// function sub(a,b){
//     return a - b;
// }

// let answer1 = sub(95,67);
// document.write(answer1,"<br>");

// function mul(a,b){
//     return a * b;
// }

// let answer2 = mul(61,21);
// document.write(answer2,"<br>");

// function div(a,b){
//     return a / b;
// }

// let answer3 = div(58,24);
// document.write(answer3,"<br>");

// types of functions

// named function

// function greet(){
//     document.write("Javascript <br>");
// }
// greet();

// anonymous function

// let greet = function(){
//     document.write("MERN stack <br>");
// }
// greet();

// function expression

// let addition = function(a,b){
//     return a+b;
// };

// let result = addition(35,61);
// document.write(result,"<br>");

// let sub = function(a,b){
//     return a-b;
// };

// let result1 = sub(87,48);
// document.write(result1,"<br>");

// let mul = function(a,b){
//     return a*b;
// };

// let result2 = mul(54,34);
// document.write(result2,"<br>");

// let div = function(a,b){
//     return a/b;
// };

// let result3 = div(51,22);
// document.write(result3,"<br>");

// arrow function

// let add = (a,b) => {
//     return a+b;
// };
// document.write(add(61,78),"<br>");

// let sub = (a,b) => {
//     return a-b;
// };
// document.write(sub(51,24),"<br>");

// let mul = (a,b) => {
//     return a*b;
// };
// document.write(mul(38,46),"<br>");

// callback function

// function display(name){
//     document.write("Hello " + name +" your order is placed");
// }
// function greet(callback){
//     callback("Ravi");
// }

// greet(display);

// arrow function using map

// let score = [25,94,65,75];

// score.map((score)=>{
//     document.write(score + 50,"<br>");
// });

// arrow function using for each

// let fruits = ["mango","apple","banana","orange"];

// fruits.forEach((fruits)=>{
//     document.write(fruits,"<br>");
// });

// arrow function using filter

// let marks = [55,84,65,34,87];

// let mark = marks.filter(marks => marks <= 40);

// document.write(mark,"<br>");

// arrow function using find

// let result = [58,45,25,84,65];

// let res = result.find((result) => result < 30);

// document.write(res,"<br>");

// arrow function using reduce

// let prices = [100, 200, 300, 400];

// let total = prices.reduce((sum, price) => sum + price, 0);

// document.write("Total Price: " + total,"<br>");

// arrow function using sort

// let numbers = [50, 10, 40, 20, 30];

// let res1 = numbers.sort((a, b) => a - b);

// document.write("Sorted Numbers: " + res1);

// types of scopes

// 1. global scope

let product = "laptop";

function displayProduct(){
    document.write(product,"<br>");
}
displayProduct();

var product1 = "laptop";

function displayProduct1(){
    document.write(product1,"<br>");
}
displayProduct1();

const product2 = "laptop";

function displayProduct2(){
    document.write(product2,"<br>");
}
displayProduct2();

// function scope

function displayState(){
    let state = "Andhra Pradesh";
    document.write(state,"<br>");
}
displayState();

function displayState(){
    var state = "Telangana";
    document.write(state,"<br>");
}
displayState();

function displayState(){
    const state = "Tamilnadu";
    document.write(state,"<br>");
}
displayState();

// block scope

if(true){
    let age = 20;
}
document.write(age,"<br>");

if(true){
    var age = 20;
}
document.write(age,"<br>");

if(true){
    const age = 20;
}
document.write(age,"<br>");