// let arr=[10,20,30,40,50]
// console.log(arr[2])
// console.log(arr[4])

// let arr1=["Harsha",21,undefined,null,Boolean]
// console.log(arr1[0])
// console.log(arr1[2])
// console.log(arr1[3])
// console.log(arr1[4])

// let arr2=[['Harsha',21],['Harika',23],['Guna',27]]
// console.log(arr2[0])
// console.log(arr2[0][0])
// console.log(arr2[2][0])


// //methods in javaScript
// let arr3=["apple","banana"]
// console.log(arr3)
// console.log(arr3.length)
// arr3.push("kiwi")
// console.log(arr3)
// console.log(arr3.slice(0,2))
// arr3.splice(1,0,'Dragon')
// console.log(arr3)


// let num=[10,20,30,40,50,60,70,80,20,45,67]
// num.push(90)
// console.log(`push:  ${num}`)
// num.pop()
// console.log(`pop:  ${num}`)
// num.unshift(5)
// console.log(`unshift:  ${num}`)
// num.shift()
// console.log(`shift:  ${num}`)

// console.log(`indexof:  ${num.indexOf(60)}`)
// console.log(`includes:  ${num.includes(60)}`)
// console.log(`at:  ${num.at(-1)}`)
// console.log(`lastIndexof: ${num.lastIndexOf(20)}`)


// //sort ,forEach,filter,map,reduce,find
let arr4=[10,60,40,50,30,20,70]

//1.sort: sorting a values in ascending order or descending order
arr4.sort((a,b)=>a-b)
console.log(arr4)

arr4.sort((a,b)=>b-a)
console.log(arr4)

// //forEach
// forEach() is an array method used to execute 
// a function once for every element in an array.
arr4.forEach((values,idx)=>{
    console.log(`index is ${idx} and element is ${values}`)
})

let users=[
    {
        name: "Harsha", age: 23, city: "Bangalore"
    },
    {
        name: "Ravi", age: 24, city: "Hyderabad"
    },
    {
        name: "Kiran", age: 22, city: "Chennai"
    }
]

users.forEach((user)=>{
    console.log(user)
})
users.forEach((idx,user)=>{
    console.log(`index is ${idx} and name is ${user.name} age is ${user.age} his living in ${user.city}`)
})
users.forEach((user, idx) => {
    console.log("Index:", idx);

    Object.keys(user).forEach((key) => {
        console.log(`${key} : ${user[key]}`);
    });
});

//filter
// filter() checks every element in an array and returns a new array 
// containing only the elements that satisfy the given condition.
let numb=[30,50,60,20,5,8,90,34]
let res=numb.filter((e)=>e >35)
console.log(res)

let obj=[
    {
        name: "Harsha", age: 23, city: "Bangalore"
    },
    {
        name: "Ravi", age: 26, city: "Hyderabad"
    },
    {
        name: "Kiran", age: 22, city: "Chennai"
    }
]
let result=obj.filter((e)=>e.age>=25)
console.log(result)

//find:searching is called
let numbers = [30, 50, 60, 20, 5, 8, 90, 34];
let result1 = numbers.find((e) => e > 35);
console.log(result1);

let number = [10, 20, 30, 40];

let result2 = number.map((num) => {
    return num * 2;
});

console.log(result2);

// map() is a JavaScript array method that executes a function 
// on every element and returns a new array containing the results.

let users1 = [
    { name: "Harsha", age: 23 },
    { name: "Ravi", age: 24 },
    { name: "Kiran", age: 22 }
];

let result3 = users1.map((user) => {
    return {
        username: user.name,
        userAge: user.age
    };
});

console.log(result3);

//reduce: combine array
let numbers2 = [10, 20, 30, 40];

let result4 = numbers2.reduce((acc, current) => {
    return acc + current;
}, 0);//intially add to the result4 like iget 100 here we give 10 in 0 we get 110

console.log(result4);

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];

let total = products.reduce((acc, product) => {
    return acc + product.price;
}, 0);

console.log(total);