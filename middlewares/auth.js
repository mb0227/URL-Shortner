const { getUser } = require("../services/auth")

async function restrict(req, res, next) {
    const uid = req.cookies?.uid

    if(!uid) return res.render("signIn", { error: "log in to access service" } )
    
    const user = getUser(uid)

    if(!user) return res.render("signIn", { error: "user does not exist" } )

    req.user = user
    next()
}

module.exports = restrict