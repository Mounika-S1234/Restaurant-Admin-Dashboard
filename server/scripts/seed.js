const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = require('../config/db');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

const seed = async () => {
  try {
    await MenuItem.deleteMany();
    await Order.deleteMany();

    const menuItems = await MenuItem.insertMany([
      { name: 'Margherita Pizza', category: 'Main Course', price: 250, isAvailable: true },
      { name: 'Paneer Tikka', category: 'Appetizer', price: 150, isAvailable: true },
      { name: 'Chocolate Cake', category: 'Dessert', price: 120, isAvailable: true },
      { name: 'Coke', category: 'Beverage', price: 50, isAvailable: true }
    ]);

    await Order.insertMany([
      {
        orderNumber: 'ORD001',
        items: [{ menuItem: menuItems[0]._id, quantity: 2, price: 250 }],
        totalAmount: 500,
        status: 'Pending',
        customerName: 'John Doe',
        tableNumber: 5
      },
      {
        orderNumber: 'ORD002',
        items: [{ menuItem: menuItems[1]._id, quantity: 1, price: 150 }],
        totalAmount: 150,
        status: 'Preparing',
        customerName: 'Jane Doe',
        tableNumber: 3
      }
    ]);

    console.log('✅ Seed data inserted successfully!');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

const startSeed = async () => {
  await connectDB();
  await seed();
};

startSeed();
