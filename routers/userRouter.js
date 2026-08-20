const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const {getMyProfile,updateMyProfile} = require('../controllers/usercontroller');

router.get('/me', verifyToken, getMyProfile);
router.patch('/me', verifyToken, updateMyProfile)

module.exports = router;