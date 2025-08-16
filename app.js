const express = require('express')
const app = express()
const dotenv = require('dotenv')
// yeh humlog use karte h token ko store karne ke liye cookies mei
const cookieParser = require('cookie-parser')
app.use(cookieParser())

dotenv.config() // to use .env file contents

const connectDB = require('./config/db')
connectDB() // connect to the database
const userRoute = require('./routes/user.routes')
const homeRoute = require('./routes/home.routes')

app.set('view engine', 'ejs')

app.use(express.json())
app.use(express.urlencoded({extended : true}))

// yaha par hum app.get() nhi use karenge kyuki particular routes craete karte h
// toh phir usko pehle import karenge aur phir usko direct use karenge 
// toh hum /user/test route pe dekhenge apna output aur yaha par /test woh userroutes ki file se /user pe attach honga aur phir pora /user/test output honga
app.use('/user', userRoute)
// yaha par hum direct / route pe homeRoute ko use karenge usse pehle kuch nahi likhna padega
// yaha par yeh bolta h ke / par kuch nhi h toh phir direct usmei direct homeRoute use hoga mtlb ke /home
app.use('/', homeRoute)

app.listen(3000, ()=> {
    console.log("server running on port 3000")
})