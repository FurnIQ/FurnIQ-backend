// routers/creditRouter.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const { requestTopup } = require('../controllers/creditRequestController');

router.post('/request-topup', verifyToken, requestTopup);

module.exports = router;