const Behavior = require('../models/Behavior');
const scraperService = require('../services/scraperService');
const aiService = require('../services/aiService');

// Scrape single URL
exports.scrapeSingle = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ 
        error: 'Please provide a URL to scrape' 
      });
    }

    // Scrape the URL
    console.log(`🔍 Scraping ${url}...`);
    const scrapedData = await scraperService.scrapeUrl(url);

    if (!scrapedData || !scrapedData.text) {
      return res.json({
        success: false,
        message: 'No content found at the provided URL',
        behaviorCount: 0,
        url
      });
    }

    // Process with AI
    console.log(`🤖 Processing data from ${url}...`);
    const behaviors = await aiService.extractBehaviorData(scrapedData.text, url);

    // Save to database
    if (behaviors.length > 0) {
      const savedBehaviors = await Behavior.createMany(behaviors);
      
      res.json({
        success: true,
        behaviorCount: savedBehaviors.length,
        url
      });
    } else {
      res.json({
        success: false,
        message: 'No animal behavior data found in the provided URL',
        behaviorCount: 0,
        url
      });
    }

  } catch (error) {
    console.error('Scrape error:', error);
    res.status(500).json({ 
      error: 'Failed to scrape data',
      message: error.message 
    });
  }
};

// Scrape multiple URLs
exports.scrapeMultiple = async (req, res) => {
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
    const results = scrapedData.map(result => ({
      url: result.data?.url || 'unknown',
      behaviorCount: 0,
      status: result.success ? 'success' : 'failed'
    }));

    if (allBehaviors.length > 0) {
      const savedBehaviors = await Behavior.createMany(allBehaviors);
      
      // Update behavior counts in results
      for (const behavior of savedBehaviors) {
        const result = results.find(r => r.url === behavior.source_url);
        if (result) result.behaviorCount++;
      }
      
      res.json({
        success: true,
        totalBehaviors: savedBehaviors.length,
        results
      });
    } else {
      res.json({
        success: false,
        message: 'No animal behavior data found in the provided URLs',
        totalBehaviors: 0,
        results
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
