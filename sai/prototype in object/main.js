/*"use strict";
//prototype tells us about the parent object of the current object
const animal = {
  eats: true,
  walks: function () {
    console.log("animal walks");
  },
};

const dog = {
  barks: true,
  //prototype: animal, //we can also use Object.create(animal) to create a new object with animal as its prototype\
  // __proto : animal,
};
console.log(dog);

Object.setPrototypeOf(dog, animal); //we can also use Object.setPrototypeOf(dog, animal) to set the prototype of dog to animal
console.log(dog);
console.log(dog.eats); //true
console.log(dog.walks()); //animal walks

// here "Object.setPrototypeOf(dog, animal)" is used to set the prototype of dog to animal. This means that dog will inherit properties and methods from animal. Therefore, when we access dog.eats, it returns true because eats is a property of animal. Similarly, when we call dog.walks(), it executes the walks method from animal and logs "animal walks" to the console.
//but if we directly add a propety:animal to dog object then it will not be inherited by dog object. For example, if we add a property eats to dog object like this: dog.eats = false; then dog.eats will return false and not true. This is because the eats property of dog object is now shadowing the eats property of animal object.

Object.getPrototypeOf(dog);
console.log(Object.getPrototypeOf(dog));

const animals = Object.create(animal);
console.log(animals);
 */

//prototype inheritance
const grandparent = {
  name: "varahal rao",
  surname: "Attili",
};
console.log(grandparent);
const parent = Object.create(grandparent);
parent.name = "Durga Prasad";

console.log(parent);

const child = {
  name: "sai",
};
Object.setPrototypeOf(child, parent);
console.log(child);

console.log(child.surname.toUpperCase());
