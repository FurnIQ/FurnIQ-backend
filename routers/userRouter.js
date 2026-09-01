const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const {getMyProfile,updateMyProfile, getMyCredits} = require('../controllers/usercontroller');

router.get('/me', verifyToken, getMyProfile);
router.patch('/me', verifyToken, updateMyProfile)
router.get('/me/credits', verifyToken, getMyCredits);
module.exports = router;