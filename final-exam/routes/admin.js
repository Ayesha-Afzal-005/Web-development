const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

const showLogin = (res, error) =>
  res.render("admin/login", { title: "Admin Login - ZELLBURY", isHome: false, error });

router.get("/login", (req, res) => showLogin(res, req.flash("error")[0]));

router.post("/login", (req, res, next) => {
  const password = req.body && req.body.password;

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    res.status(401);
    return showLogin(res, "Incorrect password");
  }

  // new session ID after login
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect("/admin/products");
  });
});

// every route below this line needs a logged-in admin
router.use(requireAdmin);

// temporary page, Task 6 will add the product table
router.get("/products", (req, res) => {
  res.render("admin/products", { title: "Admin Products - ZELLBURY", isHome: false });
});

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

module.exports = router;