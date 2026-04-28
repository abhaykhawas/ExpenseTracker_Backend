const express= require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')

const {
    createGroup,
    getGroups,
    getGroupById,
    updateGroup,
    deleteGroup
} = require('../controllers/groupController')

router.post('/', protect, createGroup)
router.get('/', protect, getGroups)
router.get('/:id', protect, getGroupById)
router.put(':id', protect, updateGroup)
router.delete('/:id', protect, deleteGroup)

module.exports = router