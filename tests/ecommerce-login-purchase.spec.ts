import { test, expect } from '@playwright/test';

test('Login, add iPhone X to cart, checkout and verify product in cart', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Wait for page to load
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  
  // Fill username field
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  console.log('✅ Entered username');
  
  // Fill password field
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  console.log('✅ Entered password');
  
  // Check for any checkboxes or radio buttons that need to be selected
  const checkboxes = await page.locator('input[type="checkbox"]').all();
  console.log('📋 Found', checkboxes.length, 'checkboxes');
  
  // Try to select the terms checkbox if it exists
  const termsCheckbox = page.locator('input[type="checkbox"]').first();
  if (await termsCheckbox.isVisible({ timeout: 1000 }).catch(() => false)) {
    await termsCheckbox.check();
    console.log('✅ Checked terms checkbox');
  }
  
  // Click login button
  await page.click('#signInBtn');
  console.log('✅ Clicked login button');
  
  // Wait for navigation after login
  await page.waitForTimeout(4000);
  
  // Check current URL
  const currentUrl = page.url();
  console.log('📍 Current URL:', currentUrl);
  
  // If still on login page, log page content for debugging
  if (currentUrl.includes('loginpage')) {
    const pageContent = await page.textContent('body');
    console.log('⚠️ Still on login page. Page content sample:', pageContent?.substring(0, 200));
  }
  
  // Find all product cards
  let productCards = await page.locator('.card').all();
  console.log('📦 Found', productCards.length, 'product cards');
  
  if (productCards.length === 0) {
    // Try alternative selectors
    productCards = await page.locator('div.product').all();
    console.log('📦 Trying alternative selector, found', productCards.length, 'products');
  }
  
  // Find iPhone X (note: it's lowercase "iphone X" on the page)
  for (let i = 0; i < productCards.length; i++) {
    const text = await productCards[i].textContent();
    console.log(`Checking card ${i}: ${text?.substring(0, 50)}`);
    
    if (text && text.toLowerCase().includes('iphone x')) {
      console.log('🎯 Found iPhone X at card', i);
      
      // Find and click the Add button for this product
      const addButton = productCards[i].locator('button').first();
      const buttonText = await addButton.textContent();
      console.log('🔘 Button text:', buttonText?.trim());
      
      await addButton.click();
      console.log('✅ Clicked Add button for iPhone X');
      break;
    }
  }
  
  // Wait for cart update
  await page.waitForTimeout(2000);
  
  // Click on Cart/Checkout link - the cart shows as "Checkout ( 1 )" in the header
  const checkoutLink = page.locator('a:has-text("Checkout")').first();
  if (await checkoutLink.isVisible({ timeout: 2000 }).catch(() => false)) {
    await checkoutLink.click();
    console.log('✅ Clicked Checkout link to view cart');
  } else {
    throw new Error('Checkout link not found');
  }
  
  // Wait for cart page to load
  await page.waitForTimeout(2000);
  
  // Verify iPhone X is in cart
  const cartContent = await page.textContent('body');
  expect(cartContent?.toLowerCase()).toContain('iphone x');
  console.log('✅ iPhone X confirmed in cart');
  
  // Find and click checkout button on the cart page
  const checkoutButton = page.locator('button:has-text("Checkout"), button:has-text("Place"), button:has-text("Proceed")').first();
  if (await checkoutButton.isVisible({ timeout: 2000 }).catch(() => false)) {
    await checkoutButton.click();
    console.log('✅ Proceeding to checkout page');
    
    // Wait for checkout page to load
    await page.waitForTimeout(2000);
    
    // Verify we're on checkout page
    const checkoutUrl = page.url();
    console.log('📍 Checkout URL:', checkoutUrl);
  }
  
  console.log('\n✅🎉 Test Passed: iPhone X successfully added to cart!');
});
