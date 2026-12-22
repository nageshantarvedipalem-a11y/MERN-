let heading = document.getElementById('heading');
let para = document.getElementById('para');
let para1 = document.getElementById('para1');
let btn = document.getElementById('btn');

btn.addEventListener('click',function(){
heading.innerHTML='This is dynamic data !';
para.innerHTML = "This is using dom!";
para1.innerHTML = 'This is dynamic data!';
heading.style.color = 'red';
para.style.color = 'blue';
para1.style.color = 'green';
btn.innerHTML = 'updated successfully'
})

