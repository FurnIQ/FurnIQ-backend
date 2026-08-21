const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const {getMyProjects, createProject, getProjectById, updateProject} = require('../controllers/projectController')

router.get('/', verifyToken, getMyProjects);
router.post('/', verifyToken,createProject);
router.get('/:id', verifyToken,getProjectById);
router.patch('/:id', verifyToken, updateProject);
module.exports = router;