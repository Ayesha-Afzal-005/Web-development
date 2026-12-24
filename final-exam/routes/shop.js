const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/product");

const router = express.Router();

// personal numbers
const N = 23;
const S = (N % 4) + 4; // products per page = 7
const L = (N % 6) + 2; // low stock limit = 7

// makes characters like ( ) * + ? safe inside a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET / : home page with search, filter, sort and pagination
router.get("/", async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const sort = ["price_asc", "price_desc", "newest"].includes(req.query.sort)
      ? req.query.sort
      : "newest";

    const filter = {};
    if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };
    if (category) filter.category = category;

    const sortOptions = {
      price_asc: { price: 1, _id: 1 },
      price_desc: { price: -1, _id: 1 },
      newest: { createdAt: -1, _id: -1 },
    };

    const [total, allCount, categories] = await Promise.all([
      Product.countDocuments(filter),
      Product.countDocuments(),
      Product.distinct("category"),
    ]);

    // keep the page number between 1 and the last page
    const totalPages = Math.max(1, Math.ceil(total / S));
    let page = Number(req.query.page);
    if (!Number.isInteger(page) || page < 1) page = 1;
    if (page > totalPages) page = totalPages;

    const products = await Product.find(filter)
      .sort(sortOptions[sort])
      .skip((page - 1) * S)
      .limit(S);

    const pageUrl = (p) =>
      "/?" + new URLSearchParams({ q, category, sort, page: p }) + "#products-section";

    res.render("index", {
      title: "ZELLBURY - Real Fashion, Real Prices - Best Online Fashion Store",
      isHome: true,
      products, total, allCount, categories,
      q, category, sort, page, totalPages, pageUrl, L,
    });
  } catch (err) {
    next(err);
  }
});

// GET /products/:id : single product page
router.get("/products/:id", async (req, res, next) => {
  const { id } = req.params;
  const notFound = () =>
    res.status(404).render("404", {
      title: "Product not found - ZELLBURY",
      isHome: false,
      message: "Product not found",
    });

  if (!mongoose.Types.ObjectId.isValid(id)) return notFound();

  try {
    const product = await Product.findById(id);
    if (!product) return notFound();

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