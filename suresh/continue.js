let cart = [
    {
        name:"Laptop",
        stock:0
    },
    {
        name:"Mobile",
        stock:2
    },
    {
        name:"Tv",
        stock:0
    },
    {
        name:"Watches",
        stock:5
    },
    {
        name:"Tabs",
        stock:3
    }
];

for(let i=0; i<cart.length; i++){
    if(cart[i].stock <= 0){
        continue;
    }
    else{
        console.log("Product: ",cart[i].name);
        console.log("Stock: ",cart[i].stock);
    }
}