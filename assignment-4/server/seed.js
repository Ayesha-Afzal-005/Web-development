require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./Product");

const products = [
  {
    id: 1,
    name: "Kurta Trouser - 1135",
    price: 3390,
    image:
      "https://zellbury.com/cdn/shop/files/WPWQ121135_-_6.png?v=1792590385&width=800",
  },
  {
    id: 2,
    name: "Winter Pret - 3 Piece",
    price: 4990,
    image:
      "https://zellbury.com/cdn/shop/files/WPWQ131380_-_6.png?v=1792590385&width=800",
  },
  {
    id: 3,
    name: "Winter Pret Kurta",
    price: 2790,
    image:
      "https://zellbury.com/cdn/shop/files/WPW2512818_5.jpg?v=1770189144&width=800",
  },
  {
    id: 4,
    name: "Luxury Collection",
    price: 7490,
    image:
      "https://zellbury.com/cdn/shop/files/WULC26E34227_4.jpg?v=1777551570&width=800",
  },
];
async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    await Product.deleteMany({}); // clear old products
    await Product.insertMany(products); // add the new ones
    console.log("Product added to the database");
  } catch (err) {
    console.log("Error:", err.message);
  }
  await mongoose.disconnect();
}

seed();
