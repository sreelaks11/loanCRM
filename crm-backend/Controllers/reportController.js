
const Call = require('../Models/callModel')
const User = require('../Models/userModel')

exports.getPerformanceReport = async (req, res) => {
    try {
        const staff = await User.find({ role: 'staff' })
            .select('name email dailyTarget isActive')

        const report = await Promise.all(
            staff.map(async (employee) => {
                const totalCalls = await Call.countDocuments({
                    staff: employee._id
                })

                const todayStart = new Date()
                todayStart.setHours(0, 0, 0, 0)

                const todayCalls = await Call.countDocuments({
                    staff: employee._id,
                    callDate: { $gte: todayStart }
                })

                return {
                    employee,
                    totalCalls,
                    todayCalls,
                    remainingCalls: Math.max(
                        employee.dailyTarget - todayCalls, 0
                    )
                }
            })
        )

        res.status(200).json(report)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
