require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");

if (!process.env.SESSION_SECRET) {
  console.error("SESSION_SECRET is not set in .env");
  process.exit(1);
}

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// read form data, then set up session and flash messages (order matters)
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 },
  })
);
app.use(flash());

app.use("/admin", require("./routes/admin"));
app.use("/", require("./routes/shop"));

// Catch-all 404 handler for unknown URLs
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Page not found - ZELLBURY",
    isHome: false,
    message: "Page not found",
  });
});

// Error-handling middleware (4 parameters, registered last)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("500", {
    title: "Server Error - ZELLBURY",
    isHome: false,
  });
});

if (!process.env.MONGO_URI) {
  console.error("Could not connect to MongoDB: MONGO_URI is not set in .env");
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB: " + err.message);
    process.exit(1);
  });