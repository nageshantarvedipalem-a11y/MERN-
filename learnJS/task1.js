let userName  = 'prakash';
let password = 'prabash143';

if( userName==='prakash' && password ==='prabash143' ){
    console.log('user credential are correct')
}
else{
    console.log('enter wrong details')
}

//task
let telugu = 45;
let english = 35;
let maths = 78;
let social = 59;

let totalMarks =telugu+english+maths+social
console.log(totalMarks)

let avg = totalMarks/4;
console.log(avg);

switch(true){
    case avg >=90:
    console.log('grade A' )
    break;
    case avg >=70:
        console.log('grade B');
        break;
         case avg >=50:
    console.log('grade C' )
    break;
    case avg >=35:
        console.log('grade D');
        break;
        default:
            console.log('fail')



}