const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
require('dotenv').config({ path: '../.env' });

const sampleItems = [
  { name: 'Truffle Fries', category: 'Appetizer', price: 12, ingredients: ['Potato', 'Truffle Oil'] },
  { name: 'Classic Burger', category: 'Main Course', price: 18, ingredients: ['Beef', 'Lettuce', 'Cheese'] },
  // ... add 13 more items
];

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  await MenuItem.deleteMany();
  await MenuItem.insertMany(sampleItems);
  console.log('Data Seeded!');
  process.exit();
});