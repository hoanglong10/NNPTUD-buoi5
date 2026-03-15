const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Public route - anyone can view products
router.get('/', getAllProducts);

// Protected routes
router.post('/', protect, authorize('mod', 'admin'), createProduct);
router.put('/:id', protect, authorize('mod', 'admin'), updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct);

module.exports = router;
