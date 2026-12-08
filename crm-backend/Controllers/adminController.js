
const User = require('../Models/userModel')
const bcrypt = require('bcryptjs')

// CREATE FIRST ADMIN
exports.createAdmin = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body

        const existingAdmin = await User.findOne({ role: 'admin' })

        if (existingAdmin) {
            return res.status(403).json({
                message: 'Admin account already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const admin = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: 'admin'
        })

        res.status(201).json({
            message: 'Admin created successfully',
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        })

    } catch (error) {
        res.status(500).json({
            message: 'Admin creation failed',
            error: error.message
        })
    }
}
