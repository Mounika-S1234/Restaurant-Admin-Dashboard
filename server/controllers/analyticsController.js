const Order = require('../models/Order');

exports.getTopSellers = async (req, res) => {
  try {
    const top = await Order.aggregate([
      { $unwind: '$items' },
      { $group: { _id: '$items.menuItem', totalQty: { $sum: '$items.quantity' } } },
      { $lookup: { from: 'menuitems', localField: '_id', foreignField: '_id', as: 'details' } },
      { $unwind: { path: '$details', preserveNullAndEmptyArrays: true } },
      { $project: { _id: 0, menuItemId: '$_id', name: '$details.name', price: '$details.price', totalQty: 1 } },
      { $sort: { totalQty: -1 } },
      { $limit: 5 }
    ]);
    res.json(top);
  } catch (err) {
    console.error('Analytics error:', err.message);
    res.json([]); // graceful fallback
  }
};