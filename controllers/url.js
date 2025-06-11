const shortID = require("shortid")
const URL = require("../models/url")
const { getUser } = require("../services/auth")

async function createURL(req, res) {
    const body = req.body

    if (!body.url) {
        return res.status("400").json({ error: "url required" })
    }

    user = getUser(req.cookies?.uid)
    const id = shortID.generate()

    await URL.create(
        {
            shortId: id,
            redirectURL: body.url,
            visitHistory: [],
            userId: user._id,
        }
    )

    return res.render("createURL", { ID: id, port: process.env.PORT })
}

async function redirectUrl(req, res) {
    const id = req.params.id
    const url = await URL.findOneAndUpdate({
        shortId: id
    }, {
        $push: {
            visitHistory: {
                timestamp: Date.now()
            },
        },
    })
    return res.redirect(url.redirectURL)
}

async function displayURLs(req, res) {
  const userId = getUser(req.cookies?.uid)._id
  const urls = await URL.find( {userId: userId} )
  return res.render("url", { urls  })
}

module.exports = { redirectUrl, createURL, displayURLs }