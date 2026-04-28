const Balance = require('../models/Balance');

const getBalances = async(req, res, next) => {
    try{
        const filter = {}
        if(req.query.groupId) filter.groupId = req.query.groupId
        else filter.userId = req.user._id

        const balances = await Balance.find(filter)
            .populate('userId', 'name email')

        res.json(balances)
    }
    catch(err) { next(err) }
}

const settleBalance = async (req, res, next) => {
    try{
        const { toUser, amount, groupId } = req.body

        const payer = req.user._id

        await Balance.updateOne(
            { userId: payer, groupId },
            { $inc: {balance: amount} }
        )

        await Balance.updateOne(
            {userId : toUser, groupId},
            { $inc: {balance: -amount} }
        )

        res.json({message: 'Settlement recorded'})
    }
    catch(err) {
        next(err)
    }
}



module.exports = { getBalances, settleBalance }