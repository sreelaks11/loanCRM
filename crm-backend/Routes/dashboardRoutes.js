
const express = require('express')
const router = express.Router()

const { getDashboardStats } = require('../Controllers/dashboardController')
const { verifyToken, adminOnly } = require('../Middleware/authMiddleware')

router.get('/stats', verifyToken, adminOnly, getDashboardStats)

module.exports = router
