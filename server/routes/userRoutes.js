const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { profileValidation, validate } = require('../middleware/validation');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, profileValidation, validate, updateProfile);
router.put('/password', protect, changePassword);

module.exports = router;