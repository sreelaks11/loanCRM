
const express = require('express')
const router = express.Router()

const {
    createLoan,
    getLoans,
    getMyLoans,
    updateLoanStatus
} = require('../Controllers/loanController')

const {
    verifyToken,
    adminOnly,
    staffOnly
} = require('../Middleware/authMiddleware')

// ADMIN
router.post('/', verifyToken, adminOnly, createLoan)
router.get('/', verifyToken, adminOnly, getLoans)
router.put('/:id', verifyToken, adminOnly, updateLoanStatus)

// STAFF
router.get('/my-loans', verifyToken, staffOnly, getMyLoans)

module.exports = router
