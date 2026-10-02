const express = require('express');
const router = express.Router();
const {registerUsers, loginUser} = require('../controllers/auth.controller');

// router.post('/register', registerUsers)
router.post('/login',loginUser )
module.exports = router;