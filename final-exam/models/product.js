const mongoose = require("mongoose");

const CATEGORIES = [
  "Kurta Trouser",
  "3 Piece",
  "Kurta",
  "Luxury",
  "Shawls",
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: CATEGORIES,
        message: "Invalid category",
      },
    },
    image: {
      type: String,
      default: "",
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    stock: {
      type: Number,
      min: [0, "Stock cannot be negative"],
      default: 10,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
module.exports.CATEGORIES = CATEGORIES;