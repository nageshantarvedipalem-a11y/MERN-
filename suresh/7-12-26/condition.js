// for loop

// let employees = [
//     {
//         Name : "Ravi",
//         Salary : 25000
//     },
//     {
//         Name : "Rajesh",
//         Salary : 20000
//     },
//     {
//         Name : "Kiran",
//         Salary : 30000
//     }
// ];
// let totalSalary = 0;

// for(let i = 0; i < employees.length; i++){
//     totalSalary += employees[i].Salary;
    
// }
// console.log("Total Salary: ",totalSalary);


// while loop

// let total = 0;
// let choice = "yes";

// while (choice === "yes") {
//     let price = Number(prompt("Enter product price"));

//     total = total + price;

//     choice = prompt("Add another product? yes/no");
// }

// console.log("Total amount:", total);

// Do while

let choice;

do {
    choice = Number(prompt(
        "1. Check Balance\n" +
        "2. Deposit\n" +
        "3. Withdraw\n" +
        "4. Exit\n" +
        "Enter your choice:"
    ));

    if (choice === 1) {
        alert("Your balance is ₹5000");
    }
    else if (choice === 2) {
        alert("Deposit selected");
    }
    else if (choice === 3) {
        alert("Withdraw selected");
    }
    else if (choice === 4) {
        alert("Thank you!");
    }
    else {
        alert("Invalid choice");
    }

} while (choice !== 4);