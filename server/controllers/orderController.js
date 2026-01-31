const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

exports.getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const q = {};
    if (status) q.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Order.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Order.countDocuments(q)
    ]);
    res.json({ data: items, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.menuItem');
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { items, customerName, tableNumber } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'Order must contain items' });

    // compute prices (assume client sends price, or fetch current price)
    let total = 0;
    const preparedItems = [];
    for (const it of items) {
      const menu = await MenuItem.findById(it.menuItem);
      if (!menu) return res.status(400).json({ error: 'Invalid menuItem id' });
      const price = menu.price;
      preparedItems.push({ menuItem: menu._id, quantity: it.quantity, price });
      total += price * it.quantity;
    }

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
    const order = new Order({ orderNumber, items: preparedItems, totalAmount: total, customerName, tableNumber });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
