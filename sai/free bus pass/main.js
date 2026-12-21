let seat = prompt("is seat avaliable");
let age = Number(prompt("enter your age"));
let aadhar = prompt("is aadhar avaliable");

if (seat === "yes" && age >= 50) {
  if (aadhar == "yes") {
    alert("come inside");
  } else {
    alert("bring your aadhar");
  }
} else {
  alert("wait for other bus or pay money");
}
