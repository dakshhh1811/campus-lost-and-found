const Item = require("../models/Item");

async function createItem(req, res) {
  try {
    const item = await Item.create(req.body);
    return res.status(201).json({ success: true, data: item });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please check the item details.",
        errors: Object.values(error.errors).map((fieldError) => fieldError.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create item due to a server error.",
    });
  }
}

async function getItems(req, res) {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve items due to a server error.",
    });
  }
}

module.exports = { createItem, getItems };