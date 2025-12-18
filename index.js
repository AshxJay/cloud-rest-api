require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// ----- MongoDB Connection -----
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.error(err));

// ----- Schema & Model -----
const ItemSchema = new mongoose.Schema({
  name: String,
  price: Number
});

const Item = mongoose.model("Item", ItemSchema);

// ----- Routes -----

// Test route
app.get("/", (req, res) => {
  res.send("Cloud API is running");
});

// CREATE
app.post("/items", async (req, res) => {
  const item = await Item.create(req.body);
  res.json(item);
});

// READ
app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// UPDATE
app.put("/items/:id", async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedItem);
});

// DELETE
app.delete("/items/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// ----- Server -----
app.listen(3000, () => {
  console.log("Server started");
});
