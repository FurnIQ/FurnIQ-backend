const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const {getMyProfile,updateMyProfile, getMyCredits, setHub} = require('../controllers/usercontroller');

router.get('/me', verifyToken, getMyProfile);
router.patch('/me', verifyToken, updateMyProfile)
router.get('/me/credits', verifyToken, getMyCredits);
router.patch('/me/hub', verifyToken, setHub);
router.get('/me/defaults', verifyToken, getDefaults);
router.patch('/me/defaults', verifyToken, updateDefaults);
module.exports = router;