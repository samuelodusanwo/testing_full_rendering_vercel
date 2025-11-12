const User = require('../models/user');
const bcrypt = require('bcryptjs');


const getUser = async (req, res) => {
    try {
        const users = await User.find().select('-password').lean();

        res.json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (err) {
        console.log("Error fetching user: ", err)
        res.status(500).json({
            success: false,
            message: "Error fetching users",
            error: err.message
        })
    }
};

const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        // if email already exist
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email already exists",
            });
        };

        const hashPassword = await bcrypt.hash(password, 12)

        // create user
        const user = await User.create({
            name: name.trim(),
            email: email.toLowerCase(),
            password: hashPassword,
        })
        
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user,
        })
    } catch(err) {
        res.status(400).json({
            success: false,
            message: "Error creating user",
            error: err.message,
        })
    }
};

module.exports = { getUser, createUser };