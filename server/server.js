require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());
app.use("/api/items", itemRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

async function startServer() {
  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not set in the .env file");
  }

  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB");

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Could not start the server:", error.message);
  process.exit(1);
});
