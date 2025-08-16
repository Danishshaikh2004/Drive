const mongoose = require('mongoose')

// production mei database banane ke liye hum ek function banayenge aur uri ko import karenge dusri file se .env
function connectDB() {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("Database connected successfully")
    })
}

module.exports = connectDB