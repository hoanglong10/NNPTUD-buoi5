const express = require('express');
const router = express.Router();
const { register, login, changePassword, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.put('/change-password', protect, changePassword);
router.get('/me', protect, getMe);

module.exports = router;
