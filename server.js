const express = require('express');
const puppeteer = require('puppeteer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function scrapeLinkedIn(url) {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Set a realistic user agent
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    // Navigate to LinkedIn URL
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    
    // Wait a bit for dynamic content to load
    await page.waitForTimeout(2000);
    
    // Extract text content from the page
    const content = await page.evaluate(() => {
      // Try to get main content areas
      const selectors = [
        'main',
        '[data-test-id="post-content"]',
        '.feed-shared-update-v2',
        '.update-components-actor',
        '.feed-shared-text',
        'article',
        'body'
      ];
      
      for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element) {
          return element.innerText || element.textContent;
        }
      }
      
      return document.body.innerText || document.body.textContent;
    });
    
    return content.substring(0, 5000); // Limit content length
  } catch (error) {
    console.error('Error scraping LinkedIn:', error);
    throw new Error(`Failed to scrape LinkedIn: ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

async function generateSummary(content) {
  try {
    // Use Gemini Flash model - adjust model name as needed (gemini-1.5-flash, gemini-2.0-flash-exp, etc.)
    const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
    const model = genAI.getGenerativeModel({ model: modelName });
    
    const prompt = `Based on the following LinkedIn content, generate a concise one-line summary (maximum 100 words) that captures the key message or main point. Be specific and informative:

${content}

One-line summary:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Error generating summary:', error);
    throw new Error(`Failed to generate summary: ${error.message}`);
  }
}

// API endpoint
app.post('/api/summarize', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'LinkedIn URL is required' });
    }
    
    // Validate LinkedIn URL
    if (!url.includes('linkedin.com')) {
      return res.status(400).json({ error: 'Please provide a valid LinkedIn URL' });
    }
    
    // Scrape LinkedIn content
    const content = await scrapeLinkedIn(url);
    
    if (!content || content.trim().length === 0) {
      return res.status(500).json({ error: 'Could not extract content from LinkedIn URL' });
    }
    
    // Generate summary
    const summary = await generateSummary(content);
    
    res.json({ 
      success: true,
      summary: summary,
      url: url
    });
    
  } catch (error) {
    console.error('Error in /api/summarize:', error);
    res.status(500).json({ error: error.message || 'An error occurred while processing your request' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

