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

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Məhsul tapılmadı",
    });
  }

  res.json(product);
});

app.post("/api/products", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || !name.trim() || price === undefined || price <= 0) {
    return res.status(400).json({
      message: "Name və  musbet price mütləqdir",
    });
  }

  if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) {
    return res.status(400).json({
      message: "Stock mənfi olmayan tam ədəd olmalıdır",
    });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    stock,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda işləyir`);
});
