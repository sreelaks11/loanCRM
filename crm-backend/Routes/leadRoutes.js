
const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')

const {
    createLead,
    getAllLeads,
    assignLead,
    getMyLeads,
    updateLeadStatus,
    deleteLead,
    bulkUploadLeads,
    distributeLeads
} = require('../Controllers/leadController')

const { verifyToken, adminOnly, staffOnly } = require('../Middleware/authMiddleware')

const csvUpload = multer({
    dest: 'uploads/',
    fileFilter: (req, file, cb) => {
        if (path.extname(file.originalname).toLowerCase() === '.csv') {
            cb(null, true)
        } else {
            cb(new Error('Only CSV files are allowed'))
        }
    },
    limits: { fileSize: 5 * 1024 * 1024 }
})

// Admin routes
router.post('/', verifyToken, adminOnly, createLead)
router.get('/', verifyToken, adminOnly, getAllLeads)
router.post('/bulk-upload', verifyToken, adminOnly, csvUpload.single('file'), bulkUploadLeads)
router.put('/assign/:id', verifyToken, adminOnly, assignLead)
router.delete('/:id', verifyToken, adminOnly, deleteLead)
router.post('/distribute', verifyToken, adminOnly, distributeLeads)

// Staff routes
router.get('/my-leads', verifyToken, staffOnly, getMyLeads)
router.put('/update-status/:id', verifyToken, staffOnly, updateLeadStatus)

module.exports = router
