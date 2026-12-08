
const express = require('express')
const router = express.Router()

const {
    getFollowUps,
    getUpcomingFollowUps
} = require('../Controllers/followupController')

const { verifyToken } = require('../Middleware/authMiddleware')

router.get('/', verifyToken, getFollowUps)
router.get('/upcoming', verifyToken, getUpcomingFollowUps)

module.exports = router
