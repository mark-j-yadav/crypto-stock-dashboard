// backend/models/Market.js

import mongoose from "mongoose";

const marketSchema = new mongoose.Schema({
  type: String, // crypto / stock
  name: String,
  price: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Market", marketSchema);