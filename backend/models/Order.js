const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true }, 
  customerInfo: {
    fullName: String,
    phone: String,
    email: String,
    province: String,
    ward: String,
    address: String,
    notes: String,
    vat: Boolean
  },

  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, refPath: 'onModel' },
    name: String,
    sku: String,
    quantity: Number,
    price: Number,
    image: String,
    onModel: { type: String, enum: ['Gift', 'GiftPack'] }
  }],
  
  subTotal: Number,
  vatAmount: Number,
  total: Number,
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipping', 'delivered', 'cancelled', 'returned'],
    default: 'pending' 
  },
  paymentMethod: { type: String, default: 'COD' }
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);