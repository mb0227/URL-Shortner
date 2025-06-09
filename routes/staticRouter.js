const express = require('express');
const URL = require("../models/url")

const router = express.Router();

router.get('/', (req, res) => {
    res.render("createURL")
})

router.get('/url', async(req, res) => {
  const urls = await URL.find( {} )
  res.render("url", { urls  })
})

module.exports = router