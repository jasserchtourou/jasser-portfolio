// Captures the Allianz Arena seat finder (fan-made 3D ticketing demo) through its main flow:
// overview, block hover, block seat map, view from seat, checkout and e-tickets.
// Usage: start the app (cd app && npm run dev), then
//   node scripts/capture-arena.mjs [http://localhost:5173] [rawPngDir]
// Writes the steps used by the card and the /work/arena case study to public/images/arena as WebP
// (1600 and 800 wide), and every step as a PNG to rawPngDir if given.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const URL = process.argv[2] ?? 'http://localhost:5173';
const rawDir = process.argv[3];
const outDir = path.resolve('public/images/arena');
fs.mkdirSync(outDir, { recursive: true });
if (rawDir) fs.mkdirSync(rawDir, { recursive: true });

// The scene needs a real GPU: SwiftShader renders it far too slowly to settle.
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--use-gl=angle', '--ignore-gpu-blocklist', '--enable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
page.on('console', (m) => m.type() === 'error' && console.log('console error:', m.text()));
page.on('pageerror', (e) => console.log('page error:', e.message));

async function shot(name) {
  const png = await page.screenshot({ type: 'png' });
  if (rawDir) fs.writeFileSync(path.join(rawDir, `${name}.png`), png);
  if (name === 'payment') return;
  for (const width of [1600, 800]) {
    const file = path.join(outDir, `${name}-${width}.webp`);
    const info = await sharp(png).resize({ width }).webp({ quality: 82 }).toFile(file);
    console.log(path.relative(process.cwd(), file), `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
  }
}

await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(7000); // opening camera sweep + UI entrance
await page.mouse.move(1, 1);
await shot('overview');

// Hover a block in the upper tier behind the pitch to show its tooltip.
const block = { x: 800, y: 150 };
await page.mouse.move(block.x, block.y, { steps: 8 });
await page.waitForTimeout(800);
await shot('hover');

// Open the block: the camera flies in and the seat map opens.
await page.mouse.click(block.x, block.y);
await page.waitForSelector('.panel.right', { timeout: 10000 });
await page.waitForTimeout(3500);
await page.getByRole('button', { name: /Best 2 together/ }).click();
await page.waitForTimeout(1500);
await page.mouse.move(700, 500);
await shot('block');

// First-person view from a seat in the cart.
await page.getByRole('button', { name: 'View from this seat' }).first().click();
await page.waitForTimeout(3500);
await page.mouse.move(820, 420, { steps: 10 });
await page.waitForTimeout(1200);
await shot('pov');
await page.getByRole('button', { name: 'Back to block' }).click();
await page.waitForTimeout(2500);

// Checkout: details, payment (demo), e-tickets.
await page.getByRole('button', { name: /Checkout →/ }).click();
await page.getByPlaceholder('Max Mustermann').fill('Max Mustermann');
await page.getByPlaceholder('max@example.com').fill('max@example.com');
await page.getByRole('button', { name: /Continue to payment/ }).click();
await page.waitForTimeout(800);
await shot('payment');
await page.getByRole('button', { name: /^Pay / }).click();
await page.waitForSelector('text=Back to the arena', { timeout: 15000 });
await page.waitForTimeout(1200);
await shot('tickets');

await browser.close();
