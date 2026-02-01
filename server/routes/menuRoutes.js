const express = require('express');
const { body } = require('express-validator');
const menuController = require('../controllers/menuController');
const MenuItem = require('../models/MenuItem');

const router = express.Router();

router.get('/', menuController.getAll);
router.get('/search', menuController.search);
router.get('/:id', menuController.getById);

router.post(
  '/',
  [
    body('name').notEmpty(),
    body('category').notEmpty(),
    body('price').isNumeric()
  ],
  menuController.create
);

router.put('/:id', menuController.update);
router.delete('/:id', menuController.remove);
router.patch('/:id/availability', menuController.toggleAvailability);

module.exports = router;
