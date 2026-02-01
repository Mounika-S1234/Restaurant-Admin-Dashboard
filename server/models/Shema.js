const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage'], required: true },
  price: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  ingredients: [String]
});
MenuItemSchema.index({ name: 'text', ingredients: 'text' });

const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true, default: () => 'ORD' + Math.floor(1000 + Math.random() * 9000) },
  customerName: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'], default: 'Pending' },
  items: [{ menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' }, quantity: Number }]
}, { timestamps: true });

module.exports = { 
    MenuItem: mongoose.model('MenuItem', MenuItemSchema),
    Order: mongoose.model('Order', OrderSchema)
};