const express = require("express");
const router = express.Router();

// GET / : home page
router.get("/", (req, res) => {
  res.render("index");
});

// GET /products/:id : product page (real data comes from the database in Task 3)
router.get("/products/:id", (req, res) => {
  res.render("product");
});

module.exports = router;