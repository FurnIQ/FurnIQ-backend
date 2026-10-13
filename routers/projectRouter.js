const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const { getMyProjects, createProject, getProjectById, updateProject , deleteProject} = require('../controllers/projectController');
const { generateDesign, generateDesignImage } = require('../controllers/designController');
const editRouter = require('./editRouter');
const { confirmDesign, getMaterials } = require('../controllers/materialController');
const { estimateCost } = require('../controllers/costController');
const { getQuotePdf } = require('../controllers/costController');
const { getMaterialsPdf } = require('../controllers/materialController');

router.get('/', verifyToken, getMyProjects);
router.post('/', verifyToken, createProject);
router.get('/:id', verifyToken, getProjectById);
router.patch('/:id', verifyToken, updateProject);
router.delete('/:id', verifyToken, deleteProject);
router.post('/:id/generate', verifyToken, generateDesign);
router.post('/:id/generate-image', verifyToken, generateDesignImage);
router.use('/:id', editRouter);
router.post('/:id/confirm', verifyToken, confirmDesign);
router.get('/:id/materials', verifyToken, getMaterials);
router.post('/:id/estimate', verifyToken, estimateCost);
router.get('/:id/quote-pdf', verifyToken, getQuotePdf);
router.get('/:id/materials-pdf', verifyToken, getMaterialsPdf);

module.exports = router;