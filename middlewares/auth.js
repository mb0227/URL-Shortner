const { getUser } = require("../services/auth")

async function restrict(req, res, next) {
    const uid = req.cookies?.uid

    if(!uid) return res.redirect("/api/auth/signIn")
    
    const user = getUser(uid)

    if(!user) return res.redirect("/api/auth/signIn")

    req.user = user
    next()
}

module.exports = restrict