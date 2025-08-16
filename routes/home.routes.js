const express = require('express')
const router = express.Router()


const Firebase = require('../config/firebaseconfig') 
const File = require('../models/files')
const authMiddleware = require('../middlewares/auth')

const upload = require('../config/multerconfig')

// yaha par middleware use kiye h authMiddleware ko jo token ko verify karega phir uske baad hi hum home route ko access kar payenge aur file upload kar payenge
router.get('/home', authMiddleware, async (req,res)=>{

    const userFiles = await File.find({
        user: req.user.id // get files for the authenticated user that is uploaded by the user
    })

    // sendinf files to ejs view for displaying files
    res.render('home', {
        files: userFiles, // pass the files to the home view
    }) 
    
})

// upload.single('file') is used to handle single file uploads
router.post('/upload-file', authMiddleware, upload.single('file'), async (req, res) => {
    // req.file contains the uploaded file information
    // res.send(req.file ? 'File uploaded successfully!' : 'File upload failed.')

    const newFile = new File.create({
        path: req.file.path, // path to the file in Firebase Storage
        originalName: req.file.originalname, // original name of the file
        user: req.user.id // user ID from the authenticated user
    })

    req.json(newFile)
})

router.get('/download/:path', authMiddleware, async (req, res) => {
    const LoggedInUser = req.user.id; 
    const path = req.params.path;

    const File = await  File.findOne({
        user: LoggedInUser,
        path: path
    })

    if (!File) {
        return res.status(404).json({ message: 'File not found' });
    }

    // yeh isliye use karnge kyuki firebase direct use karme nhi deta h 
    // file ko download karne ke liye signed URL generate karna padta h
    const signedUrl = await Firebase.storage().bucket().file(File.path).getSignedUrl({
        // yeh sirf reading ke liye allow karega
        action: 'read',
        expires: Date.now() + 15 * 60 * 1000 // URL valid for 15 minutes
    })

    // signedurl ek array return karega jismei first element signed URL hoga 
    res.redirect(signedUrl[0]); // redirect to the signed URL for downloading the file


})

module.exports = router