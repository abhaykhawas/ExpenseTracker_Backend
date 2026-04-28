const express = require('express');
const router = express.Router()
const protect= require('../middleware/authMiddleware');


const { getBalances, settleBalance } = require('../controllers/balanceController');

router.get('/', protect, getBalances)
router.post('/settle-balances', protect, settleBalance)

module.exports = router