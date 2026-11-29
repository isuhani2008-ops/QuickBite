
const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Starters", "Main Course", "Beverages", "Desserts"],
    },
    price: {
      type: Number,
      required: true,
      min: 1,
    },
    time: {
      type: Number,
      required: true,
      min: 1,
      default: 15,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);
