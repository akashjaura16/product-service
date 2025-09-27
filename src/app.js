const express = require("express");
const app = express();

app.use(express.json());

let products = [{ id: 1, name: "Sample Product", price: 10 }];

// Health check endpoint
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Get all products
app.get("/products", (req, res) => res.json(products));

// Add a new product
app.post("/products", (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = app;
