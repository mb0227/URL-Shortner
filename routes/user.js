const express = require("express")
const router = express.Router()

const { signUp, signIn } = require("../controllers/user")

router.post("/signUp", signUp)
router.get("/signUp", (req, res) => {
    res.render("signUp")
})

router.post("/signIn", signIn)
router.get("/signIn", (req, res) => {
    res.render("signIn")
})

module.exports = router