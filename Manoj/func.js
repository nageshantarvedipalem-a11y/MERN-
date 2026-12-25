//functions in Js
// Named Function
function name(){
    document.write("this is my first function")
}
name()
document.write("<br>")

// function with parameter
function greet(name){
document.write("Warm Welcome and Greetings to "+name)
}
greet("ravi")
document.write("<br>")

// Multiple Arguments
function great(name,course){
    document.write(`hi this is ${name} and i am learning ${course}`)
}
great("Ram","MERN stack")
document.write("<br>")

// Named Function
const named=function(name,age){
    document.write(`this is ${name} with ${age} years of age`)
}
named('ramu',12)
document.write("<br>")

// arrow function
const ar=()=>{
    document.write("this is arrow function without any parameters")
}
ar()
document.write("<br>")

// arrow function with parameters
const b=(product,company)=>{
    document.write(`${product} is manufactured by ${company}`)

}
b("laptop","HP")
document.write("<br>")

// without return
function add(a,b){
document.write(a+b)

}
add(10,20)
document.write("<br>")


function addd(a,b){
document.write(a+b)

}
addd(40,120)
document.write("<br>")

// Basic Example with return
function sub(){
    return 10+20
}
document.write(sub())
document.write("<br>")

// mul
function mul(){
return 26*57457
}
res=mul()
document.write(res)
document.write("<br>")

// Parameters
function addi(a,b){
    return a+b
}
document.write(addi(10,45))
document.write(addi(1436,45))
document.write("<br>")

// Return vs console.log
// using return
function greeting(){
    return 'Hello'
}
document.write(greeting())

// using console.log

function greeti(){
    console.log("hello")
}
let message=greeti()
console.log(message)

document.write("<br>")

// Return Stops Function Execution

function test(){
    document.write("First<br>")
    document.write("Third<br>")

    return 100
    document.write("second")

}

document.write(test())
document.write("<br>")


function greeti(){
    console.log("hello")
}
// let messaged=greeti()
console.log(greeti())

document.write("<br>")