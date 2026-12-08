
const Lead = require('../Models/leadModel')
const User = require('../Models/userModel')
const fs = require('fs')
const csv = require('csv-parser')

// Create Lead
exports.createLead = async (req, res) => {
    try {
        const lead = await Lead.create({
            ...req.body,
            createdBy: req.user._id
        })

        res.status(201).json({
            message: 'Lead created successfully',
            lead
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get All Leads (Admin)
exports.getAllLeads = async (req, res) => {
    try {
        const leads = await Lead.find()
            .populate('assignedTo', 'name email phone')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json(leads)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Assign Lead to Staff
exports.assignLead = async (req, res) => {
    try {
        const { employeeId } = req.body

        const employee = await User.findOne({
            _id: employeeId,
            role: 'staff',
            isActive: true
        })

        if (!employee) {
            return res.status(404).json({
                message: 'Active employee not found'
            })
        }

        const lead = await Lead.findByIdAndUpdate(
            req.params.id,
            {
                assignedTo: employeeId,
                status: 'Assigned'
            },
            { new: true, runValidators: true }
        ).populate('assignedTo', 'name email')

        if (!lead) {
            return res.status(404).json({ message: 'Lead not found' })
        }

        res.status(200).json({
            message: 'Lead assigned successfully',
            lead
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get My Assigned Leads (Staff)
exports.getMyLeads = async (req, res) => {
    try {
        const leads = await Lead.find({
            assignedTo: req.user._id
        }).sort({ createdAt: -1 })

        res.status(200).json(leads)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Update Lead Status (Staff)
exports.updateLeadStatus = async (req, res) => {
    try {
        const { status, remarks } = req.body

        const allowedStatuses = [
            'Interested',
            'Not Interested',
            'Follow Up',
            'Documents Pending',
            'Documents Verified',
            'Applied',
            'Approved',
            'Rejected',
            'Disbursed'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid lead status'
            })
        }

        const lead = await Lead.findById(req.params.id)

        if (!lead) {
            return res.status(404).json({ message: 'Lead not found' })
        }

        if (String(lead.assignedTo) !== String(req.user._id)) {
            return res.status(403).json({
                message: 'You are not assigned to this lead'
            })
        }

        lead.status = status

        if (remarks !== undefined) {
            lead.remarks = remarks
        }

        await lead.save()

        res.status(200).json({
            message: 'Lead status updated successfully',
            lead
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Delete Lead (Admin)
exports.deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findByIdAndDelete(req.params.id)

        if (!lead) {
            return res.status(404).json({ message: 'Lead not found' })
        }

        res.status(200).json({
            message: 'Lead deleted successfully'
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Bulk Upload Leads using CSV
exports.bulkUploadLeads = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: 'CSV file is required'
        })
    }

    try {
        const leads = []
        let invalidRows = 0

        await new Promise((resolve, reject) => {
            const stream = fs.createReadStream(req.file.path)

            stream
                .pipe(csv())
                .on('data', (row) => {
                    const customerName = row.customerName?.trim()
                    const phone = row.phone?.trim()
                    const loanType = row.loanType?.trim()
                    const loanAmount = Number(row.loanAmount)

                    const allowedLoanTypes = [
                        'Personal Loan',
                        'Home Loan',
                        'Vehicle Loan',
                        'Business Loan',
                        'Education Loan',
                        'Other'
                    ]

                    if (
                        customerName &&
                        phone &&
                        allowedLoanTypes.includes(loanType) &&
                        Number.isFinite(loanAmount) &&
                        loanAmount > 0
                    ) {
                        leads.push({
                            customerName,
                            phone,
                            email: row.email || '',
                            address: row.address || '',
                            loanType,
                            loanAmount,
                            createdBy: req.user._id
                        })
                    } else {
                        invalidRows++
                    }
                })
                .on('end', resolve)
                .on('error', reject)

            stream.on('error', reject)
        })

        if (leads.length === 0) {
            return res.status(400).json({
                message: 'No valid leads found',
                invalidRows
            })
        }

        const result = await Lead.insertMany(leads)

        res.status(201).json({
            message: 'Bulk upload completed successfully',
            uploaded: result.length,
            invalidRows
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    } finally {
        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path)
        }
    }
}

exports.distributeLeads = async (req, res) => {
    try {
        const employees = await User.find({
            role: 'staff',
            isActive: true
        })

        if (employees.length === 0) {
            return res.status(400).json({
                message: 'No active employees available'
            })
        }

        const leads = await Lead.find({
            $or: [
                { assignedTo: null },
                { assignedTo: { $exists: false } }
            ]
        })

        if (leads.length === 0) {
            return res.status(200).json({
                message: 'No unassigned leads available',
                distributed: 0
            })
        }

        for (let i = 0; i < leads.length; i++) {
            const employee = employees[i % employees.length]

            leads[i].assignedTo = employee._id
            leads[i].status = 'Assigned'

            await leads[i].save()
        }

        res.status(200).json({
            message: 'Leads distributed successfully',
            distributed: leads.length
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
