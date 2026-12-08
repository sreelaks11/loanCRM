
const mongoose = require('mongoose')

const bankSchema = new mongoose.Schema({
    bankName: {
        type: String,
        required: true,
        trim: true
    },
    schemes: [{
        schemeName: {
            type: String,
            required: true
        },
        interestRate: {
            type: Number,
            default: 0
        },
        description: {
            type: String,
            default: ''
        },
        isActive: {
            type: Boolean,
            default: true
        }
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Bank', bankSchema)
