const express = require('express');
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const protect = require('../middleware/authMiddleware');


const router = express();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);


module.exports = router;