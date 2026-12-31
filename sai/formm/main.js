"use strict";
let name = document.getElementById("name");
let email = document.getElementById("email");
let num = document.getElementById("num");
let section = document.getElementById("section");
let message = document.getElementById("message");
let form = document.getElementById("form");
let nameresult = document.getElementById("nameresult");
let result = document.getElementById("result");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  let gender = document.querySelector('input[name="gender"]:checked');
  if (name.value.trim() === "") {
    message.textContent = "enter name";
  } else if (!/^[0-9]{10}$/.test(num.value)) {
    message.textContent = "entered number is invalid check once";
  } else if (!email.checkValidity()) {
    message.textContent = "email is invalid";
  } else if (!gender) {
    message.textContent = "select gender";
  } else {
    message.textContent = "registration successful";
    result.textContent = `Name: ${name.value}
     Email: ${email.value}
     Phone: ${num.value}
     Gender: ${gender.value}
     Section: ${section.value}`;
  }
});
