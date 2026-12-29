// Events in js
// Basic Event
// Click
const btn = document.getElementById("btn");
const para = document.getElementById("para");

btn.addEventListener("click", function () {
  para.textContent = "Button Clicked";
});

const btn1 = document.getElementById("btn1");
const para1 = document.getElementById("para1");

btn1.addEventListener("dblclick", function () {
  para1.textContent = "Button Clicked two times";
});
// Mouse Events
const box = document.getElementById("box");
const para2 = document.getElementById("para2");
box.addEventListener("mouseover", function () {
  para2.textContent = "Mouse is overed";
  box.style.background = "green";
});

const box1 = document.getElementById("box1");
const para3 = document.getElementById("para3");
box1.addEventListener("mouseout", function () {
  para3.textContent = "Mouse is outed";
  box1.style.background = "pink";
});

const box2 = document.getElementById("box2");
const para4 = document.getElementById("para4");
box2.addEventListener("mousedown", function () {
  para4.textContent = "Mouse is pressed";
  box2.style.background = "yellow";
});

const box3 = document.getElementById("box3");
const para5 = document.getElementById("para5");
box3.addEventListener("mouseup", function () {
  para5.textContent = "Mouse is released";
  box3.style.background = "purple";
});

const box4 = document.getElementById("box4");
const para6 = document.getElementById("para6");
box4.addEventListener("mousemove", function () {
  para6.textContent = "Mouse is moving";
  box4.style.background = "gold";
});

// Keyboard events
const inp = document.getElementById("name");
const para7 = document.getElementById("para7");
inp.addEventListener("keydown", function () {
  para7.textContent = "Key Pressing";
});

inp.addEventListener("keyup", function () {
  para7.textContent = "Key Releasing";
});

// Input Events
const input = document.getElementById("texting");
const para8 = document.getElementById("para8");
input.addEventListener("input", function () {
  para8.textContent = "You are Typing ........... content in the box";
});
input.addEventListener("change", function () {
  para8.textContent = "You are changing ........... the content in box";
});
input.addEventListener("focus", function () {
  para8.textContent = "You are focusing........... the input box";
});
input.addEventListener("blur", function () {
  para8.textContent = "You are leaving........... the input box";
});
input.addEventListener("select", function () {
  para8.textContent = "You are selecting text........... in the input box";
});

// Window and Document Events
// Load
const para9 = document.getElementById("para9");
const para10 = document.getElementById("para10");
const para11 = document.getElementById("para11");
const para12 = document.getElementById("para12");
const para13 = document.getElementById("para13");

// Load
window.addEventListener("load", () => {
  para9.textContent = "window has Loaded Everything";
//   alert("page loaded");
});
// Unload
window.addEventListener("beforeunload", () => {
  para9.textContent = "page is about to unloaded";
});
// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  para10.textContent = "Html has Loaded and Parsed";
});
// Resize
window.addEventListener("resize", () => {
  para11.textContent = "Window is been resized";
});
// window.addEventListener("load", () => {
//   para11.textContent = "Window is in normal size";
// });
// Scroll
window.addEventListener("scroll", () => {
  para12.textContent = "Window Scrolling";
  console.log("Scrolling.........");
});
// page show
window.addEventListener("pageshow", () => {
  para13.textContent = "page is showing";
  console.log("pageshow.........");
});
//Page Hide
window.addEventListener("pagehide", () => {
  para13.textContent = "page is hiding";
  console.log("pagehide.........");
});
