let name = "suresh";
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
