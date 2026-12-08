
const User = require('../Models/userModel')
const bcrypt = require('bcryptjs')

// Get all staff
exports.getEmployees = async (req, res) => {
    try {
        const employees = await User.find({ role: 'staff' }).select('-password')
        res.status(200).json(employees)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Create staff
exports.createEmployee = async (req, res) => {
    try {
        const { name, email, password, phone, dailyTarget } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' })
        }

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(409).json({ message: 'Email already exists' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const employee = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            dailyTarget: dailyTarget || 100,
            role: 'staff'
        })

        res.status(201).json({
            message: 'Employee created successfully',
            employee: {
                id: employee._id,
                name: employee.name,
                email: employee.email,
                phone: employee.phone,
                role: employee.role,
                dailyTarget: employee.dailyTarget
            }
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Update employee
exports.updateEmployee = async (req, res) => {
    try {
        const employee = await User.findOneAndUpdate(
            { _id: req.params.id, role: 'staff' },
            req.body,
            { new: true, runValidators: true }
        ).select('-password')

        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' })
        }

        res.status(200).json({
            message: 'Employee updated successfully',
            employee
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Activate / Deactivate employee
exports.toggleEmployeeStatus = async (req, res) => {
    try {
        const employee = await User.findOne({
            _id: req.params.id,
            role: 'staff'
        })

        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' })
        }

        employee.isActive = !employee.isActive
        await employee.save()

        res.status(200).json({
            message: employee.isActive ? 'Employee activated' : 'Employee deactivated',
            isActive: employee.isActive
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


exports.updateDailyTarget = async (req, res) => {
    try {
        const { dailyTarget } = req.body

        if (!Number.isInteger(Number(dailyTarget)) || Number(dailyTarget) <= 0) {
            return res.status(400).json({
                message: 'Enter a valid daily target'
            })
        }

        const employee = await User.findOneAndUpdate(
            { _id: req.params.id, role: 'staff' },
            { dailyTarget: Number(dailyTarget) },
            { new: true, runValidators: true }
        ).select('-password')

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            })
        }

        res.status(200).json({
            message: 'Daily target updated successfully',
            employee
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
