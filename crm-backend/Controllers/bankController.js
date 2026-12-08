
const Bank = require('../Models/bankModel')

// Add bank
exports.createBank = async (req, res) => {
    try {
        const { bankName, schemes } = req.body

        if (!bankName) {
            return res.status(400).json({ message: 'Bank name is required' })
        }

        const bank = await Bank.create({
            bankName,
            schemes: schemes || []
        })

        res.status(201).json({
            message: 'Bank added successfully',
            bank
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get all banks
exports.getBanks = async (req, res) => {
    try {
        const banks = await Bank.find().sort({ createdAt: -1 })
        res.status(200).json(banks)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Add scheme to bank
exports.addScheme = async (req, res) => {
    try {
        const { schemeName, interestRate, description } = req.body

        if (!schemeName) {
            return res.status(400).json({ message: 'Scheme name is required' })
        }

        const bank = await Bank.findById(req.params.id)

        if (!bank) {
            return res.status(404).json({ message: 'Bank not found' })
        }

        bank.schemes.push({
            schemeName,
            interestRate: interestRate || 0,
            description
        })

        await bank.save()

        res.status(200).json({
            message: 'Scheme added successfully',
            bank
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Update bank status
exports.toggleBankStatus = async (req, res) => {
    try {
        const bank = await Bank.findById(req.params.id)

        if (!bank) {
            return res.status(404).json({ message: 'Bank not found' })
        }

        bank.isActive = !bank.isActive
        await bank.save()

        res.status(200).json({
            message: 'Bank status updated',
            bank
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
