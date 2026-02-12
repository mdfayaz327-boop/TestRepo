# Playwright Testing Project - Copilot Instructions

This Playwright project is configured for end-to-end testing with TypeScript.

## Project Setup Complete

- [x] Project structure scaffolded
- [x] package.json created with Playwright dependencies
- [x] TypeScript configuration (tsconfig.json)
- [x] Playwright configuration (playwright.config.ts)
- [x] Sample test created (tests/example.spec.ts)
- [x] README.md with documentation

## Next Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

3. Run tests:
   ```bash
   npm test
   ```

## Available Commands

- `npm test` - Run all tests
- `npm run test:ui` - Run tests with UI
- `npm run test:debug` - Debug tests
- `npm run test:headed` - Run tests with visible browser
- `npm run codegen` - Generate test code interactively

## Project Details

- **Framework**: Playwright (@playwright/test)
- **Language**: TypeScript
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile Support**: Pixel 5, iPhone 12

## Configuration

All tests are configured to:
- Run in parallel by default
- Capture screenshots on failure
- Record videos on failure
- Generate HTML test report

For more details, refer to [playwright.config.ts](playwright.config.ts) and [README.md](README.md).
