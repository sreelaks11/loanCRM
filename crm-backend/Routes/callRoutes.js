
const express = require('express')
const router = express.Router()

const {
    recordCall,
    getDailyPerformance,
    getMyCalls,
    getAllStaffPerformance
} = require('../Controllers/callController')

const {
    verifyToken,
    staffOnly,
    adminOnly
} = require('../Middleware/authMiddleware')

// RECORD CALL (STAFF)
router.post('/record', verifyToken, staffOnly, recordCall)

// DAILY PERFORMANCE (STAFF)
router.get('/performance', verifyToken, staffOnly, getDailyPerformance)

// CALL HISTORY (STAFF)
router.get('/history', verifyToken, staffOnly, getMyCalls)

// ALL STAFF PERFORMANCE (ADMIN)
router.get('/admin/performance', verifyToken, adminOnly, getAllStaffPerformance)

module.exports = router
