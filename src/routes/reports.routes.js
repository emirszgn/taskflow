const express = require('express');
const router = express.Router();

const { completed, pending, summary } = require('../controllers/reports.controller');

router.get('/completed', completed);
router.get('/pending', pending);
router.get('/summary', summary);

module.exports = router;