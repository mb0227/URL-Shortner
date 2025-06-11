const shortID = require("shortid")
const URL = require("../models/url")

async function createURL(req, res) {
    const body = req.body

    if (!body.url) {
        return res.status("400").json({ error: "url required" })
    }

    const id = shortID.generate()
    await URL.create(
        {
            shortId: id,
            redirectURL: body.url,
            visitHistory: [],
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
    res.redirect(url.redirectURL)
}

module.exports = { redirectUrl, createURL }