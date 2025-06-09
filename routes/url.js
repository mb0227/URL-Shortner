const express = require('express');
const { redirectUrl, createURL } = require("../controllers/url")

const router = express.Router();

const URL = require('../models/url');

router.get('/:id', redirectUrl)

router.post('/', createURL)

module.exports = router