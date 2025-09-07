const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // lowercase: decor, lighting, furniture, soft_furnishing
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String }, // new field: URL to item image
});

module.exports = mongoose.model("Item", itemSchema);