"use strict";
let details = {
  name: "john doe",
  age: 20,
  height: 100,
};
details.licence = true;
console.log(Object.keys(details)); //
console.log(Object.values(details));
console.log(Object.entries(details));

//for in loop
for (let keys in details) {
  console.log(keys + " " + details[keys]);
}
