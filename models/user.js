const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: [5, 'Username must be at least 5 characters long'],
        unique: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        minlength: [13, 'Email must be at least 13 characters long'],
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: [5, 'Password must be at least 5 characters long'],
        unique: true
    }
})

const userModel = mongoose.model('user', userSchema)

module.exports = userModel