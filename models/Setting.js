const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    instituteName: {
      type: String,
      default: "Vision Gurukul",
    },

    logo: {
      type: String,
      default: "",
    },

    favicon: {
      type: String,
      default: "",
    },

    phoneNumbers: [
      {
        type: String,
      },
    ],

    emails: [
      {
        type: String,
      },
    ],

    addresses: [
      {
        title: String,
        address: String,
      },
    ],

    socialLinks: {
      facebook: {
        type: String,
        default: "",
      },

      instagram: {
        type: String,
        default: "",
      },

      youtube: {
        type: String,
        default: "",
      },

      linkedin: {
        type: String,
        default: "",
      },
    },

    footerText: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Setting",
  settingSchema
);