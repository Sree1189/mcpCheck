# Playwright Testing Project

This is a Playwright testing project for end-to-end (E2E) testing.

## Installation

Install dependencies:

```bash
npm install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests in headless mode (default):

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests with UI:

```bash
npm run test:ui
```

Debug tests:

```bash
npm run test:debug
```

Generate test code using Codegen:

```bash
npm run codegen
```

## Project Structure

- `tests/e2e/` - End-to-end test files (includes `example.spec.ts` and a login/cart flow for iPhone X)
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts

## Documentation

For more information, visit the [Playwright documentation](https://playwright.dev).
