const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Product = require("./Product");

const app = express();

app.use((req,res,next)=>{
    console.log(req.method+" "+req.url);
    next();
})

app.use(express.static(path.join(__dirname,"..")));

mongoose.connect("mongodb://127.0.0.1:27017/zellbury")
    .then(()=>console.log("MongoDB connected"))
    .catch(err=>console.log("MongoDB error:",err.message));
    
// ----- GET /api/products : all products -----
app.get("/api/products",async(req,res)=>{
    try{
        const products = await products.find().sort({id:1});
        res.status(200).json(products);
    }catch(err){
        res.status(500).json({message:"Server error"});
    }
});

// ----- GET /api/products/:id : one product -----
app.get("/api/products/:id",async(req,res)=>{
    
})

app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000");
});