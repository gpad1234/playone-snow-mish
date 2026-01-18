const puppeteer = require('puppeteer');
const cheerio = require('cheerio');
const axios = require('axios');

class ScraperService {
  constructor() {
    this.browser = null;
  }

  // Initialize browser
  async initBrowser() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    }
    return this.browser;
  }

  // Close browser
  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  // Scrape with Puppeteer (for dynamic JavaScript-heavy sites)
  async scrapeDynamicSite(url) {
    try {
      const browser = await this.initBrowser();
      const page = await browser.newPage();
      
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      
      const content = await page.content();
      const textContent = await page.evaluate(() => document.body.innerText);
      
      await page.close();
      
      return {
        html: content,
        text: textContent,
        url
      };
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
      throw error;
    }
  }

  // Scrape single URL (auto-detects static vs dynamic)
  async scrapeUrl(url, usePuppeteer = false) {
    try {
      const data = usePuppeteer 
        ? await this.scrapeDynamicSite(url)
        : await this.scrapeStaticSite(url);
      return data;
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
      throw error;
    }
  }

  // Scrape with Cheerio (for static sites)
  async scrapeStaticSite(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });
      
      const $ = cheerio.load(response.data);
      
      // Remove script and style tags
      $('script, style, nav, footer, header').remove();
      
      const textContent = $('body').text()
        .replace(/\s+/g, ' ')
        .trim();
      
      return {
        html: response.data,
        text: textContent,
        url
      };
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
      throw error;
    }
  }

  // Scrape multiple URLs
  async scrapeMultiple(urls, usePuppeteer = false) {
    const results = [];
    
    for (const url of urls) {
      try {
        const data = usePuppeteer 
          ? await this.scrapeDynamicSite(url)
          : await this.scrapeStaticSite(url);
        
        results.push({ success: true, data });
      } catch (error) {
        results.push({ 
          success: false, 
          url, 
          error: error.message 
        });
      }
    }
    
    return results;
  }

  // Extract relevant sections about animal behavior
  extractRelevantContent(html, text) {
    const $ = cheerio.load(html);
    
    // Keywords to identify relevant content
    const keywords = [
      'behavior', 'behaviour', 'habitat', 'social', 'interaction',
      'hunting', 'mating', 'migration', 'feeding', 'communication'
    ];
    
    const relevantParagraphs = [];
    
    $('p, article, section').each((i, elem) => {
      const text = $(elem).text().toLowerCase();
      const hasKeyword = keywords.some(keyword => text.includes(keyword));
      
      if (hasKeyword && text.length > 100) {
        relevantParagraphs.push($(elem).text().trim());
      }
    });
    
    return relevantParagraphs.join('\n\n');
  }
}

module.exports = new ScraperService();
