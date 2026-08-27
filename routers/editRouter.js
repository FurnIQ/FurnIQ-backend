// routers/editRouter.js
const express = require('express');
const router = express.Router({ mergeParams: true }); // needed to access :id from parent
const verifyToken = require('../middleware/verifytoken');
const { editDesign, undoEdit } = require('../controllers/editController');

router.post('/edit', verifyToken, editDesign);
router.post('/undo', verifyToken, undoEdit);

module.exports = router;