const Category = require('../models/Category');

const getCategories = async (req, res, next) => {
    try{
        const categories = await Category.find({
            $or: [{userId: null}, {userId: req.user._id}]
        })

        res.json({categories})
    }
    catch(err) {
        next(err)
    }
}

const createCategory = async (req, res, next) => {
    try{
        const category = await Category.create({
            name: req.body.name,
            userId: req.user._id
        })

        res.status(201).json(category)
    }
    catch(err) { next(err) }
} 

const updateCategory = async (req, res, next) => {
    try{
        const category = await Category.findById(req.params.id);

        if(!category) {
            res.status(404)
            throw new Error('Category not found')
        }

        category.name = req.body.name || category.name

        const updated = await category.save();

        res.json(updated)
    }
    catch(err) { next(err) }
}

const deleteCategory = async (req, res, next) => {
    try{
        const category = await Category.findById(req.params.id);

        if(!category) {
            res.status(404)
            throw new Error('Category not found')
        }

        await category.deleteOne();
        res.json({message: 'Category removed'})
    }
    catch(err) { next(err) }
}

module.exports = {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
}