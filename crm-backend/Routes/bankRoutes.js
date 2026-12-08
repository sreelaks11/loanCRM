
const express = require('express')
const router = express.Router()

const {
    createBank,
    getBanks,
    addScheme,
    toggleBankStatus
} = require('../Controllers/bankController')

const { verifyToken, adminOnly } = require('../Middleware/authMiddleware')

router.post('/', verifyToken, adminOnly, createBank)
router.get('/', verifyToken, adminOnly, getBanks)
router.post('/:id/schemes', verifyToken, adminOnly, addScheme)
router.put('/:id/toggle-status', verifyToken, adminOnly, toggleBankStatus)

module.exports = router
