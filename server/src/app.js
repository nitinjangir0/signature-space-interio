require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const heroRoutes = require("./routes/heroRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/hero", heroRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "Signature Interior Studio API is running",
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
  }
};

startServer();
