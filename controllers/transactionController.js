const Transaction = require('../models/Transaction');
const calculateBalances = require('../utils/calculateBalances');

// create transaction
const createTransaction = async (req, res, next) => {
    try{
        const transaction = await Transaction.create(req.body);
        await calculateBalances(transaction.groupId);

        res.status(201).json(transaction)
    }
    catch(err) { next(err) }
}

const getTransactions = async (req, res, next) => {
    try{
        const filter = {}

        if (req.query.groupId) filter.groupId = req.query.groupId
        if (req.query.userId) filter.userId =req.query.userId

        const transactions = await Transaction.find(filter)
            .populate('paidBy', "name")
            .populate('splitWith', 'name')
        
        res.json(transactions)
    }
    catch(err) {
        next(err)
    }
}

const getTransactionById = async (req, res, next) => {
    try{
        const transaction = await Transaction.findById(req.params.id)

        if(!transaction) {
            res.status(404)
            throw new Error ('Transaction was not found')
        }

        res.json(transaction)
    }
    catch(err) { next(err) }
}


const updateTransaction = async (req, res, next) => {
    try{
        const transaction = await Transaction.findById(req.params.id)

        if(!transaction) {
            res.status(404)
            throw new Error ('Transaction was not found')
        }

        Object.assign(transaction, req.body)

        const updated = await transaction.save()

        await calculateBalances(transaction.groupId)

        res.json(updated)
    }
    catch(err) { next(err) }
}

const deleteTransaction = async (req, res, next) => {
    try{
        const transaction = await Transaction.findById(req.params.id)

        if(!transaction) {
            res.status(404)
            throw new Error ('Transaction was not found')
        }

        await transaction.deleteOne()

        await calculateBalances(transaction.groupId)
        
        res.json({message: "Transaction deleted"})
    }
    catch(err) {
        next(err)
    }
}


module.exports = {
    createTransaction,
    getTransactions,
    getTransactionById,
    updateTransaction,
    deleteTransaction
}