const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    programCategory: {
      type: String,
      required: true,
    },

    program: {
      type: String,
      required: true,
    },

    qualification: {
      type: String,
      required: true,
    },

    passingYear: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Contacted",
        "Approved",
        "Enrolled",
        "Rejected",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Admission",
  admissionSchema
);