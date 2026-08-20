const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const {getMyProjects} = require('../controllers/projectController')

router.get('/', verifyToken, getMyProjects)
module.exports = router;