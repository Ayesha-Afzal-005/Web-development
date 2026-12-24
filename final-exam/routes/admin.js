const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/product");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();
const categories = Product.schema.path("category").enumValues;

const showLogin = (res, error) =>
  res.render("admin/login", { title: "Admin Login - ZELLBURY", isHome: false, error });

const notFound = (res) =>
  res.status(404).render("404", {
    title: "Product not found - ZELLBURY",
    isHome: false,
    message: "Product not found",
  });

const showForm = (res, { heading, action, values, errors = [] }) =>
  res.render("admin/product-form", {
    title: heading + " - ZELLBURY",
    isHome: false,
    heading, action, values, errors, categories,
  });

// take only the allowed fields from the form
const readForm = (body = {}) => {
  const { name, price, category, image, description, stock } = body;
  const data = { name, price, category, image, description };
  if (stock !== "") data.stock = stock;
  return data;
};

router.get("/login", (req, res) => showLogin(res, req.flash("error")[0]));

router.post("/login", (req, res, next) => {
  const password = req.body && req.body.password;

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    res.status(401);
    return showLogin(res, "Incorrect password");
  }

  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect("/admin/products");
  });
});

// every route below needs a logged-in admin
router.use(requireAdmin);

router.get("/products", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("admin/products", {
      title: "Admin Products - ZELLBURY",
      isHome: false,
      products,
      success: req.flash("success")[0],
    });
  } catch (err) {
    next(err);
  }
});

router.get("/products/new", (req, res) =>
  showForm(res, { heading: "Add Product", action: "/admin/products", values: {} })
);

router.post("/products", async (req, res, next) => {
  try {
    await Product.create(readForm(req.body));
    req.flash("success", "Product created");
    res.redirect("/admin/products");
  } catch (err) {
    if (err.name !== "ValidationError") return next(err);
    res.status(422);
    showForm(res, {
      heading: "Add Product",
      action: "/admin/products",
      values: req.body,
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }
});

router.get("/products/:id/edit", async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound(res);
  try {
    const product = await Product.findById(id);
    if (!product) return notFound(res);
    showForm(res, { heading: "Edit Product", action: "/admin/products/" + id, values: product });
  } catch (err) {
    next(err);
  }
});

router.post("/products/:id", async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound(res);
  try {
    const product = await Product.findByIdAndUpdate(id, readForm(req.body), {
      runValidators: true,
    });
    if (!product) return notFound(res);
    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  } catch (err) {
    if (err.name !== "ValidationError") return next(err);
    res.status(422);
    showForm(res, {
      heading: "Edit Product",
      action: "/admin/products/" + id,
      values: req.body,
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }
});

router.post("/products/:id/delete", async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound(res);
  try {
    const product = await Product.findByIdAndDelete(id);
    if (!product) return notFound(res);
    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
  } catch (err) {
    next(err);
  }
});

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

module.exports = router;