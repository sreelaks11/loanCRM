
const express = require('express')
const router = express.Router()

const { createAdmin } = require('../Controllers/adminController')

router.post('/create-first-admin', createAdmin)

module.exports = router
