const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({id}, process.env.JWT_SECRET, { expiresIn: '30m' });

const registerUser = async (req, res) => {
    try{
        const { name, email, password } = req.body;
        console.log("Check", User) 
        if(!name || !email || !password) {
            res.status(400)
            throw new Error("Please add all fields")
        }
        console.log("Check1")

        const userExists = await User.findOne({email});
        if(userExists) {
            res.status(400)
            throw new Error('User already exists');
        }
        console.log("Check2")

        const user = await User.create({ name, email, password });
        
        console.log("Check3")

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        })


    }
    catch(err) {
        console.log(err)
      
    }
}


const loginUser = async (req, res, next) => {
    try{
        const { email, password } = req.body;
        if(!email || !password) {
            res.status(400)
            throw new Error("Please add all fields")
        }
        const user = await User.findOne({ email });

        if(user && await user.matchPassword(password)) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            })
        }
        else{
            res.status(401)
            throw new Error("Invalid credentials")
        }
    }
    catch(err) {
        next(err)
    }
}

const getMe = async(req, res, next) => {
    res.status(200).json(req.user)
}

module.exports = { registerUser, loginUser, getMe }