// yaha par har routes create karenge particular ke liye users, and other things
// sabse pehle express require karenge phir router ko use karenge using router() method
const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken') // for authentication
const bcrypt = require('bcrypt') //for hashing passwords 

const { body, validationResult } = require('express-validator')

const userModel = require('../models/user')


// yaha par hum user ko register karenge
router.get('/register', (req, res) => {
    res.render('register')
})

router.post('/register',
    // yeh 3 cheez express-validator se aati h jismei humlog user ko validate based on conditions
    // this is nothing but the middleware
    body('email').trim().isEmail(),
    body('password').trim().isLength({ min: 5 }),
    body('username').trim().isLength({ min: 5 }),
    async (req, res) => {

        // usko validation condn define karne ke baad usko verify kareneg aise aur res mei error bhejenge agar hue toh
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            res.status(400).json({
                errors: errors.array(),
                message: "invalid data"
            })
        }

        const { username, email, password } = req.body

        // hamare input pswrd ko hash karenge
        // yaha pe woh hash() method use karenge jo do input lega first is the password and second is the salt rounds yani ke kitni baar hash karna hai
        const hashpswrd = await bcrypt.hash(password, 10)

        const newUser = await userModel.create({
            username: username,
            email: email,
            password: hashpswrd
        })

        console.log(newUser)

        res.json(newUser)
    })

router.get('/login', (req, res) => {
    res.render('login')
})

router.post('/login',
    body('username').trim().isLength({ min: 5 }),
    body('password').trim().isLength({ min: 5 }),
    async (req, res) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
                message: "invalid data"
            })
        }

        const { username, password } = req.body

        const user = await userModel.findOne({ username: username })

        if (!user) {
            return res.status(400).json({
                message: "username or password is incorrect"
            })
        }

        // yaha par hum compare karenge user ke password ko jo database mei h aur jo user ne input kiya h
        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                message: "username or password is incorrect"
            })
        }

        // agar sab kuch sahi h toh hum token generate karenge using jwt for user aur yehi token hum authenticate karne ke liye use karenge
        // .sign() method se token generate karte h jo do input lega first is the payload yani ke user ki details aur second is the secret key jo hum .env file mei store karenge
        const token = jwt.sign({
            id: user._id,
            username: user.username,
            email: user.email
        },
            process.env.JWT_SECRET_KEY)

        // abhi hum token ko frontend mei bhejenge using cookies to store tokens
        // yeh tokens cookie mei store hote h jisse ke user authenticate hojata h aur jo bhi req aati h browser se , woh req yeh token solve karta h
        // yaha pe .cookie() method do input lega first is the name of the cookie and second is the value of the cookie
        res.cookie('token', token)

        res.render('home')
    }
)


// it is imp to exports
module.exports = router