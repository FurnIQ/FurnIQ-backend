const express = require('express');
const router = express.Router();
const {registerUsers} = require('../controllers/auth.controller');

router.post('/register', registerUsers)
module.exports = router;