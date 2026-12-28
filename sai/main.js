/* // const java = Number(prompt("Enter marks obtained in Java"));
// const python = Number(prompt("Enter marks obtained in Python"));
// const dbms = Number(prompt("Enter marks obtained in DBMS"));
// const html = Number(prompt("Enter marks obtained in HTML"));

// const sum = java + python + dbms + html;

// if (java > 100 || python > 100 || dbms > 100 || html > 100 ||
//     java < 0 || python < 0 || dbms < 0 || html < 0) {
//     alert("Enter marks in the limit of 0-100 only");
// }
// else if (java < 35 || python < 35 || dbms < 35 || html < 35) {
//     alert("You are failed in a subject");
// }
// else {
//     if (sum >= 350 && sum <= 400) {
//         alert("Grade A");
//     }
//     else if (sum >= 300 && sum < 350) {
//         alert("Grade B");
//     }
//     else if (sum >= 250 && sum < 300) {
//         alert("Grade C");
//     }
//     else if (sum >= 200 && sum < 250) {
//         alert("Grade D");
//     }
//     else {
//         alert("Qualified");
//     }
// }

// let finger=true;
// const pass=Number("0719");
// let password=Number(prompt("enter password"))
// if(finger){
//     console.log("finger print matched");
// }
// else{
//     if(pass===password){
//         console.log("password matched");
//     }
//     else{
//         console.log("password not matched");
//     }
// }

let option=Number(prompt("Enter option"));
switch(option){
    case 1:
        alert("MSD");
        break;
} */

/*class create chesi and oka constructor create chesi ah constructor ki object create chesam*/

/* class book{
    static author="sai" // it is static variable can't be changed it can be accessed by class name . variable
    constructor(name,price,publishedyear,author){
        this.name=name;
        this.price=price; // instance variable
        this.publishedyear=publishedyear;
        this.author=author;
    }

    //instance block
    updateprice(newprice){
        this.price=newprice;
    }

    //static block
    static getbookname(){
        return name;
    }

}
let python=new book("python series",199,2006,"sai");
console.log(python) 

here a static block or static variable can be accessed by class name.block name or variable name
*/

function greet() {
  var x = 10;
  console.log(x);
}

greet();
//console.log(x);

{
  let x = 10;
  const y = 20;
  console.log(`x: ${x}, y: ${y}`);
}
//console.log(`x: ${x}, y: ${y}`); // ReferenceError: x is not defined

function outer() {
  let x = 10;
  console.log(`outer x: ${x}`);
  function inner() {
    console.log(`inner x: ${x}`);
  }
  inner();
}
outer();
