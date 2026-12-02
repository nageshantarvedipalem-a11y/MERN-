//pass by value ante primitive value ni copy tenchukoni value ni change cheyadam not base value

let namep = "prakash";
console.log(namep)
 updatedName = namep
updatedName = "abhinay prakash";
console.log(updatedName)
//pass by refernce ante when we change dulpicate value it will chanegs base value also

const details={
    studentName :'sai',
    phnno:99383924,

}
console.log(details)
updatedDetails =details
updatedDetails.studentName ="sai prakash";
console.log(updatedDetails)