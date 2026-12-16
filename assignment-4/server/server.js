require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Product = require("./Product");

const app = express();

// custom middleware: prints every request in the terminal
app.use((req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
});

// show the frontend (the assignment-4 folder)
app.use(express.static(path.join(__dirname, "..")));

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err.message));

// GET /api/products : all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products/:id : one product
app.get("/api/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid id" });
  }
  try {
    const product = await Product.findOne({ id: id });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});