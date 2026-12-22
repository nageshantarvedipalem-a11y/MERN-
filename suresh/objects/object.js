let products = {
    name : "laptop",
    brand : "hp",
    color : "black",
    price : 70000,
    quantity : 1,
    specification : {
        processorBrand : "intel i5",
        ram : "16GB",
        operatingSystem : "windows 11"
    }
};

console.log(products);
console.log(products.name);
console.log(products["price"]);

delete products.color;

console.log(products);

console.log(Object.keys(products));
console.log(Object.values(products));

products.ssd="yes";

console.log(products);

products["speakers"] = "yes";

console.log(products);

products.specification.camera = "yes";

products["specification"]["weight"] = "1.22kg";

console.log(products);

// spread operator

let student = {
    name : "ravi",
    age : 28
};

let stud = {
    ...student,
    city : "hyderabad",
    course : "mern",
    age : 26
};

console.log(stud);

// rest operator

// function studentDetails(name,marks){
//     console.log(name);
//     console.log(marks);
// }
// studentDetails("charan",84);

function studentMarks(name,age, ...marks) {

    console.log(name);
    console.log(age);

    let subjects = [
        "Telugu",
        "Hindi",
        "English",
        "Maths",
        "Science"
    ];

    for (let i = 0; i < marks.length; i++) {
        console.log(subjects[i] + ": " + marks[i]);
    }
}

studentMarks("rajesh",26, 85, 75, 90, 80, 70);