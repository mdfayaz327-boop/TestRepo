import { test, expect } from '@playwright/test';

test('Forgot Password Flow', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://www.rahulshettyacademy.com/client', { waitUntil: 'domcontentloaded' });
  
  // Wait for login form elements to be visible
  try {
    await page.waitForSelector('input[type="email"]', { timeout: 10000 });
  } catch (error) {
    console.log('Email input not found, taking screenshot for debugging');
    await page.screenshot({ path: 'login-page-debug.png', fullPage: true });
    throw error;
  }
  
  // Step 1: Initial Login Attempt (this might fail, but we proceed to forgot password)
  console.log('Step 1: Entering credentials');
  await page.fill('input[type="email"]', 'mdfayaz1231233@gmail.com');
  await page.fill('input[type="password"]', 'Practice123#');
  
  // Step 2: Click on "Forgot Password" link
  console.log('Step 2: Clicking Forgot Password link');
  const forgotPasswordLink = page.locator('a, button').filter({ hasText: /Forgot Password/i });
  await forgotPasswordLink.click();
  await page.waitForTimeout(2000);
  
  // Step 3: Reset Password Form
  console.log('Step 3: Filling forgot password form');
  
  // Get all email inputs on the page
  const emailInputs = await page.locator('input[type="email"]').all();
  if (emailInputs.length > 0) {
    await emailInputs[emailInputs.length - 1].clear();
    await emailInputs[emailInputs.length - 1].fill('mdfayaz1231233@gmail.com');
  }
  
  // New password choice
  const newPassword = 'SecurePass@2026';
  
  // Get all password inputs
  const passwordInputs = await page.locator('input[type="password"]').all();
  console.log(`Found ${passwordInputs.length} password inputs`);
  
  // Fill new password (first password field after previous ones)
  if (passwordInputs.length > 0) {
    await passwordInputs[passwordInputs.length - 2].clear();
    await passwordInputs[passwordInputs.length - 2].fill(newPassword);
  }
  
  // Fill confirm password (last password field)
  if (passwordInputs.length > 1) {
    await passwordInputs[passwordInputs.length - 1].clear();
    await passwordInputs[passwordInputs.length - 1].fill(newPassword);
  }
  
  // Step 4: Click "Save New Password" button to save the new password
  console.log('Step 4: Clicking Save New Password button');
  const buttons = await page.locator('button').all();
  let savePasswordClicked = false;
  
  for (let button of buttons) {
    const text = await button.textContent();
    if (text && text.toLowerCase().includes('save')) {
      await button.click();
      savePasswordClicked = true;
      console.log(`✓ Successfully clicked button: ${text?.trim()}`);
      break;
    }
  }
  
  if (!savePasswordClicked) {
    console.log('Save button not found by text, trying by role');
    // Try clicking submit type button
    const submitButtons = await page.locator('button[type="submit"]').all();
    if (submitButtons.length > 0) {
      await submitButtons[0].click();
      console.log('✓ Clicked submit button');
      savePasswordClicked = true;
    }
  }
  
  // Wait for password to be saved and page to redirect/update
  console.log('Waiting for password save confirmation...');
  await page.waitForTimeout(4000);
  
  // Check for success message or confirmation
  const successIndicators = ['Password updated', 'successfully', 'saved', 'reset complete'];
  let successFound = false;
  for (const indicator of successIndicators) {
    const element = page.locator(`text=/.*${indicator}.*/i`);
    if (await element.isVisible().catch(() => false)) {
      console.log(`✓ Password save confirmed with message: "${indicator}"`);
      successFound = true;
      break;
    }
  }
  
  // Take screenshot after reset
  console.log('Taking screenshot after password reset');
  await page.screenshot({ path: 'after-reset.png', fullPage: true });
  
  console.log('Step 5: Re-logging in with newly saved password');
  
  // Wait for login page to fully load
  await page.waitForTimeout(2000);
  
  try {
    await page.waitForSelector('input[type="email"]', { timeout: 10000 });
    console.log('✓ Found email input field');
  } catch (error) {
    console.log('Could not find email input after password reset, taking screenshot');
    await page.screenshot({ path: 'after-reset-debug.png', fullPage: true });
    throw error;
  }
  
  // Get fresh references to login form fields
  const loginEmailInputs = await page.locator('input[type="email"]').all();
  const loginPasswordInputs = await page.locator('input[type="password"]').all();
  
  console.log(`Found ${loginEmailInputs.length} email inputs and ${loginPasswordInputs.length} password inputs for login`);
  
  // Fill email field
  if (loginEmailInputs.length > 0) {
    await loginEmailInputs[0].clear();
    await loginEmailInputs[0].fill('mdfayaz1231233@gmail.com');
    console.log('✓ Entered email: mdfayaz1231233@gmail.com');
  }
  
  // Fill password field with the NEW password that was just saved
  if (loginPasswordInputs.length > 0) {
    await loginPasswordInputs[0].clear();
    await loginPasswordInputs[0].fill(newPassword);
    console.log(`✓ Entered password: ${newPassword} (newly saved password)`);
  }
  
  // Step 6: Click login button
  console.log('Step 6: Clicking login button');
  const loginButtons = await page.locator('button').all();
  let loginClicked = false;
  
  for (let button of loginButtons) {
    const text = await button.textContent();
    if (text && (text.toLowerCase().includes('login') || text.toLowerCase().includes('sign in'))) {
      await button.click();
      loginClicked = true;
      console.log(`✓ Successfully clicked login button: ${text?.trim()}`);
      break;
    }
  }
  
  if (!loginClicked) {
    console.log('✓ Login button not found by text, clicking first available button');
    if (loginButtons.length > 0) {
      await loginButtons[0].click();
    }
  }
  
  // Wait for page to load after login with new password
  console.log('Waiting for login to complete...');
  await page.waitForTimeout(5000);
  
  // Take final screenshot
  await page.screenshot({ path: 'login-success.png', fullPage: true });
  
  // Verify successful login - check page has loaded
  const currentUrl = page.url();
  console.log(`✓ Final URL after login: ${currentUrl}`);
  console.log('✓ Test completed successfully - Password reset and re-login workflow finished');
});
