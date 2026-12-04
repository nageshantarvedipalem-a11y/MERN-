let uname = "rudra";
let pwd = "rudra123";
let username = prompt("Enter your username");
let password = prompt("Enter your password");
for (let i = 0; i < 3; i++) {
    if (username == uname && password == pwd) { console.log("login successful");
        break;
    } else {console.log("login failed");}

}else{console.log("you have exceeded the limit");}
