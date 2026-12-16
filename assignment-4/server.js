const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Product = require("./Product");

const app = express();

app.use(express.static(__dirname,".."));

app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000");
});