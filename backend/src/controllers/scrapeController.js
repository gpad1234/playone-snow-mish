const Behavior = require('../models/Behavior');
const scraperService = require('../services/scraperService');
const aiService = require('../services/aiService');

// Scrape and process animal behavior data
exports.scrapeAndProcess = async (req, res) => {
  try {
    const { urls, usePuppeteer = false } = req.body;

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return res.status(400).json({ 
        error: 'Please provide an array of URLs to scrape' 
      });
    }

    // Scrape websites
    console.log(`🔍 Scraping ${urls.length} URLs...`);
    const scrapedData = await scraperService.scrapeMultiple(urls, usePuppeteer);

    // Process scraped data with AI
    const allBehaviors = [];
    
    for (const result of scrapedData) {
      if (result.success && result.data.text) {
        console.log(`🤖 Processing data from ${result.data.url}...`);
        
        try {
          const behaviors = await aiService.extractBehaviorData(
            result.data.text,
            result.data.url
          );
          
          allBehaviors.push(...behaviors);
        } catch (error) {
          console.error(`Failed to process ${result.data.url}:`, error.message);
        }
      }
    }

    // Save to database
    if (allBehaviors.length > 0) {
      const savedBehaviors = Behavior.createMany(allBehaviors);
      
      res.json({
        success: true,
        message: `Successfully scraped and processed ${savedBehaviors.length} behaviors`,
        count: savedBehaviors.length,
        behaviors: savedBehaviors
      });
    } else {
      res.json({
        success: false,
        message: 'No animal behavior data found in the provided URLs',
        count: 0
      });
    }

  } catch (error) {
    console.error('Scrape and process error:', error);
    res.status(500).json({ 
      error: 'Failed to scrape and process data',
      message: error.message 
    });
  }
};

// Get scrape status
exports.getScrapeStatus = async (req, res) => {
  try {
    const count = Behavior.count();
    const latest = Behavior.findAll({ limit: 1, sortBy: 'scraped_at', order: 'DESC' })[0];
    
    res.json({
      totalBehaviors: count,
      latestScrape: latest ? latest.scrapedAt : null
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
