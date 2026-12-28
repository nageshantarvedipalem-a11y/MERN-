let heading = document.getElementById("heading");
let message = document.getElementById("message");
let select = document.getElementById("select");
let button = document.getElementById("change");
button.addEventListener("click",function(){
    heading.innerHTML = "vivo T5x 5G";
    message.innerHTML = "RAM : 6 GB RAM | 128 GB ROM";
    select.innerHTML = "Battery : 7200 mAh Battery";
    heading.style.color = "blue";
    message.style.color = "green";
    select.style.color = "green";
})

let heading1 = document.getElementById("heading1");

function add(){
    heading1.classList.add("arrivals");
    heading.classList.add("arrivals");
}

function remove(){
    heading1.classList.remove("arrivals");
    heading.classList.remove("arrivals");
}

function toggle(){
    heading1.classList.toggle("arrivals");
    heading.classList.toggle("arrivals");
}

// double click

let sam = document.getElementById("sam");

sam.addEventListener("dblclick",function(){
    
    sam.textContent = "Samsung Galaxy S26 Plus 5G (Black, 12GB RAM, 512GB Storage), AI Phone, Photo Assist, Creative Studio, 50MP Camera, 4900mAh Battery and Super Fast Wireless";
    sam.style.textAlign = "center";
    sam.style.backgroundColor = "blue";
    sam.style.color = "white";
    sam.style.padding = "20px";

});

// mouse events

let cart = document.getElementById("cart");

cart.addEventListener("mouseover",function(){
    cart.textContent = "item added";
})

cart.addEventListener("mouseout",function(){
    cart.textContent = "item removed";
})

cart.addEventListener("mouseenter",function(){
    cart.style.backgroundColor = "lightgreen";
})

cart.addEventListener("mouseleave",function(){
    cart.style.backgroundColor = "orange";
})

let key = document.getElementById("key");
let down = document.getElementById("down");
let up = document.getElementById("up");

key.addEventListener("keydown",function(event){
    
    down.textContent = "Key pressed: " + event.key;
});

key.addEventListener("keyup",function(event){

    up.textContent = "Key pressed: " + event.key;
});

// input event

let liveInput = document.getElementById("liveInput");
let liveOutput = document.getElementById("liveOutput");

liveInput.addEventListener("input",function(){

    liveOutput.textContent = 'Hello ' + liveInput.value;
});

let enterEmail = document.getElementById("enterEmail");
let message1 = document.getElementById("message1");

enterEmail.addEventListener("focus",function(){
    message1.textContent = "Email Feild selected";
});

enterEmail.addEventListener("blur",function(){
    message1.textContent = "email not focus"
});

// change event

let selectOption = document.getElementById("selectOption");
let selectedValue = document.getElementById("selectedValue");

selectOption.addEventListener("change",function(){
    selectedValue.textContent = "Selected course : " + selectOption.value;
});

// submit and reset event

let studentForm = document.getElementById("studentForm");
let studentName = document.getElementById("studentName");
let studentEmail = document.getElementById("studentEmail");
let formResult = document.getElementById("formResult");

studentForm.addEventListener("submit",function(event){
    event.preventDefault();
    let name = studentName.value.trim();
    let email = studentEmail.value.trim();

    if (name === "" || email === ""){
        formResult.textContent = "Please fill all the fields";

        return;
    }

    formResult.textContent = "Student Registered: " + name + " | " + email;

})

studentForm.addEventListener("reset",function(){
    formResult.textContent = "form has been reset";
})