const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const menuController = require('../controllers/menuController');

router.get('/', menuController.getAll);
router.get('/search', menuController.search);
router.get('/:id', menuController.getById);
router.post('/', [
  body('name').notEmpty().withMessage('Name is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price').isNumeric().withMessage('Price must be a number')
], menuController.create);
router.put('/:id', [
  body('name').notEmpty().withMessage('Name is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price').isNumeric().withMessage('Price must be a number')
], menuController.update);
router.delete('/:id', menuController.remove);
router.patch('/:id/availability', menuController.toggleAvailability);

module.exports = router;
