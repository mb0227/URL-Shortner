const User = require("../models/user")
const { v4: uuidv4 } = require('uuid');
const { setUser, getUser } = require("../services/auth")

async function signUp(req, res){
    const body = req.body

    if(!body.username || !body.password){
        return res.json( {error: "username and password are required"} )
    }

    const savedUser = await User.create( {
        username: body.username,
        password: body.password,
        role: body.role,
    } )

    return res.redirect("/api/auth/signIn")
}

async function signIn(req, res){
    const body = req.body
    
    if(!body.username || !body.password){
        return res.json( {error: "username and password are required"} )
    }

    const user = await User.findOne( {
        username: body.username,
        password: body.password
    } )
    
    if(!user) return res.render("signIn", { error: "invalid credentitals" } )   

    const token = setUser(user)
    res.cookie("uid", token)
    return res.redirect("/")
}

module.exports = { signUp, signIn }