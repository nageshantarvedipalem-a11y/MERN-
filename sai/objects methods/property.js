/* /* //getOwnPropertyDescriptor()
//it takes two parameter object and property name
"use strict";
let user = {
  name: "John",
  surname: "Smith",
};
console.log(Object.getOwnPropertyDescriptor(user, "name"));

//getOwnPropertyDescriptors()
//it takes one parameter object and returns all the properties of the object
console.log(Object.getOwnPropertyDescriptors(user));

//object.keys()
//it takes one parameter object and returns all the keys of the object
console.log(Object.keys(user));

//object.values()
//it takes one parameter object and returns all the values of the object
console.log(Object.values(user));

//  defineProperty()
//it takes three parameters: object, property name, and property descriptor
//allows you to define a new property on an object or modify an existing property
Object.defineProperty(user, "age", {
  value: 30,
  writable: true,
  enumerable: false,
  configurable: true,
});
console.log(user.age);
console.log(Object.keys(user)); //age is not enumerable so it will not be shown in the keys

// freeze() seal() preventExtension()

//freeze() method freezes an object. A frozen object can no longer be changed; freezing an object prevents new properties from being added to it, existing properties from being removed, prevents changing the enumerability, configurability, or writability of existing properties, and prevents the values of existing properties from being changed. In essence the object is made effectively immutable. The freeze() method returns the same object that was passed in.
//it makes writable and configurable false and also makes enumerable false
Object.freeze(user);
user.name = "Doe";
console.log(user.name); //John
 

//Object.seal()
//prevents new properties from being added or existing properties from being removed. Values of present properties can still be changed as long as they are writable. The seal() method returns the same object that was passed in.
let user = {
  name: "sai",
  age: 20,
};
Object.seal(user);
user.name = "kumar";
console.log(user.name);
delete user.name; // seal method allows you to update but didn't allow you to delete the property
console.log(user);

//Object.preventExtensions()
//prevents new properties from being added to an object. The preventExtensions() method returns the same object that was passed in.
let user1 = {
  name: "sai",
  age: 20,
};
Object.preventExtensions(user1);
user1.email = "sai@example.com"; // this will not be added because the object is not extensible
console.log(user1);

for(let x in user1){
  console.log(x)
}; */

let obj = {
  name: "sai",
  age: 20,
};
let obj1 = Object.create(obj);

let obj2 = Object.assign({}, obj1, obj);

console.log(obj2);
