// Arrays and Objects in JS
document.write("<h3>Arrays in js </h3>");
const a = [23, 45, 6, 78, 94];
document.write(a);
document.write("<br>");

const b = [23, 56, 7, 8, 95, 78];
document.write(b[0] + 2);
document.write("<br>");

document.write(b[2])
document.write("<br>");

document.write(b[2]*23)

document.write(b*2)
document.write("<br>");

document.write(b[2]+2)
document.write("<br>");
document.write(b+2)
document.write("<br>");

// array methods
// Push
const ba=[20,56,78,99]
ba.push(4)
document.write(ba)
document.write("<br>");

// pop
const bm=["ram","wilson","samson","ravi"]
bm.pop()
document.write(bm)
document.write("<br>");

// unshift
const bms=["ram","wilson","samson","ravi"]
bms.unshift("steve")
document.write(bms)
document.write("<br>");

// Shift
const cm=["ram","wilson","samson","ravi","ramesh"]
cm.shift()
document.write(cm)
document.write("<br>");
//Splice

const am=[23,56,44,78,9,21,3]
am.splice(3)
document.write(am)
document.write("<br>");

const fm=["ram" ,"krishna","siva","lakshman","murthy","ravi"]
fm.splice(3,2,"ganesh")
document.write(fm)
document.write("<br>");

const fms=["ram" ,"krishna","siva","lakshman","murthy","ravi"]
fms.splice(3,2,"ganesh","arjun")
document.write(fms)
document.write("<br>");


const fmss=["ram" ,"krishna","siva","lakshman","murthy","ravi"]
fmss.splice(3,0,"ganesh","arjun")
document.write(fmss)
document.write("<br>");
// Slice
const ar=[2,3,5,67,89,45,76]
document.write(ar.slice(2))
document.write("<br>");
document.write(ar.slice(2,5))
document.write("<br>")
document.write(ar.slice(-2))
document.write("<br>")

const arm=[2,3,5,67,89,45,76]
let bs=arm.slice(2,5)
document.write(bs)
document.write("<br>")


// Includes
const t="Java Script is Web Development"
let r=t.includes("web")
document.write(r)
document.write("<br>")

const te="Java Script is Web Development"
let re=t.includes(" ")
document.write(re)
document.write("<br>")

const tes="Java Script is Web Development"
let res=t.includes(" Web")
document.write(res)
document.write("<br>")

// Sort
const s=["ram" ,"krishna","siva","lakshman","murthy","ravi"]
let rs=s.sort()
document.write(rs)
document.write("<br>")
// Sort for numbers
const ary=[123,45,678,34,2122,111,9]
ary.sort()
document.write(ary)
document.write("<br>")

const arry=[123,45,678,34,2122,111,9]
arry.sort(function(a,b){
    return a-b
})
document.write(arry)
document.write("<br>")

// Arrow function
const arrm=[123,45,678,34,2122,111,9]
arrm.sort((fir,sec)=> sec-fir
)
document.write(arrm)
document.write("<br>")