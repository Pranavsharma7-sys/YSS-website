const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Capture console logs
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
    page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure().errorText));
    
    await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle0' });
    
    const html = await page.evaluate(() => {
      const grid = document.getElementById('portfolioGrid');
      return grid ? grid.innerHTML : 'No grid found';
    });
    console.log('Grid HTML snippet:', html.substring(0, 1000));
    
    const displayStr = await page.evaluate(() => {
      const grid = document.getElementById('portfolioGrid');
      return grid ? window.getComputedStyle(grid).display : 'none';
    });
    console.log('Grid CSS display:', displayStr);
    
    const classes = await page.evaluate(() => {
      const grid = document.getElementById('portfolioGrid');
      return grid ? grid.className : 'none';
    });
    console.log('Grid classes:', classes);
    
    await browser.close();
  } catch (err) {
    console.error('Puppeteer Script Error:', err);
  }
})();
