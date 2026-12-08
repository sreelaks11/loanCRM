
const mongoose = require('mongoose')

const loanSchema = new mongoose.Schema({
    lead: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lead',
        required: true
    },
    bankName: {
        type: String,
        required: true
    },
    schemeName: {
        type: String,
        default: ''
    },
    loanAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Applied', 'Processing', 'Approved', 'Rejected', 'Disbursed', 'Closed'],
        default: 'Applied'
    },
    remarks: {
        type: String,
        default: ''
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Loan', loanSchema)
