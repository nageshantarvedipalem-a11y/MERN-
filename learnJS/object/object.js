let student ={
    name:'prakash',
    city:'blkv',
    employe:{
        id:3,
        location:'hyd'

    },
    rollNo:1
}
// let key='name';
// student.email = 'abhinay@gmail.com';//for adding new element
// delete student.rollNo;// for deleting the value
// console.log(student);
// console.log(student.employe)
// console.log(student[key])
// console.log(student['name'])
// console.log(Object.key[student]);
// console.log(Object.value[student])
//destructuring

let emp={
    employeName:'prakash',
    location:'bang',
    id:2,
    salary:300000
}

let{employeName,location,id,salary} =emp//de structuring

console.log(employeName,id,salary);

//spread operator
let details={
    name:'prakash',
    age:25,
    location:'hyd'
}
let addDetails={
    ...details,
    phn:8499875245

}
console.log(addDetails)

//rest operator
total = 0

function add (...addition){
     return addition
    
    

}
console.log(add(2,3));
console.log(add('prakash','sai','abhi'))
