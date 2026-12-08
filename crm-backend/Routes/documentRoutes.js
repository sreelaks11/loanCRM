
const express = require('express')
const router = express.Router()

const {
    uploadDocument,
    getDocuments,
    verifyDocument
} = require('../Controllers/documentController')

const { verifyToken, adminOnly } = require('../Middleware/authMiddleware')
const upload = require('../Middleware/uploadMiddleware')

router.post('/upload', verifyToken, upload.single('document'), uploadDocument)
router.get('/', verifyToken, getDocuments)
router.put('/verify/:id', verifyToken, adminOnly, verifyDocument)

module.exports = router
