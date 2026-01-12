const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrapeController');

// POST scrape data
router.post('/', scrapeController.scrapeAndProcess);

// GET scrape status
router.get('/status', scrapeController.getScrapeStatus);

module.exports = router;
