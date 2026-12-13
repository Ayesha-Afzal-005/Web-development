const express = require('express');
const app = express();

app.use(express.static(__dirname));

const products = [
    { id: 1, name: "Wireless Mouse", price: 1500 },
    { id: 2, name: "Running Shoes", price: 4500 },
    { id: 3, name: "Laptop Bag", price: 3000 },
    { id: 4, name: "Water Bottle", price: 800 },
    { id: 5, name: "Headphones", price: 2500 }
];

app.get('/api/products',(req,res)=>{
    res.status(200).json(products);
})

app.listen(3000,()=>{
    console.log("Server is running at http://localhost:3000")
})