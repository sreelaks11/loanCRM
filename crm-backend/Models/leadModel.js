
const mongoose = require('mongoose')

const leadSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    email: {
        type: String,
        lowercase: true
    },

    address: {
        type: String
    },

    loanType: {
        type: String,
        enum: [
            'Personal Loan',
            'Home Loan',
            'Vehicle Loan',
            'Business Loan',
            'Education Loan',
            'Other'
        ],
        required: true
    },

    loanAmount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: [
            'New',
            'Assigned',
            'Interested',
            'Not Interested',
            'Follow Up',
            'Documents Pending',
            'Documents Verified',
            'Applied',
            'Approved',
            'Rejected',
            'Disbursed'
        ],
        default: 'New'
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },

    remarks: {
        type: String,
        default: ''
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

}, { timestamps: true })

const Lead = mongoose.model('Lead', leadSchema)

module.exports = Lead
