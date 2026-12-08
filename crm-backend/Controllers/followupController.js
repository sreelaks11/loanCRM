
const Call = require('../Models/callModel')
const Lead = require('../Models/leadModel')

// Get upcoming and overdue follow-ups
exports.getFollowUps = async (req, res) => {
    try {
        const today = new Date()
        today.setHours(23, 59, 59, 999)

        const filter = {
            callStatus: 'Follow Up',
            followUpDate: { $lte: today }
        }

        if (req.user.role === 'staff') {
            filter.staff = req.user._id
        }

        const followUps = await Call.find(filter)
            .populate('lead', 'customerName phone loanType loanAmount status')
            .populate('staff', 'name email')
            .sort({ followUpDate: 1 })

        res.status(200).json(followUps)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get all future follow-ups
exports.getUpcomingFollowUps = async (req, res) => {
    try {
        const filter = {
            callStatus: 'Follow Up',
            followUpDate: { $gt: new Date() }
        }

        if (req.user.role === 'staff') {
            filter.staff = req.user._id
        }

        const followUps = await Call.find(filter)
            .populate('lead', 'customerName phone loanType loanAmount status')
            .populate('staff', 'name email')
            .sort({ followUpDate: 1 })

        res.status(200).json(followUps)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
