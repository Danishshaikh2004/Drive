const Firebase = require('firebase-admin');

// yaha par ek variables mei hum apne firebase ki service account key ko import karenge jo ke humne firebase console se download ki thi
const serviceAccount = require('../drive-db-5c343-firebase-adminsdk-fbsvc-ed6b0e826f.json');

const firebase = Firebase.initializeApp({
    // isse id se firebase ko initialize karenge
    credential: Firebase.credential.cert(serviceAccount),
    // yaha par hum apne firebase storage bucket ka naam denge
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET 
}) 

module.exports = Firebase;