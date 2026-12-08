
const mongoose = require('mongoose')

const connectionString = process.env.MONGO_URI

mongoose.connect(connectionString)
.then(() => {
    console.log("MongoDB connected successfully")
})
.catch((err) => {
    console.log("MongoDB connection error:", err)
})
