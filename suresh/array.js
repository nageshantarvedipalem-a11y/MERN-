// array datatypes

// let datatype = ["Javascript",28,true,undefined,null]

// document.write(datatype[0],"<br>")
// document.write(datatype[1],"<br>")
// document.write(datatype[2],"<br>")
// document.write(datatype[3],"<br>")
// document.write(datatype[4],"<br>")

// let object = [{"rajesh":45,"ramesh":31,"karthik":28,"venkat":51}];

// document.write(object[0].rajesh,"<br>")
// document.write(object[0].ramesh,"<br>")
// document.write(object[0].karthik,"<br>")
// document.write(object[0].venkat,"<br>")

//

// let products = [["mabile",15000,"IQOO"],["laptop",50000,"HP"],["speakers",5000,"Boat"],["tabs",6000]]

// document.write(products[0][2],"<br>")
// document.write(products[1][0],"<br>")
// document.write(products[2][1],"<br>")
// document.write(products[3][1],"<br>")

// let appliances = ["samrt tv","projecters","microwaves","fridges"];

// // length
// document.write(appliances.length,"<br>");

// // slice

// let result = appliances.slice(0,2);
// document.write(result,"<br>");

// // splice

// appliances.splice(1,0,"inverter");
// document.write(appliances,"<br>");

// // push

// appliances.push("Ac");
// document.write(appliances,"<br>");

// // pop

// appliances.pop();
// document.write(appliances,"<br>");

// // shift

// appliances.shift();
// document.write(appliances,"<br>");

// // unshift

// appliances.unshift("Ac");
// document.write(appliances,"<br>");

// // IndexOf

// let ina = appliances.indexOf("inverter");
// document.write(ina,"<br>");

// // includes

// document.write(appliances.includes("projecters"),"<br>");

// for each

let fruits = ["mango","apple","banana","orange"];

fruits.forEach(function(fruit){
    document.write(fruit+"<br>");
});

// using object 

let students = [
    {rahul:24},
    {ravi:35},
    {ganesh:42},
];
students.forEach((student) => {
    for (let key in student){
        document.write("key: "+key+"<br>");
        document.write("value: "+student[key]+"<br><br>")
    }
});

// map

let amount = [500,1000,1500,2000];

let updateAmount = amount.map(function(amt){
    return amt+500;
});

document.write(updateAmount,"<br>");

// filter

let marks = [25,36,84,57];

let updateMarks = marks.filter(function(mark){
    return mark >= 35;
});

document.write(updateMarks,"<br>");

// find

let scores = [130,250,600,500,460];

let updateScore = scores.find(function(score){
    return score <= 250;
});

document.write(updateScore,"<br><br>");

// reduce

let total = scores.reduce(function(sum,score){
    return sum + score;
},0);

document.write(total,"<br><br>");

// sort

let sports = ["cricket","football","basketball","kabaddi"];

sports.sort();

document.write(sports,"<br><br>");

let num = [1,2,3,4,5];

num.sort(function(a,b){
    return b-a;
});

document.write(num,"<br><br>");

// filter

let numbers = [1,2,3,4,5];

let result = numbers.filter(function(num){
    return num >= 3;
});

document.write(result,"<br>")

// find

let result1 = numbers.find(function(numb){
    return numb <= 3;
});

document.write(result1,"<br>");