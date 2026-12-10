const cors = require("cors");
const express = require("express");
const itemRoutes = require("./routes/itemRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/items", itemRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

module.exports = app;