
const cors = require('cors')
require('dotenv').config()
require('./Config/db')

const express = require('express')
const server = express()

server.use(cors())
server.use(express.json())
server.use('/api/auth', require('./Routes/authRoutes'))
server.use('/api/admin', require('./Routes/adminRoutes'))
server.use('/api/leads', require('./Routes/leadRoutes'))
server.use('/api/calls', require('./Routes/callRoutes'))
server.use('/api/employees', require('./Routes/employeeRoutes'))
server.use('/uploads', express.static('uploads'))
server.use('/api/documents', require('./Routes/documentRoutes'))
server.use('/api/loans', require('./Routes/loanRoutes'))
server.use('/api/banks', require('./Routes/bankRoutes'))
server.use('/api/dashboard', require('./Routes/dashboardRoutes'))
server.use('/api/followups', require('./Routes/followupRoutes'))
server.use('/api/reports', require('./Routes/reportRoutes'))

// HOME
server.get('/', (req, res) => {
    res.send("Welcome to LoanCRM Backend")
})

// SERVER
const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
    console.log(`LoanCRM Server running on port ${PORT}`)
})
