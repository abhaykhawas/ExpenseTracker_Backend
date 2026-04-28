const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', default: null },
    amount: { type: Number, required: true },
    description: { type: String },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    paidBy: { type: mongoose.Schema.Types.ObjectId, ref:'User' },
    splitWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    date: { type:Date, default: Date.now }
}, {timestamps: true})

module.exports = mongoose.model('Transaction', transactionSchema)