// let a = parseInt(prompt("Enter a value: "));
// let b = parseInt(prompt("Enter b value: "));
// let operator = prompt("Enter operator(+,-,/,*): ");

// switch (operator) {
//     case "+":
//         console.log(a + b);
//         break;

//     case "-":
//         console.log(a - b);
//         break;

//     case "*":
//         console.log(a * b);
//         break;

//     case "/":
//         console.log(a / b);
//         break;

//     default:
//         console.log("Invalid Operator");
// }




var Telugu = parseInt(prompt("Enter Telugu marks: "));
var English = parseInt(prompt("Enter English marks: "));
var Hindi = parseInt(prompt("Enter Hindi marks: "));
var Maths = parseInt(prompt("Enter Maths marks: "));
var Physics = parseInt(prompt("Enter Physics marks: "));
var Science = parseInt(prompt("Enter Science marks: "));

var Total = Telugu + English + Hindi + Maths + Physics + Science;

var Average = Total / 6;

document.write(`Total Marks: ${Total}<br>`);
document.write(`Average: ${Average}<br>`);

switch (true) {
    case (Average >= 90 && Average <= 100):
        document.write(`Congratulations! You Got A Grade. Your Average is ${Average} and Marks are ${Total}`);
        break;

    case (Average >= 75 && Average < 90):
        document.write(`Congratulations! You Got B Grade. Your Average is ${Average} and Marks are ${Total}`);
        break;

    case (Average >= 60 && Average < 75):
        document.write(`Congratulations! You Got C Grade. Your Average is ${Average} and Marks are ${Total}`);
        break;

    case (Average >= 35 && Average < 60):
        document.write(`You Got D Grade. Your Average is ${Average} and Marks are ${Total}`);
        break;

    default:
        document.write(`Sorry! You Failed. Your Average is ${Average} and Marks are ${Total}`);
}
