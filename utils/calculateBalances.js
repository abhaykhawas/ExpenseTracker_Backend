const Transaction = require('../models/Transaction')
const Balance = require('../models/Balance')

const calculateBalances = async (groupId) => {
    const transaction = await Transaction.find({ groupId });

    const balanceMap = {}

    transaction.forEach(tx => {
        const splitAmount = tx.amount / tx.splitWith.length

        tx.splitWith.forEach(user => {
            if(!balanceMap[user]) balanceMap[user] = 0;
            if(!balanceMap[tx.paidBy]) balanceMap[tx.paidBy] = 0;

            balanceMap[user] -= splitAmount;
            balanceMap[tx.paidBy]  += splitAmount
        })
    })

    // save balances
    for (const userId in balanceMap) {
        await Balance.findOneAndUpdate(
            { userId, groupId },
            { balance: balanceMap[userId] },
            { upsert: true, new: true }
        )
    }
}

module.exports = calculateBalances