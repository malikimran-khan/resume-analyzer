const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer(); // Store in memory
const { analyze } = require('../controllers/resumeController');

router.post('/analyze', upload.single('resume'), analyze);

module.exports = router;
