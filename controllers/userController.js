const User = require('../models/User');

const getUserById = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.id).select('-password');
        if(!user) {
            res.status(404)
            throw new Error("User not found")
        }

        res.json(user)
    }
    catch(err) {
        next(err)
    }
}


const searchUsers = async (req, res, next) => {
    try{
        const keyword = req.query.search 
            ? {
                $or : [
                    {name: { $regex: req.query.search, $options: 'i' }},
                    { email: { $regex: req.query.search, $options: 'i' } }
                ]
            }
            : {};
        
        const users = await User.find(keyword).select('-password');
        res.json(users);

    }
    catch(err) { next(err) }
}
 
module.exports = { getUserById, searchUsers }