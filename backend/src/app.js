import express from "express";
import { menu } from "./data/menu.js";
import { orders } from "./data/orders.js";
import { simulateOrderStatus } from "./services/orderStatusSimulator.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/menu", (req, res) => res.json(menu));

app.post("/api/orders", (req, res) => {
  const { items, customer } = req.body;
  if (!items?.length || !customer?.name) {
    return res.status(400).json({ error: "Invalid order data" });
  }
  const order = { id: Date.now(), items, customer, status: "Order Received" };
  orders.push(order);
  simulateOrderStatus(order);
  res.status(201).json(order);
});

app.get("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id == req.params.id);
  if (!order) return res.status(404).json({ error: "Not found" });
  res.json(order);
});

export default app;

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
