require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const N = 23;
const P = (N % 5) + 8; // 11

const catalog = [
  {
    name: "Kurta Trouser - 1135",
    price: 3390,
    category: "Kurta Trouser",
    image: "https://zellbury.com/cdn/shop/files/WPWQ121135_-_6.png?v=1792590385&width=800",
    description: "Printed viscose kurta trouser set crafted for everyday winter wear.",
    stock: 14,
  },
  {
    name: "Winter Pret - 3 Piece",
    price: 4990,
    category: "3 Piece",
    image: "https://zellbury.com/cdn/shop/files/WPWQ131380_-_6.png?v=1792590385&width=800",
    description: "Three-piece winter pret outfit with matching dupatta and trouser.",
    stock: 8,
  },
  {
    name: "Winter Pret Kurta",
    price: 2790,
    category: "Kurta",
    image: "https://zellbury.com/cdn/shop/files/WPW2512818_5.jpg?v=1770189144&width=800",
    description: "Lightweight winter kurta designed for easy layering.",
    stock: 3,
  },
  {
    name: "Luxury Collection - 34227",
    price: 7490,
    category: "Luxury",
    image: "https://zellbury.com/cdn/shop/files/WULC26E34227_4.jpg?v=1777551570&width=800",
    description: "Embroidered formal ensemble from the luxury edit.",
    stock: 5,
  },
  {
    name: "Embroidered Shawl Edit",
    price: 5490,
    category: "Shawls",
    image: "https://zellbury.com/cdn/shop/files/shawls_shawls_10122026_desktop.jpg?v=1791801319&width=1920",
    description: "Warm woven shawl with subtle border detailing.",
    stock: 0,
  },
  {
    name: "Winter Pret 3pcs - 2704",
    price: 4590,
    category: "3 Piece",
    image: "https://zellbury.com/cdn/shop/files/WPW2532704_4.jpg?v=1764154209&width=800",
    description: "Seasonal three-piece suit with breathable fabric.",
    stock: 11,
  },
  {
    name: "Winter Pret Kurta - 2815",
    price: 2590,
    category: "Kurta",
    image: "https://zellbury.com/cdn/shop/files/WPW2512815_5.jpg?v=1766152738&width=800",
    description: "Straight-cut printed kurta for daily wear.",
    stock: 6,
  },
  {
    name: "Luxury Edit - 34220",
    price: 7990,
    category: "Luxury",
    image: "https://zellbury.com/cdn/shop/files/WULC26E34220_1.png?v=1788164553&width=800",
    description: "Statement festive outfit with detailed neckline.",
    stock: 2,
  },
  {
    name: "Lawn & Pret Kurta - 1140",
    price: 2990,
    category: "Kurta",
    image: "https://zellbury.com/cdn/shop/files/WPW2512818_5.jpg?v=1770189144&width=800",
    description: "Relaxed silhouette kurta with clean cuff finish.",
    stock: 12,
  },
  {
    name: "Printed Trouser Set - 1142",
    price: 3590,
    category: "Kurta Trouser",
    image: "https://zellbury.com/cdn/shop/files/WPWQ121135_-_6.png?v=1792590385&width=800",
    description: "Coordinated printed top and trouser set.",
    stock: 9,
  },
  {
    name: "Festive 3 Piece - 2710",
    price: 5290,
    category: "3 Piece",
    image: "https://zellbury.com/cdn/shop/files/WPW2532704_4.jpg?v=1764154209&width=800",
    description: "Structured three-piece set for evening gatherings.",
    stock: 4,
  },
];

async function runSeed() {
  if (!process.env.MONGO_URI) {
    console.error("Could not connect to MongoDB: MONGO_URI is missing in .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
    console.log("Connected to MongoDB");

    const productsToInsert = catalog.slice(0, P);

    await Product.deleteMany({});
    await Product.insertMany(productsToInsert, { ordered: true });
    console.log(`Seeded ${productsToInsert.length} products (N=${N}, P=${P})`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

runSeed();