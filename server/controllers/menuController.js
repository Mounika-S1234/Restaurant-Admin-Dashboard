const MenuItem = require('../models/MenuItem');

exports.getMenu = async (req, res) => {
  const { q } = req.query;
  const filter = q ? { $text: { $search: q } } : {};
  const items = await MenuItem.find(filter);
  res.json(items);
};

exports.toggleAvailability = async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
};

exports.getTopSellers = async (req, res) => {
  const stats = await Order.aggregate([
    { $unwind: "$items" },
    { $group: { _id: "$items.menuItem", totalQty: { $sum: "$items.quantity" } } },
    { $lookup: { from: "menuitems", localField: "_id", foreignField: "_id", as: "details" } },
    { $unwind: "$details" },
    { $sort: { totalQty: -1 } },
    { $limit: 5 }
  ]);
  res.json(stats);
};