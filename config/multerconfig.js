// isse hamare files jo frontend se aayi h woh local disk pe store ho jayengi 
const multer = require('multer')
// yeh files ko locally ki jagah firebase storage mei store karega
const firebaseStorage = require('multer-firebase-storage')
// firebase config ko import karenge kyuki firebase storage mei store karna hai
const firebaseConfig = require('./firebaseconfig')

const serviceAccount = require('../drive-db-5c343-firebase-adminsdk-fbsvc-ed6b0e826f.json');

const storage = firebaseStorage({
    credentials: firebaseConfig.credential.cert(serviceAccount),
    bucketName : process.env.FIREBASE_STORAGE_BUCKET,
    // yaha par har file ka naam unique hona chahiye to avoid overwriting
    unique: true,

})

// yeh direct firebase storage mei store karega
const upload = multer({
    storage: storage
})

module.exports = upload; 