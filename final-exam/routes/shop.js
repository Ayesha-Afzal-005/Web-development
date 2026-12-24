const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/product");

const router = express.Router();

// GET / : home page with products from MongoDB
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("index", {
      title: "ZELLBURY - Real Fashion, Real Prices - Best Online Fashion Store",
      isHome: true,
      products,
    });
  } catch (err) {
    next(err);
  }
});

// GET /products/:id : single product page
router.get("/products/:id", async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).render("404", {
      title: "Product not found - ZELLBURY",
      isHome: false,
      message: "Product not found",
    });
  }

  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).render("404", {
        title: "Product not found - ZELLBURY",
        isHome: false,
        message: "Product not found",
      });
    }

    res.render("product", {
      title: `${product.name} - ZELLBURY`,
      isHome: false,
      product,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;