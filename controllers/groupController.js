const Group = require('../models/Group');

const createGroup = async (req, res, next) => {
    try{
        const { name, members } = req.body;

        const group = await Group.create({
            name,
            members: [...members, req.user._id],
            createdBy: req.user._id
        })

        res.status(201).json(group);
    }
    catch(err) {
        next(err)
    }
}


// get all group for user
const getGroups = async (req, res, next) => {
    try{
        const groups = await Group.find({
            members: req.user._id
        }).populate('members', 'name email');

        res.json(groups)
    }
    catch(err) { next(err) }
}



const getGroupById = async (req, res, next) => {
    try{
        const group = await Group.findById(req.params.id).populate('members', 'name email');

        if(!group) {
            res.status(404)
            throw new Error (
                'Group not found'
            )
        }

        res.json(group);
    }
    catch(err) { next(err) }
}



const updateGroup = async (req, res, next) => {
    try{
        const group = await Group.findById(req.params.id);

        if(!group){
            res.status(404)
            throw new Error ('Group not found')
        }

        group.name = req.body.name || group.name;

        const updated = await group.save();
        res.json(updated)
    }
    catch(err) { next(err) } 
}

const deleteGroup = async (req ,res) => {
    try{
        const group = await Group.findById(req.params.id);
        if(!group) {
            res.status(404)
            throw new Error('Group not found');
        }

        await group.deleteOne();
        res.json({message: 'Group removed'})

    }
    catch(err) {
        next(err)
    }
}

module.exports = {
    createGroup,
    getGroups,
    getGroupById,
    updateGroup,
    deleteGroup
}