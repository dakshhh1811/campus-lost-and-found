const mongoose = require("mongoose");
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
  const { type, status, search } = req.query;

  if (type !== undefined && !["lost", "found"].includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Type filter must be either 'lost' or 'found'.",
    });
  }

  if (status !== undefined && !["open", "returned"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status filter must be either 'open' or 'returned'.",
    });
  }

  if (search !== undefined && typeof search !== "string") {
    return res.status(400).json({
      success: false,
      message: "Search must be a single keyword.",
    });
  }

  const filters = {};
  if (type !== undefined) filters.type = type;
  if (status !== undefined) filters.status = status;
  if (search?.trim()) {
    const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchRegex = new RegExp(escapedSearch, "i");
    filters.$or = [
      { title: searchRegex },
      { description: searchRegex },
      { location: searchRegex },
    ];
  }

  try {
    const items = await Item.find(filters).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve items due to a server error.",
    });
  }
}

async function updateItem(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid item id.",
    });
  }

  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found.",
      });
    }

    return res.status(200).json({ success: true, data: item });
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
      message: "Unable to update item due to a server error.",
    });
  }
}

async function deleteItem(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid item id.",
    });
  }

  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
      message: "Item deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete item due to a server error.",
    });
  }
}

module.exports = { createItem, getItems, updateItem, deleteItem };