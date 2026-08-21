const express = require('express');
const router = express.Router();
const { getFurnitureTypes } = require('../controllers/furnitureTypeController');

router.get('/', getFurnitureTypes);

module.exports = router;

 