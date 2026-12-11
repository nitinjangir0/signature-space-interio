const mongoose = require("mongoose");

const heroSchema = new mongoose.Schema(
  {
    eyebrow: {
      type: String,
      default: "SIGNATURE INTERIOR STUDIO",
    },

    heading: {
      type: String,
      required: true,
    },

    tagline: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      required: true,
    },

    offer: {
      type: String,
      default: "",
    },

    buttonText: {
      type: String,
      default: "Explore Projects",
    },

    buttonLink: {
      type: String,
      default: "#projects",
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Hero", heroSchema);