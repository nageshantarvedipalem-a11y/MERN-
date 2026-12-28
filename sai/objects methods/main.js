/* /*let name = "suresh";
let address = "palasa,srikakulam";

console.log(`name is ${name} and address is ${address}`);

//creating an object using a class
class Person {
  constructor(name, age, address) {
    this.name = name;
    this.age = age;
    this.address = address;
  }
}
let person1 = new Person("suresh", 25, "palasa,srikakulam");
console.log(person1);

let person2 = new Person("ramesh", 30, "vizag");
console.log(person2);

// to check the type of person1 and person2
console.log(typeof person1); // object
console.log(typeof person2); // object

// to check if person1 and person2 are instances of Person class
console.log(person1 instanceof Person); // true
//instanceof operator checks if an object is an instance of a specific class or constructor function

// to check if person1 and person2 are instances of Object class
console.log(person1 instanceof Object);

// we cane also create a object using object class
let person3 = new Object("sai", 12, "vizag");
console.log(person3); // {}
*/
/*
let student = {
  name: "SAI",
  "age OF YOU": 20,
};
console.log(student);


//assign()
//it takes two parameter source and target

//ways to copy one object into another
// case 1
let student = {
  name: "SAI",
  "age OF YOU": 20,
};
console.log(student);

let student1 = student;
console.log(student1);
console.log(student.name);
student1.name = "teja";
console.log(student1.name);

let student2 = Object.assign({}, student);
console.log(student2);

let a = { name: "sai", age: 20 };
let b = { gender: "male", address: "vizag" };
let c = { voterid: "123456", passport: "A123456" };
Object.assign(a, b, c); //assigning multiple objects into a single object
console.log(a);

// case 2
//spread operator

//copying of object using spread operator
let x = { name: "sai", age: 20 };
let y = { ...x };
console.log(y);

//merging of objects using spread operator
let p = { name: "sai", age: 20 };
let q = { gender: "male", address: "vizag" };
let r = { ...p, ...q };
console.log(r);

// structuredClone
let obj1 = { name: "sai", age: { age: 20 } };
let obj2 = structuredClone(obj1);
console.log(obj2);
obj2.age.age = 40;
console.log(obj1);
console.log(obj2);

let dhoni = {
  name: "Dhoni",
  age: 42,
  "is he captian cool?": true,
  "Teams he has played for": ["India", "CSK", "Ranchi"], //array inside object
  "is he retired?": true,
  "his wife": "sakshi",
  statistics: {
    //nested object
    "matches played": 350,
    "runs scored": 10000,
    "wickets taken": 500,
  },
  retired: function (name) {
    //method inside object or function inside object
    console.log(`${name} is retired`);
  },
};
console.log(dhoni);
console.log(dhoni.retired("mahi"));
console.log(dhoni.statistics["matches played"]);
console.log(dhoni["Teams he has played for"][1]);

//calculator object with methods
let calculator = {
  add: function (a, b) {
    console.log(`addition of ${a} and ${b} is ${a + b}`);
  },
  subtract: function (a, b) {
    console.log(`subtraction of ${a} and ${b} is ${a - b}`);
  },
  division: function (a, b) {
    if (b == 0) {
      console.log("can't divide by zero");
    } else {
      console.log(`division of ${a} and ${b} is ${a / b}`);
    }
  },
};

const first = Number(prompt("enter first number"));
const second = Number(prompt("enter second number"));
calculator.add(first, second);
calculator.subtract(first, second);
calculator.division(first, second);
 */
