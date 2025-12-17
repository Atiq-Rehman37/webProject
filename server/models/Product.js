const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },

    // Category selected through frontend dropdown
    category: {
      type: String,
      required: true,
    },

    stock: {
      type: Number,
      default: 0,
    },

    // Specs especially for watches
    specifications: {
      dialShape: { type: String }, // Round, Square, etc.
      strapMaterial: { type: String }, // Leather, Metal, Rubber
      waterResistant: { type: String }, // "Yes, 50m", "Yes, 100m"
      warranty: { type: String }, // "1 year", "2 years"
      movementType: { type: String }, // Quartz, Automatic, Digital
    },

    images: [
      {
        type: String,
      },
    ],

    rating: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
