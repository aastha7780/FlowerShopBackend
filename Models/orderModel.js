const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
      },
      quantity: {
        type: Number,
        required: true,
        min: 1
      }
    }
  ],

  totalAmount: {
    type: Number,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "pending",
    enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"]
  }

}, { timestamps: true })

module.exports = mongoose.model("Order", orderSchema)