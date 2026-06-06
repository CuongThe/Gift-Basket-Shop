const mongoose = require("mongoose");

const GiftPackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, unique: true },
  importPrice: { type: Number, required: true, default: 0 },
  originalPrice: { type: Number, required: true },
  salePrice: Number,

  components: [{ type: String }],

  images: [{ type: String }],

  rating: {
    stars: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  
  inStock: { type: Boolean, default: true },
  stock: { type: Number, default: 1 },
  isDeleted: { type: Boolean, default: false },
}, {
    timestamps: true
});

module.exports = mongoose.model("GiftPack", GiftPackSchema);