const User = require("../models/user")
const { v4: uuidv4 } = require('uuid');

async function signUp(req, res){
    const body = req.body

    if(!body.username || !body.password){
        return res.json( {error: "username and password are required"} )
    }

    const savedUser = await User.create( {
        username: body.username,
        password: body.password
    } )

    return res.json(savedUser)
}

async function signIn(req, res){
    const body = req.body

    const uid = uuidv4();

    console.log(uid)
    
    if(!body.username || !body.password){
        return res.json( {error: "username and password are required"} )
    }

    const user = await User.findOne( {
        username: body.username,
        password: body.password
    } )

    if(!user) return res.render("signIn", { error: "invalid credentitals" } )

    return res.redirect("/")
}

module.exports = { signUp, signIn }