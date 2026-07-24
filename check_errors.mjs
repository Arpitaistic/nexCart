import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error')
      console.log(`PAGE ERROR: ${msg.text()}`);
  });
  
  page.on('pageerror', exception => {
    console.log(`UNCAUGHT EXCEPTION: ${exception.stack || exception}`);
  });
  
  try {
    await page.goto('http://localhost:5176', { waitUntil: 'networkidle', timeout: 10000 });
    console.log('Page loaded successfully. Checking body content:');
    const content = await page.innerHTML('body');
    console.log('Body length:', content.length);
    if (content.length < 500) {
      console.log(content);
    }
  } catch (err) {
    console.error('Failed to load page:', err.message);
  } finally {
    await browser.close();
  }
})();
