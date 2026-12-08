
const Lead = require('../Models/leadModel')
const User = require('../Models/userModel')
const Call = require('../Models/callModel')
const Loan = require('../Models/loanModel')

exports.getDashboardStats = async (req, res) => {
    try {
        const start = new Date()
        start.setHours(0, 0, 0, 0)

        const end = new Date()
        end.setHours(23, 59, 59, 999)

        const [
            totalLeads,
            totalStaff,
            activeStaff,
            todayCalls,
            totalLoans,
            approvedLoans,
            pendingLeads
        ] = await Promise.all([
            Lead.countDocuments(),
            User.countDocuments({ role: 'staff' }),
            User.countDocuments({ role: 'staff', isActive: true }),
            Call.countDocuments({
                callDate: { $gte: start, $lte: end }
            }),
            Loan.countDocuments(),
            Loan.countDocuments({ status: 'Approved' }),
            Lead.countDocuments({
                status: { $in: ['New', 'Assigned', 'Follow Up', 'Documents Pending'] }
            })
        ])

        res.status(200).json({
            totalLeads,
            totalStaff,
            activeStaff,
            todayCalls,
            totalLoans,
            approvedLoans,
            pendingLeads
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
