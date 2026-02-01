const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  category: {
    type: String,
    enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage'],
    required: true
  },
  price: { type: Number, required: true },
  ingredients: [String],
  isAvailable: { type: Boolean, default: true },
  preparationTime: Number,
  imageUrl: String
}, { timestamps: true });

// Prevent OverwriteModelError when using nodemon
module.exports = mongoose.models.MenuItem || mongoose.model('MenuItem', menuItemSchema);
