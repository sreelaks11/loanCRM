
const Loan = require('../Models/loanModel')
const Lead = require('../Models/leadModel')

// CREATE LOAN (ADMIN)
exports.createLoan = async (req, res) => {
    try {
        const { leadId, bankName, schemeName, loanAmount } = req.body

        if (!leadId || !bankName || !loanAmount) {
            return res.status(400).json({
                message: 'Lead, bank name and loan amount are required'
            })
        }

        const lead = await Lead.findById(leadId)

        if (!lead) {
            return res.status(404).json({
                message: 'Lead not found'
            })
        }

        const loan = await Loan.create({
            lead: leadId,
            bankName,
            schemeName,
            loanAmount,
            createdBy: req.user._id
        })

        res.status(201).json({
            message: 'Loan created successfully',
            loan
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// GET ALL LOANS (ADMIN)
exports.getLoans = async (req, res) => {
    try {
        const loans = await Loan.find()
            .populate('lead', 'customerName phone loanType loanAmount status')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json(loans)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// GET MY LOANS (STAFF)
exports.getMyLoans = async (req, res) => {
    try {
        // Find leads assigned to logged-in staff
        const myLeads = await Lead.find({
            assignedTo: req.user._id
        }).select('_id')

        const leadIds = myLeads.map(lead => lead._id)

        // Find loans connected to those leads
        const loans = await Loan.find({
            lead: { $in: leadIds }
        })
            .populate('lead', 'customerName phone loanType loanAmount status')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({
            count: loans.length,
            loans
        })
    } catch (error) {
        res.status(500).json({
            message: 'My loans fetch failed',
            error: error.message
        })
    }
}


// UPDATE LOAN STATUS (ADMIN)
exports.updateLoanStatus = async (req, res) => {
    try {
        const { status, remarks } = req.body

        const allowedStatuses = [
            'Applied',
            'Processing',
            'Approved',
            'Rejected',
            'Disbursed',
            'Closed'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid loan status'
            })
        }

        const loan = await Loan.findByIdAndUpdate(
            req.params.id,
            { status, remarks },
            { new: true, runValidators: true }
        )

        if (!loan) {
            return res.status(404).json({
                message: 'Loan not found'
            })
        }

        res.status(200).json({
            message: 'Loan updated successfully',
            loan
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
