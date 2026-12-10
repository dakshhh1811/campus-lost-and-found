const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title for the item"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Please specify whether the item was lost or found"],
      enum: {
        values: ["lost", "found"],
        message: "Type must be either 'lost' or 'found'",
      },
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Please provide the item's location"],
      trim: true,
    },
    contact: {
      type: String,
      required: [true, "Please provide contact information"],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ["open", "returned"],
        message: "Status must be either 'open' or 'returned'",
      },
      default: "open",
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);