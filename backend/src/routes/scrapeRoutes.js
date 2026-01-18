const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrapeController');
const authMiddleware = require('../middleware/auth');

// Protected routes - require authentication to protect OpenAI API key
router.post('/', authMiddleware, scrapeController.scrapeSingle);
router.post('/multiple', authMiddleware, scrapeController.scrapeMultiple);

// GET scrape status (can be public or protected based on preference)
router.get('/status', scrapeController.getScrapeStatus);

module.exports = router;
