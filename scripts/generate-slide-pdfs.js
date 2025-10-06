#!/usr/bin/env node

/**
 * Generate FullHD PDFs from reveal.js slide decks using decktape
 *
 * Requirements:
 * - Dev server must be running: make serve
 * - decktape installed: npm install
 *
 * Usage:
 *   node scripts/generate-slide-pdfs.js
 *   npm run generate-pdfs
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const BASE_URL = 'http://localhost:8000/GuidedMapping';
const OUTPUT_DIR = path.join(__dirname, '..', 'output', 'slides', 'pdfs');
const SIZE = '1920x1080';

// Slide decks to generate
const SLIDE_DECKS = [
  {
    url: `${BASE_URL}/slides/test/example/`,
    output: 'guidedmapping-example-slides.pdf',
    name: 'Example Demo Slides'
  },
  {
    url: `${BASE_URL}/slides/operations/`,
    output: 'guidedmapping-operations-slides.pdf',
    name: 'Operations Overview'
  },
  {
    url: `${BASE_URL}/slides/styleguide/`,
    output: 'guidedmapping-styleguide-slides.pdf',
    name: 'Documentation Styleguide'
  }
];

// Color output helpers
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  yellow: '\x1b[33m'
};

function log(msg, color = colors.reset) {
  console.log(`${color}${msg}${colors.reset}`);
}

function checkServerRunning() {
  try {
    const http = require('http');
    const url = require('url');
    const parsedUrl = url.parse(BASE_URL);

    return new Promise((resolve) => {
      const req = http.get({
        hostname: parsedUrl.hostname,
        port: parsedUrl.port || 80,
        path: '/',
        timeout: 3000
      }, (res) => {
        // Any response (including 404) means server is running
        resolve(true);
      });

      req.on('error', () => resolve(false));
      req.on('timeout', () => {
        req.destroy();
        resolve(false);
      });
    });
  } catch (error) {
    return Promise.resolve(false);
  }
}

function ensureOutputDirectory() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    log(`Creating output directory: ${OUTPUT_DIR}`, colors.blue);
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
}

function generatePDF(slideInfo) {
  const outputPath = path.join(OUTPUT_DIR, slideInfo.output);

  log(`\n${colors.bright}Generating: ${slideInfo.name}${colors.reset}`);
  log(`  URL: ${slideInfo.url}`, colors.blue);
  log(`  Output: ${slideInfo.output}`, colors.blue);
  log(`  Resolution: ${SIZE}`, colors.blue);

  try {
    const decktapePath = path.join(__dirname, '..', 'node_modules', '.bin', 'decktape');
    const command = `"${decktapePath}" reveal --size ${SIZE} --load-pause 15000 --fragments "${slideInfo.url}" "${outputPath}"`;

    execSync(command, {
      stdio: 'inherit',
      timeout: 90000 // 90 second timeout per deck (increased for load-pause)
    });

    log(`  ✓ Successfully generated ${slideInfo.output}`, colors.green);

    // Show file size
    const stats = fs.statSync(outputPath);
    const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
    log(`  Size: ${fileSizeInMB} MB`, colors.blue);

  } catch (error) {
    log(`  ✗ Failed to generate ${slideInfo.output}`, colors.red);
    log(`  Error: ${error.message}`, colors.red);
    throw error;
  }
}

// Main execution
async function main() {
  log(`\n${colors.bright}=== GuidedMapping Slide PDF Generator ===${colors.reset}\n`);

  // Check if server is running
  log('Checking if dev server is running...', colors.blue);
  const serverRunning = await checkServerRunning();
  if (!serverRunning) {
    log('✗ Dev server not running!', colors.red);
    log('\nPlease start the server first:', colors.yellow);
    log('  make serve', colors.yellow);
    log('\nThen run this script in another terminal:', colors.yellow);
    log('  make slides-pdf', colors.yellow);
    process.exit(1);
  }
  log('✓ Dev server is running', colors.green);

  // Ensure output directory exists
  ensureOutputDirectory();

  // Generate PDFs
  log(`\nGenerating ${SLIDE_DECKS.length} PDF files at ${SIZE} resolution...\n`);

  let successCount = 0;
  let failureCount = 0;

  for (const slideInfo of SLIDE_DECKS) {
    try {
      generatePDF(slideInfo);
      successCount++;
    } catch (error) {
      failureCount++;
    }
  }

  // Summary
  log(`\n${colors.bright}=== Generation Complete ===${colors.reset}`);
  log(`✓ Success: ${successCount}/${SLIDE_DECKS.length}`, colors.green);
  if (failureCount > 0) {
    log(`✗ Failed: ${failureCount}/${SLIDE_DECKS.length}`, colors.red);
  }
  log(`\nPDFs saved to: ${OUTPUT_DIR}`, colors.blue);

  if (failureCount > 0) {
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main().catch(error => {
    log(`\n✗ Fatal error: ${error.message}`, colors.red);
    process.exit(1);
  });
}

module.exports = { generatePDF, SLIDE_DECKS };
