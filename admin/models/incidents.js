// title
// description
// reportedBy
// time it was reported

const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Incidents", incidentSchema);

// multer
// multer-storage-cloudinary
// cloudinary

// mongodb
// Development - develop on your server
// Staging - pre production stage (not yet available for users)
// Production - everything released
