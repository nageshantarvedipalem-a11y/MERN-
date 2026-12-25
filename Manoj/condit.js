// Conditionals
// if Condition
let number = 24;
if (number < 100) {
  console.log("the number is less than 100");
}

// if else condition
let age = 23;
if (age > 18) {
  document.write("you are eligible to vote<br><br>");
} else {
  document.write("you are not eligible to vote<br><br>");
}

// elif conditions

let score = prompt("Enter Your Score: ");
if (score >= 90 && score <= 100) {
  document.write("your grade is A+<br><br>");
} else if (score >= 80 && score <= 89) {
  document.write("your grade is A<br><br>");
} else if (score >= 70 && score <= 79) {
  document.write("your grade is B<br><br>");
} else if (score >= 60 && score <= 69) {
  document.write("your grade is C<br><br>");
} else if (score >= 50 && score <= 59) {
  document.write("your grade is D<br><br>");
} else if (score >= 40 && score <= 49) {
  document.write("your grade is E<br><br>");
} else if (score < 40) {
  document.write("You are Fail ! Try again<br><br>");
} else {
  document.write("enter valid score");
}

// Switch Statement
day = Number(prompt("enter any number b/w (1-7): "));
switch (day) {
  case 1:
    document.write(" Your selected day is Monday<br><br>");
    break;
  case 2:
    document.write(" Your selected day is Tuesday<br><br>");
    break;
  case 3:
    document.write(" Your selected day is Wednesday<br><br>");
    break;
  case 4:
    document.write(" Your selected day is Thursday<br><br>");
    break;
  case 5:
    document.write(" Your selected day is Friday<br><br>");
    break;
  case 6:
    document.write(" Your selected day is Saturday<br><br>");
    break;
  case 7:
    document.write(" Your selected day is Sunday<br><br>");
    break;
  default:
    document.write(" Your selected day is invalid choose 1-7<br><br>");
}

// Nested Statement of Login Credentials
username = prompt("Enter ur username:");
password = prompt("enter ur password:");
if (username === "Manoj") {

  if ((password === "Manoj@483")) {
    document.write("Your Credentials Matched Login Successful!");
  } else {
    document.write("Your Password is wrong");
  }
}

else{
    document.write("Your Username is wrong")
  }

