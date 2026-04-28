const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')


const { getUserById, searchUsers } = require('../controllers/userController')


router.get('/search', protect, searchUsers)
router.get('/:id', protect, getUserById)

module.exports = router;
