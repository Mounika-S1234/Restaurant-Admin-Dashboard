const router = require('express').Router();
const MenuItem = require('../models/MenuItem');

router.get('/search', async (req, res) => {
  const { q } = req.query;
  try {
    const items = await MenuItem.find(
      { $text: { $search: q } },
      { score: { $meta: "textScore" } }
    ).sort({ score: { $meta: "textScore" } });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;