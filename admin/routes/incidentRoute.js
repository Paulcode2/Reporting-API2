const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  reportIncident,
  getIncidents,
  updateIncident,
  deleteIncident,
} = require("../controllers/incidentController");

// Create Incident
router.post("/", authMiddleware, reportIncident);
router.get("/", authMiddleware, getIncidents);
router.put("/:id", authMiddleware, updateIncident);
router.delete("/:id", authMiddleware, deleteIncident);
module.exports = router;
