const express = require('express');
const URL = require("../models/url");
const { displayURLs } = require("../controllers/url")

const router = express.Router();

router.get('/', (req, res) => {
    res.render("createURL")
})

router.get('/url', displayURLs)

module.exports = router