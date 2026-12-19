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