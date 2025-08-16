const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized access' });
    }

    try {
        // yaha par woh token ko verify kar rahe hain jo token store hua hai cookies mei
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        // agar token valid hai to user ki information ko yani ke username, id, email ko request mei store kar rahe hain
        req.user = decode; // user ki information ko request mei store kar rahe hain

        return next()
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized access' });
    }

}

module.exports = auth;