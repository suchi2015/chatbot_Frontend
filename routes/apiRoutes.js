const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { uploadExcel } = require('../controllers/uploadController');
const { getIncidents, getStats, getSessions } = require('../controllers/dataController');

router.post('/upload', upload.single('file'), uploadExcel);
router.get('/incidents', getIncidents);
router.get('/stats', getStats);
router.get('/sessions', getSessions);

module.exports = router;
