import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    await page.goto('https://www.rahulshettyacademy.com/client', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ path: 'page-structure.png', fullPage: true });
    
    // Get all input fields
    const inputs = await page.locator('input').all();
    console.log(`Found ${inputs.length} input fields`);
    
    for (let i = 0; i < inputs.length; i++) {
      const type = await inputs[i].getAttribute('type');
      const placeholder = await inputs[i].getAttribute('placeholder');
      const id = await inputs[i].getAttribute('id');
      const name = await inputs[i].getAttribute('name');
      console.log(`Input ${i}: type=${type}, placeholder=${placeholder}, id=${id}, name=${name}`);
    }
    
    // Get all buttons
    const buttons = await page.locator('button').all();
    console.log(`Found ${buttons.length} buttons`);
    
    for (let i = 0; i < buttons.length; i++) {
      const text = await buttons[i].textContent();
      console.log(`Button ${i}: ${text?.trim()}`);
    }
    
    // Get all links
    const links = await page.locator('a').all();
    console.log(`Found ${links.length} links`);
    
    for (let i = 0; i < links.length; i++) {
      const text = await links[i].textContent();
      console.log(`Link ${i}: ${text?.trim()}`);
    }
    
    console.log('Page HTML saved as screenshot');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();
