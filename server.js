import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

let product = {
  name: "Ürün yok",
  price: "-",
  seller: "-",
  phone: "-",
  image: ""
};

// ÜRÜN GET
app.get("/product", (req, res) => {
  res.json(product);
});

// BOT BURAYA GÖNDERİR
app.post("/set-product", (req, res) => {
  product = req.body;
  res.json({ success: true });
});

// İMZA ENDPOINT (site için)
app.post("/submit", (req, res) => {
  console.log("Yeni sözleşme:", req.body);
  res.json({ ok: true });
});

app.listen(3000, () => console.log("API çalışıyor 🚀"));