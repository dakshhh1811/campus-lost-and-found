require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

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

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Could not start the server:", error.message);
    process.exit(1);
  });
}

module.exports = startServer;
