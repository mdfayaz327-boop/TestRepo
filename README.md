# Playwright Testing Project

This is a Playwright testing project configured with TypeScript for end-to-end testing.

## Getting Started

### Prerequisites
- Node.js 16 or higher
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headless mode with browser UI
```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

### Generate test code
Use the codegen tool to record interactions and generate test code:
```bash
npm run codegen <URL>
```

## Project Structure

```
.
├── tests/                 # Test files
│   └── example.spec.ts   # Sample test
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Project dependencies
└── README.md            # This file
```

## Configuration

### Browser Testing
The project is configured to run tests on:
- Chromium
- Firefox
- WebKit
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

### Screenshots and Videos
- Screenshots are captured on test failure
- Videos are retained on test failure

## Documentation

For more information, visit the [Playwright Documentation](https://playwright.dev)
