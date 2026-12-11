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

let appliances = ["samrt tv","projecters","microwaves","fridges"];

// length
document.write(appliances.length,"<br>");

// slice

let result = appliances.slice(0,2);
document.write(result,"<br>");

// splice

appliances.splice(1,0,"inverter");
document.write(appliances,"<br>");

// push

appliances.push("Ac");
document.write(appliances,"<br>");

// pop

appliances.pop();
document.write(appliances,"<br>");

// shift

appliances.shift();
document.write(appliances,"<br>");

// unshift

appliances.unshift("Ac");
document.write(appliances,"<br>");

// IndexOf

let ina = appliances.indexOf("inverter");
document.write(ina,"<br>");

// includes

document.write(appliances.includes("projecters"),"<br>");