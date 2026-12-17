const express = require("express");
require("dotenv").config();

const app = express();

let products = [
  { id: 1, name: "iPhone 16", price: 1800, stock: 10 },
  { id: 2, name: "MacBook Air", price: 2500, stock: 5 },
  { id: 3, name: "AirPods", price: 350, stock: 0 },
];

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((item) => item.id === id);

  res.json(product);
});


app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda işləyir`);
});
