//find positive numbers

let a = -20;

if (0 <= a) {
  console.log("given number positive number");
} else {
  console.log("negative number");
}

//caluculator using if else if conditon

let num1 = 20;
let num2 = 30;
let operator = "*";

if (operator === "+") {
  console.log("addition is", num1 + num2);
} else if (operator === "-") {
  console.log("addition is", num1 + num2);
} else if (operator === "-") {
  console.log("addition is", num1 - num2);
} else if (operator === "*") {
  console.log("addition is", num1 * num2);
} else if (operator === "/") {
  console.log("addition is", num1 / num2);
} else if (operator === "%") {
  console.log("addition is", num1num2);
} else {
  console.log("not valid operator");
}

//calculator using switch case

switch (true) {
  case "+":
    console.log(num1 + num2);
    break;
  case "-":
    console.log(num1 - num2);
    break;
  case "*":
    console.log(num1 * num2);
    break;
  case "/":
    console.log(num1 / num2);
    break;
  case "%":
    console.log(num1 % num2);
    break;
    default:
        console.log("enter wrong details");
}

// day ni check cheyadam
 let day =4
 switch(day){
    case 1:console.log("sunday");break;
    case 2:console.log("monday");break
    case 3:console.log("tuesday");break
    case 4:console.log("wednsday");break
    case 5:console.log("thursaday");break
    default:console.log("no value")
 }

 let grade = 89;
  switch(true){
case (grade<=100):console.log("grade a");break;
case (grade<=85):console.log("grade a");break;
case (grade<=55):console.log("grade a");break;
case (grade<=35):console.log("grade a");break;
default:console.log("fail")
  }
