require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoute");
const incidentRoutes = require("./routes/incidentRoute");
const PORT = process.env.PORT || 8000;

// middleware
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
    await connectDB(process.env.MONGO_URL);
    console.log("Db Connected");
    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT}`);
    });
  } catch (error) {}
};
start();
// Auth
