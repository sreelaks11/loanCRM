
const Document = require('../Models/documentModel')
const Lead = require('../Models/leadModel')

// Upload document
exports.uploadDocument = async (req, res) => {
    try {
        const { leadId, documentType } = req.body

        if (!leadId || !documentType || !req.file) {
            return res.status(400).json({
                message: 'Lead, document type and file are required'
            })
        }

        const lead = await Lead.findById(leadId)

        if (!lead) {
            return res.status(404).json({ message: 'Lead not found' })
        }

        if (
            req.user.role === 'staff' &&
            String(lead.assignedTo) !== String(req.user._id)
        ) {
            return res.status(403).json({ message: 'Not your assigned lead' })
        }

        const document = await Document.create({
            lead: leadId,
            uploadedBy: req.user._id,
            documentType,
            fileName: req.file.originalname,
            filePath: req.file.path
        })

        res.status(201).json({
            message: 'Document uploaded successfully',
            document
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get documents
exports.getDocuments = async (req, res) => {
    try {
        const filter = {}

        if (req.user.role === 'staff') {
            const leads = await Lead.find({
                assignedTo: req.user._id
            }).select('_id')

            filter.lead = { $in: leads.map(lead => lead._id) }
        }

        if (req.query.leadId) {
            filter.lead = req.query.leadId
        }

        const documents = await Document.find(filter)
            .populate('lead', 'customerName phone')
            .populate('uploadedBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json(documents)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Verify or reject document (Admin)
exports.verifyDocument = async (req, res) => {
    try {
        const { status, remarks } = req.body

        if (!['Verified', 'Rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid document status' })
        }

        const document = await Document.findByIdAndUpdate(
            req.params.id,
            { status, remarks },
            { new: true, runValidators: true }
        )

        if (!document) {
            return res.status(404).json({ message: 'Document not found' })
        }

        res.status(200).json({
            message: 'Document status updated',
            document
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
