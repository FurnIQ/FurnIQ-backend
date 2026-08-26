const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const { getMyProjects, createProject, getProjectById, updateProject } = require('../controllers/projectController');
const { generateDesign, generateDesignImage } = require('../controllers/designController');
const editRouter = require('./editRouter');
const { confirmDesign, getMaterials } = require('../controllers/materialController');

router.get('/', verifyToken, getMyProjects);
router.post('/', verifyToken, createProject);
router.get('/:id', verifyToken, getProjectById);
router.patch('/:id', verifyToken, updateProject);
router.post('/:id/generate', verifyToken, generateDesign);
router.post('/:id/generate-image', verifyToken, generateDesignImage);
router.use('/:id', editRouter);
router.post('/:id/confirm', verifyToken, confirmDesign);
router.get('/:id/materials', verifyToken, getMaterials);

module.exports = router;