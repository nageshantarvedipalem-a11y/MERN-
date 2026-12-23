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