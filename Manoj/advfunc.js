// advanced functions
// Map Filter Reduce
// Map Function
document.write("<h3>Map Function</h3>");
const a = [10, 20, 40, 50, 24, 67];
let res = a.map((a) => {
  return a * 2;
});
document.write(res);
document.write("<br>");

const b = ["hulk", "thor", "doom", "spiderman"];
let resu = b.map((names) => {
  return names.toUpperCase();
});
document.write(resu);
document.write("<br>");

const d = [34, 78, 56, 985, 500];
let r = d.map((d) => {
  return d / 2;
});
document.write(r);
document.write("<br>");

const ar = [7, 4, 2, 4, 7, 7, 9];
let re = ar.map(function (mul) {
  return mul * 6;
});
document.write(re);
document.write("<br>");

const t = ["ram", "sam", "dam"];
let rq = t.map((s) => s.toUpperCase());
document.write(rq);

document.write("<br>");

const ta = ["ram", "samson", "dam"];
let req = ta.map((s) => {
  return s.length;
});

document.write(req);

document.write("<hr>");
// Filter Function

document.write("<h3>Filter Function</h3>");
const arr = [23, 56, 7, 8, 98, 57, , 9, 23, 57, 33];
let rs = arr.filter(function (a) {
  return a % 2 === 0;
});
document.write(rs);
document.write("<br>");

// Using Arrow Function
const arh = [23, 5, 4, 76, 83, 89, 74, 37];
let rh = arh.filter((a) => a > 45);
document.write(rh);
document.write("<br>");

const cr = ["virat", "dhoni", "pandya", "pant", "bumrah", "bhuvi"];
let rse = cr.filter((a) => a.startsWith("p"));
document.write(rse);
document.write("<br>");

const c = ["spiderman", "thor", "hulk", "ironman", "captainamerica", "loki"];
let ra = c.filter(function (a) {
  return a.length >= 5;
});
document.write(ra);

document.write("<hr>");

// Reduce Finction
document.write("<h3>Reduce Function</h3>");
// Uisng only accumulator
const am = [12, 45, 4, 78, 9, 56];
let rsm = am.reduce(function (t) {
  return t + 2;
});
document.write(rsm);
document.write("<br>");

const amp = [12, 45, 4, 78, 9, 56];
let rsma = am.reduce(function (t) {
  return t * 2;
});
document.write(rsma);
document.write("<br>");

// with initial value
const as = ["ram", "sam", "wong"];
let rm = as.reduce((a) => "hello " + a, "Start");
document.write(rm);
document.write("<br>");

const asr = ["ram", "sam", "wong"];
let rms = asr.reduce((a) => "hello " + a);
document.write(rms);
document.write("<br>");

// Using Accumulator and current value

const arm = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let ras = arm.reduce(function (acc, cv) {
  return acc + cv;
});
document.write(ras);
document.write("<br>");

const asrm = ["ram", "sam", "wong", "kong"];
let rsp = asrm.reduce((a) => a + " hello");
document.write(rsp);
document.write("<br>");

// Without Initial Value
const asm = ["ram", "sam", "wong", "kong"];
let rp = asrm.reduce((a, b) => a + b);
document.write(rp);
document.write("<br>");

// with initial value
const bs = ["ram", "sam", "wong", "kong"];
let rps = bs.reduce((a, b) => {
  return a + b;
}, "Hello");
document.write(rps);
