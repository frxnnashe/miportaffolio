import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function autoScrollAndScreenshot(page, prefix) {
  let prevScroll = -1;
  let i = 1;
  
  // We'll stop if it reaches max to prevent infinite loops, but normally it stops when scroll height stops changing
  const MAX_SCREENSHOTS = 15; 
  
  while (i <= MAX_SCREENSHOTS) {
    // Wait for animations/lazy loading to finish
    await new Promise(r => setTimeout(r, 3000));
    
    // Check current scroll
    const currentScroll = await page.evaluate(() => window.scrollY);
    
    // Take screenshot
    const filename = `${prefix}-${i}.png`;
    await page.screenshot({ path: join(__dirname, 'public', filename) });
    console.log(`Saved ${filename}`);
    
    // Scroll down by almost viewport height
    await page.evaluate(() => {
      window.scrollBy(0, window.innerHeight * 0.9);
    });
    
    // Wait for a tiny bit to check if we actually scrolled
    await new Promise(r => setTimeout(r, 500));
    const newScroll = await page.evaluate(() => window.scrollY);
    
    if (newScroll === currentScroll) {
      console.log('Reached bottom of page.');
      break;
    }
    
    prevScroll = currentScroll;
    i++;
  }
  return i;
}

(async () => {
  try {
    console.log('Launching browser...');
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    // 1. Lic Sofía Burgos
    console.log('Navigating to licsofburgos...');
    await page.goto('https://licsofburgos.netlify.app/', { waitUntil: 'networkidle2' });
    const countLic = await autoScrollAndScreenshot(page, 'licsofburgos');
    
    // Write a temporary file to let the agent know how many screenshots were taken
    fs.writeFileSync('lic_count.txt', countLic.toString());

    // 2. Reservas RC
    console.log('Navigating to reservasrc...');
    await page.goto('https://reservasrc.netlify.app/', { waitUntil: 'networkidle2' });
    
    // Wait for inputs
    await page.waitForSelector('input[type="email"]');
    await page.type('input[type="email"]', 'franciscorocchia@gmail.com');
    await page.type('input[type="password"]', 'stunt2008');
    
    // Click submit
    await page.click('button[type="submit"]');
    
    // Wait for navigation after login (using a timeout for SPA)
    await new Promise(r => setTimeout(r, 6000));
    
    const countRes = await autoScrollAndScreenshot(page, 'reservasrc');
    fs.writeFileSync('res_count.txt', countRes.toString());

    await browser.close();
    console.log('Done!');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
