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

function display(name){
    document.write("Hello " + name +" your order is placed");
}
function greet(callback){
    callback("Ravi");
}

greet(display);