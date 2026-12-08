function calculateResult(){
    let subjects=[
        "Telugu",
        "Hindi",
        "English",
        "Maths",
        "Science",
        "Social"
    ];
    let marks=[];
    let total = 0;


    let i = 0;
    while (i < subjects.length){
        let mark=Number(prompt("Enter marks "+subjects[i])
    );
    //validationmarks
    if (
        
        Number.isNaN(mark) || mark <= 0 || mark > 100

    ) {
        alert("please enter marks between 0 and 100");
        return;
    }
    marks.push(mark);

    i++;

    }

    //for loop -calculate total

    for (let j=0; j < marks.length;j++){
        total = total + marks[j];

    }
    //calculate average

    let average = total / marks.length;

    let  result = "pass";

    for (let k=0 ; k < marks.length;k++){
        if(marks[k] < 35){
            result = "fail";
            break;
        }
    }

    // calculate grade

    let grade;
    if (average>=90){
        grade = "A+";
    }
    else if (average >= 80){
        grade = "A";
    }
    else if (average >= 70){
        grade="B";
    }
    else if (average >= 60){
        grade="c";
    }
    else{
        grade = "D";
    } 

    // display student result 

    let output= "<h2>student result</h2>";

    //For loop - display subject martks

    for(let x = 0;x < subjects.length;x++){
        output += subjects[x] + ":" + marks[x]+"<br>";
    }

    output += "<hr>";
    output += "Total marks : " + total + "/ 600<br>";
    output += "Average:" + average.toFixed(2)+"%<br>";
    output += "Grade:"+ grade+"<br>";

    if (result === "pass"){
        output += `<h3 class="pass">Congratulations! Pass</h3>`;
    }
    else{
        output += `<h3 class="fail">Sorry! Fail</h3>`;

    }
    document.getElementById("result").innerHTML=output;
}