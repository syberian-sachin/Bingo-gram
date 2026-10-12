const jwt = require('jsonwebtoken')

async function identifyUser(req, res, next) {
    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: "Unauthorized access, Token is required to get post details"
        })
    }

    let decodedToken = null;

    try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    req.user = decodedToken
    next()

}



module.exports = identifyUser