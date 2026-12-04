let password = "abhinay123";
let enterPassword 

for(i = 1; i<=2; i++){
    enterPassword=prompt('enterPassword');
    if(password === enterPassword){
        console.log("login successfully");
        break;
    }else(
        console.log("log in fail")
    )
    if(enterPassword !==2){
        console.log(" you have multiple times you are attempting so your account blocked")
    }
    
}