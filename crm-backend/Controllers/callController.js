
const Call = require('../Models/callModel')
const Lead = require('../Models/leadModel')
const User = require('../Models/userModel')

// RECORD CALL (STAFF)
exports.recordCall = async (req, res) => {
    try {
        const { leadId, callStatus, remarks, followUpDate } = req.body

        const lead = await Lead.findOne({
            _id: leadId,
            assignedTo: req.user._id
        })

        if (!lead) {
            return res.status(404).json({
                message: 'Assigned lead not found'
            })
        }

        if (callStatus === 'Follow Up' && !followUpDate) {
            return res.status(400).json({
                message: 'Follow-up date is required'
            })
        }

        const call = await Call.create({
            lead: leadId,
            staff: req.user._id,
            callStatus,
            remarks,
            followUpDate: followUpDate || null
        })

        const statusMap = {
            'Interested': 'Interested',
            'Not Interested': 'Not Interested',
            'Follow Up': 'Follow Up'
        }

        if (statusMap[callStatus]) {
            lead.status = statusMap[callStatus]
        }

        if (remarks) {
            lead.remarks = remarks
        }

        await lead.save()

        res.status(201).json({
            message: 'Call recorded successfully',
            call
        })

    } catch (error) {
        res.status(500).json({
            message: 'Call recording failed',
            error: error.message
        })
    }
}

// GET TODAY'S CALL COUNT (STAFF)
exports.getDailyPerformance = async (req, res) => {
    try {
        const start = new Date()
        start.setHours(0, 0, 0, 0)

        const end = new Date()
        end.setHours(23, 59, 59, 999)

        const calls = await Call.countDocuments({
            staff: req.user._id,
            callDate: { $gte: start, $lte: end }
        })

        const target = req.user.dailyTarget || 100

        res.status(200).json({
            dailyTarget: target,
            completedCalls: calls,
            remainingCalls: Math.max(target - calls, 0),
            percentage: Math.min(
                Math.round((calls / target) * 100),
                100
            )
        })

    } catch (error) {
        res.status(500).json({
            message: 'Performance fetch failed',
            error: error.message
        })
    }
}

// GET MY CALL HISTORY (STAFF)
exports.getMyCalls = async (req, res) => {
    try {
        const calls = await Call.find({
            staff: req.user._id
        })
            .populate('lead', 'customerName phone loanType')
            .sort({ callDate: -1 })

        res.status(200).json({
            count: calls.length,
            calls
        })

    } catch (error) {
        res.status(500).json({
            message: 'Call history fetch failed',
            error: error.message
        })
    }
}

// GET ALL STAFF PERFORMANCE (ADMIN)
exports.getAllStaffPerformance = async (req, res) => {
    try {
        const start = new Date()
        start.setHours(0, 0, 0, 0)

        const end = new Date()
        end.setHours(23, 59, 59, 999)

        const staffMembers = await User.find({
            role: 'staff'
        }).select('name email phone dailyTarget isActive')

        const performance = await Promise.all(
            staffMembers.map(async (staff) => {
                const calls = await Call.find({
                    staff: staff._id,
                    callDate: { $gte: start, $lte: end }
                })

                const totalCalls = calls.length
                const target = staff.dailyTarget || 100

                return {
                    employeeId: staff._id,
                    name: staff.name,
                    email: staff.email,
                    phone: staff.phone,
                    isActive: staff.isActive,
                    dailyTarget: target,
                    completedCalls: totalCalls,
                    remainingCalls: Math.max(target - totalCalls, 0),
                    percentage: Math.min(
                        Math.round((totalCalls / target) * 100),
                        100
                    ),
                    connectedCalls: calls.filter(call =>
                        ['Connected', 'Interested', 'Not Interested', 'Follow Up'].includes(call.callStatus)
                    ).length,
                    notConnectedCalls: calls.filter(call =>
                        call.callStatus === 'Not Connected'
                    ).length,
                    interestedCalls: calls.filter(call =>
                        call.callStatus === 'Interested'
                    ).length,
                    followUpCalls: calls.filter(call =>
                        call.callStatus === 'Follow Up'
                    ).length
                }
            })
        )

        res.status(200).json({
            date: start,
            totalStaff: performance.length,
            totalCalls: performance.reduce(
                (sum, staff) => sum + staff.completedCalls, 0
            ),
            performance
        })

    } catch (error) {
        res.status(500).json({
            message: 'Staff performance fetch failed',
            error: error.message
        })
    }
}
