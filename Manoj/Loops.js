// Loops in JS
// While Loop
let num = 1;
while (num < 6) {
  document.write(`The number is : ${num}<br><br>`);
  num += 1;
}

document.write("<hr>");

// we need to use break to exit the loop
var nums = 1;
while (nums < 6) {
  document.write(`The number is : ${nums}<br><br>`);
  break;
}
document.write("<hr>");

// Pattern Printing using while loop

// let pat=1
// while(pat<6){
//     if(pat===2){
//         console.log("**  *   *  **")
//     }
//     else if(pat===3){
//         console.log("*      *     *")

//     }
//     else{
//         console.log("*           *")
//     }
//     pat=pat+1
// }

let n = Number(prompt("Enter any Number for multiplication : "));
i = 1;
while (i < 11) {
  document.write(
    `The multiplication of number is ${n} X ${i} = ${n * i} <br><br>`,
  );
  i = i + 1;
}
document.write("<hr>");

// do while

let a = Number(prompt("Enter any Number : "));
i = 1;
do {
  document.write(`printing numbers 1 to given range :${i}<br><br>`);
  i++;
} while (a > i);
document.write("<hr>");

let b = 9;
i = 1;
do {
  document.write(`printing numbers 1 to given range :${i}<br><br>`);
  i++;
} while (b > i);
document.write("<hr>");

// do while with false condition executes one time
let c = 7;
i = 1;
do {
  document.write(`printing numbers 1 to given range :${i}<br><br>`);
  i++;
} while (c < i);
document.write("<hr>");

// for loop
// Printing Required no of times
let text = "Java Script";
for (i = 0; i < 10; i++) {
  document.write(`printing ${i} time of ${text}<br><br>`);
}
document.write("<hr>");
// Another example
let t = "MERN";
for (i = 0; i < 5; i++) {
  document.write(`printing ${i} time of ${text}<br><br>`);
}
document.write("<hr>");

// Nested Loops
// for loop
var s = Number(prompt("Enter a value for table : "));
var st = Number(prompt("Enter a value for step : "));
for (i = 0; i < s; i++) {
  for (j = 0; j < st; j++) {
    document.write(`${i} X ${j} = ${i * j}<br><br>`);
  }
}

// Real world case of loops
let prod = ["hoodie", "sweatshirt", "sweater"];
let size = ["S", "M", "L", "XL"];
for (i = 0; i < 3; i++) {
  document.write(`Product:${prod[i]}<br><br>`);
  for (j = 0; j < 4; j++) {
    document.write(`Size:${size[j]}<br><br>`);
  }
}
