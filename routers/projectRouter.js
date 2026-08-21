const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const {getMyProjects, createProject} = require('../controllers/projectController')

router.get('/', verifyToken, getMyProjects)
router.post('/', verifyToken,createProject)
module.exports = router;