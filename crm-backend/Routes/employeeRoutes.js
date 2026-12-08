
const express = require('express')
const router = express.Router()

const {
    getEmployees,
    createEmployee,
    updateEmployee,
    toggleEmployeeStatus,
    updateDailyTarget
} = require('../Controllers/employeeController')

const { verifyToken, adminOnly } = require('../Middleware/authMiddleware')

router.get('/', verifyToken, adminOnly, getEmployees)
router.post('/', verifyToken, adminOnly, createEmployee)
router.put('/:id', verifyToken, adminOnly, updateEmployee)
router.put('/toggle-status/:id', verifyToken, adminOnly, toggleEmployeeStatus)
router.put('/target/:id', verifyToken, adminOnly, updateDailyTarget)

module.exports = router
