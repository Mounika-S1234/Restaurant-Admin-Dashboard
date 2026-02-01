const mongoose = require('mongoose');
const MenuItem = require('./MenuItem'); // safe import

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  items: [
    {
      menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }
    }
  ],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  customerName: { type: String, required: true },
  tableNumber: Number
}, { timestamps: true });

// Prevent OverwriteModelError when using nodemon
module.exports = mongoose.models.Order || mongoose.model('Order', orderSchema);
