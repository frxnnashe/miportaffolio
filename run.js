import puppeteer from 'puppeteer';
import fs from 'fs';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function cropLogo() {
  try {
    const jimpModule = await import('jimp');
    const Jimp = jimpModule.Jimp || jimpModule.default || jimpModule;
    // In jimp v1, Jimp.read is used.
    const image = await Jimp.read('public/gjr-logo.png');
    if (image.autocrop) {
      image.autocrop();
    }
    if (image.writeAsync) {
      await image.writeAsync('public/gjr-logo.png');
    } else if (image.write) {
      await image.write('public/gjr-logo.png');
    }
    console.log('Logo cropped successfully.');
  } catch (err) {
    console.error('Error cropping logo:', err);
  }
}

async function takeScreenshots() {
  const browser = await puppeteer.launch({
    headless: "new",
    defaultViewport: { width: 1920, height: 1080 }
  });
  
  const sites = [
    { url: 'https://belensantacruz.com.ar', prefix: 'belen-santacruz' },
    { url: 'https://complejodonh.com.ar', prefix: 'complejo-don-h' }
  ];

  for (const site of sites) {
    console.log(`Processing ${site.url}...`);
    const page = await browser.newPage();
    await page.goto(site.url, { waitUntil: 'networkidle2', timeout: 60000 });
    
    // Wait for initial animations
    await delay(6000);
    
    for (let i = 1; i <= 5; i++) {
      const path = `public/projects/${site.prefix}-${i}.png`;
      await page.screenshot({ path });
      console.log(`Saved ${path}`);
      
      // Scroll down
      await page.evaluate(() => window.scrollBy(0, 900));
      await delay(2000);
    }
    await page.close();
  }

  await browser.close();
}

(async () => {
  await cropLogo();
  await takeScreenshots();
})();
