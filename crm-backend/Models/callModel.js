
const mongoose = require('mongoose')

const callSchema = new mongoose.Schema({

    lead: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lead',
        required: true
    },

    staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    callStatus: {
        type: String,
        enum: [
            'Connected',
            'Not Connected',
            'Interested',
            'Not Interested',
            'Follow Up'
        ],
        required: true
    },

    remarks: {
        type: String,
        default: ''
    },

    followUpDate: {
        type: Date,
        default: null
    },

    callDate: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true })

const Call = mongoose.model('Call', callSchema)

module.exports = Call
