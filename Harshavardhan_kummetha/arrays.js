let arr=[10,20,30,40,50]
console.log(arr[2])
console.log(arr[4])

let arr1=["Harsha",21,undefined,null,Boolean]
console.log(arr1[0])
console.log(arr1[2])
console.log(arr1[3])
console.log(arr1[4])

let arr2=[['Harsha',21],['Harika',23],['Guna',27]]
console.log(arr2[0])
console.log(arr2[0][0])
console.log(arr2[2][0])


//methods in javaScript
let arr3=["apple","banana"]
console.log(arr3)
console.log(arr3.length)
arr3.push("kiwi")
console.log(arr3)
console.log(arr3.slice(0,2))
arr3.splice(1,0,'Dragon')
console.log(arr3)


let num=[10,20,30,40,50,60,70,80,20,45,67]
num.push(90)
console.log(`push:  ${num}`)
num.pop()
console.log(`pop:  ${num}`)
num.unshift(5)
console.log(`unshift:  ${num}`)
num.shift()
console.log(`shift:  ${num}`)

console.log(`indexof:  ${num.indexOf(60)}`)
console.log(`includes:  ${num.includes(60)}`)
console.log(`at:  ${num.at(-1)}`)
console.log(`lastIndexof: ${num.lastIndexOf(20)}`)


