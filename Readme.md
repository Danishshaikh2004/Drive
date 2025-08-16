 # Points to remember :

<!-- yaha project mei hum drive clone bana rhe h  -->

 1. sabse pehle hum nodejs ko install karenge `npm init -y`
 2. uske baad express aur ejs install kareneg `npm i express ejs`
 3. phir `app.js` file banayenge usmei setup karenge aur ejs bhi setup karenge
 4. phir abhi user ko authenticate karne ke liye hum `JWT - jsonwebtoken` use karenge
 5. aur pura code kabhi bhi app.js yani ke ek hi file mei nhi rakhna h
 6. abhi particular ke liye routes folder bana kar usmei routes karenge `routes/user.routes.js`
 7. abhi hum frontend ke style ke liye `tailwind css` and `flowbite` use karenge 
 8. flowbite ek aisa framework h jisse help hoti h direct bootstrap jaisa
 9. use express validator to check whther the entered data is correct or not using `npm i express-validator`
 10. Production mei database connect karne ke liye jo bhi security detail hoti h usko hum `.env` file mei rakhte h jaise ki `MONGO_URI`
 11. `.env` file ke contents ko apni file mei use karne ke liye humko `npm i dotenv` karna honga aur isko hum `app.js` mei import karenge aur phir kahi par bhi usko use kar sakte h
 12. Production mei jab hum particular models banate h toh usmei schema defination ke time sirf type nhi dena like `username : String` uske jagah aisa dena h `username: {
        type: String,
        required: true,
        trim: true,
        minlength: [5, 'Username must be at least 5 characters long'],
        unique: true
    }`
 13. Data ko secure rakhne ke liye yani password kabhi show na ho exact uske liye hum password ka hash karte h jiske liye hum ek package use karenge `npm i bcrypt`  
 14. tokens generate hote h JWT se lekin usko store karne ke liye hum cookies ka use karte h jiske liye humko install karna honga `npm i cookie-parser` 
 15. yeh tokens cookie mei store hote h jisse ke user authenticate hojata h aur jo bhi req aati h browser se , woh req yeh token solve karta h
 16. abhi hu firebase use karnege files ko store karne ke liye uske liye `npm i firebase-admin` joo firebase ko server se connect karnega
 17. abhi `firebaseconfig.js` file banaege in config folder
 18. abhi humko `multer` aur `multer-firebase-stoarge` install karna honga kyuki woh pehle multer file ko frontend se server pe layenga and multer-firebase-storage file ko firebase pe storage ke liye leke aayenga
 19. Data ko backend se frontend mei ejs use karke show karte h example syntax`<% nameofjobhiaarah %>` aur value assign karne ke liye `<% files.originalValue %>` jo ke files ka naam print karemga