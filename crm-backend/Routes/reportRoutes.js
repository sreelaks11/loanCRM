
const express = require('express')
const router = express.Router()

const { getPerformanceReport } = require('../Controllers/reportController')
const { verifyToken, adminOnly } = require('../Middleware/authMiddleware')

router.get('/performance', verifyToken, adminOnly, getPerformanceReport)

module.exports = router
