const { getUser } = require("../services/auth")

async function restrict(req, res, next) {
    const header = req.headers["authorization"]

    if(!header) return res.redirect("/api/auth/signIn")
    
    const token = header.split("Bearer ")[1]
    
    const user = getUser(token)

    if(!user) return res.redirect("/api/auth/signIn")

    req.user = user
    next()
}

module.exports = restrict