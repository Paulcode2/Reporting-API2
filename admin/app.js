require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");
const cors = require("cors");
const authRoutes = require("./routes/authRoute");
const incidentRoutes = require("./routes/incidentRoute");
const PORT = process.env.PORT || 8000;

// middleware
app.use(cors());
app.use(express.json());

// routes
// auth route
app.use("/api/auth", authRoutes);
// incident route
app.use("/api/incidents", incidentRoutes);
// Home Route
app.use("/", (req, res) => {
  res.send(`<h1>Incident Reporting API</h1>`);
});

const start = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL environment variable is not defined");
    }

    await connectDB(process.env.MONGO_URL);
    console.log("Db Connected");
    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};
start();
// Auth
