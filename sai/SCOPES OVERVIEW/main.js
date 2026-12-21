let x = 10; //global scope
{
  let y = 20; //block scope
  console.log(x + y);
}
console.log(x + y); // ReferenceError: y is not defined
