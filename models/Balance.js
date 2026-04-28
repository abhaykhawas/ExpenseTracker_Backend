const mongoose = require('mongoose')

const balanceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.ObjectId, ref: 'User' },
    groupId: { type: mongoose.Schema.ObjectId, ref: 'Group' },
    balance: { type: Number, default: 0 }
})

module.exports = mongoose.model('Balance', balanceSchema)