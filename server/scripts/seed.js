require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');
const connectDB = require('../config/db');

async function seed() {
  await connectDB();
  await MenuItem.deleteMany({});
  await Order.deleteMany({});

  const itemsData = [
    { name: 'Bruschetta', category: 'Appetizer', price: 6.5, ingredients: ['bread','tomato','basil'], preparationTime: 8 },
    { name: 'Caesar Salad', category: 'Appetizer', price: 7.5, ingredients: ['lettuce','croutons','parmesan'], preparationTime: 6 },
    { name: 'Margherita Pizza', category: 'Main Course', price: 12, ingredients: ['dough','tomato','mozzarella'], preparationTime: 15 },
    { name: 'Spaghetti Bolognese', category: 'Main Course', price: 13, ingredients: ['pasta','beef','tomato'], preparationTime: 18 },
    { name: 'Grilled Salmon', category: 'Main Course', price: 18, ingredients: ['salmon','lemon','herbs'], preparationTime: 20 },
    { name: 'Tiramisu', category: 'Dessert', price: 6, ingredients: ['mascarpone','coffee','cocoa'], preparationTime: 10 },
    { name: 'Chocolate Lava Cake', category: 'Dessert', price: 7, ingredients: ['chocolate','flour','sugar'], preparationTime: 12 },
    { name: 'Lemonade', category: 'Beverage', price: 3.5, ingredients: ['lemon','sugar','water'], preparationTime: 2 },
    { name: 'Iced Tea', category: 'Beverage', price: 3, ingredients: ['tea','ice','lemon'], preparationTime: 2 },
    { name: 'Chicken Wings', category: 'Appetizer', price: 9, ingredients: ['chicken','spices'], preparationTime: 14 },
    { name: 'Beef Burger', category: 'Main Course', price: 11.5, ingredients: ['beef','bun','cheese'], preparationTime: 12 },
    { name: 'Fish & Chips', category: 'Main Course', price: 13, ingredients: ['fish','potato'], preparationTime: 16 },
    { name: 'Panna Cotta', category: 'Dessert', price: 6, ingredients: ['cream','vanilla','gelatin'], preparationTime: 8 },
    { name: 'Mojito', category: 'Beverage', price: 5.5, ingredients: ['rum','mint','lime'], preparationTime: 3 },
    { name: 'Garlic Bread', category: 'Appetizer', price: 4.5, ingredients: ['bread','garlic','butter'], preparationTime: 7 }
  ];

  const menuItems = await MenuItem.insertMany(itemsData);

  // create 10 orders with random items
  const orders = [];
  for (let i = 0; i < 10; i++) {
    const count = Math.floor(Math.random() * 3) + 1;
    const selected = [];
    let total = 0;
    for (let j = 0; j < count; j++) {
      const item = menuItems[Math.floor(Math.random() * menuItems.length)];
      const qty = Math.floor(Math.random() * 3) + 1;
      selected.push({ menuItem: item._id, quantity: qty, price: item.price });
      total += item.price * qty;
    }
    const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${i}`;
    orders.push({ orderNumber, items: selected, totalAmount: Number(total.toFixed(2)), status: ['Pending','Preparing','Ready','Delivered','Cancelled'][Math.floor(Math.random()*5)], customerName: `Customer ${i+1}`, tableNumber: i+1 });
  }

  await Order.insertMany(orders);
  console.log('Seeded DB with menu items and orders');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
