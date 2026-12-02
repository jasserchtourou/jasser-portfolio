// Records a scripted demo of the Allianz Arena seat finder: entrance sweep, block hover, flying
// into a block, "best 2 together", the view from a seat, switching fixtures and the demo checkout.
// Usage: start the app (cd app && npm run dev), then
//   node scripts/record-arena-demo.mjs [http://localhost:5173] [outDir]
// Writes a .webm to outDir (default: ./arena-recording); convert it with ffmpeg (see README).
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const URL = process.argv[2] ?? 'http://localhost:5173';
const outDir = path.resolve(process.argv[3] ?? 'arena-recording');
fs.mkdirSync(outDir, { recursive: true });
const size = { width: 1600, height: 900 };

const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--use-gl=angle', '--ignore-gpu-blocklist', '--enable-gpu'] });
const context = await browser.newContext({ viewport: size, recordVideo: { dir: outDir, size } });
const page = await context.newPage();
page.on('pageerror', (e) => console.log('page error:', e.message));

// The app's own sample data gives the exact counts quoted in the case study.
await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
const counts = await page.evaluate(async () => {
  const d = await import('/src/data.ts');
  return { seats: d.SEATS.length, blocks: d.SECTIONS.length, tiers: d.TIERS.length, matches: d.MATCHES.length };
});
console.log('counts', JSON.stringify(counts));

const move = (x, y, steps = 30) => page.mouse.move(x, y, { steps });
const wait = (ms) => page.waitForTimeout(ms);

await page.mouse.move(1590, 450);
await wait(7500); // entrance sweep, then a few seconds of auto-rotation

// Glide across the upper tier, then settle on block 319.
await move(420, 200, 40);
await wait(900);
await move(1180, 190, 60);
await wait(900);
await move(800, 150, 40);
await wait(1800);

await page.mouse.click(800, 150);
await page.waitForSelector('.panel.right', { timeout: 10000 });
await wait(3800);
await move(1300, 266, 30);
await page.getByRole('button', { name: /Best 2 together/ }).click();
await wait(2200);
// Add one more seat from the 2D map.
const free = page.locator('.seatmap button.seat.available').nth(40);
const box = await free.boundingBox();
await move(box.x + box.width / 2, box.y + box.height / 2, 30);
await wait(500);
await free.click();
await wait(1800);

await page.getByRole('button', { name: 'View from this seat' }).first().click();
await wait(3500);
for (const [x, y] of [[300, 380], [1300, 420], [800, 500]]) {
  await move(x, y, 70);
  await wait(700);
}
await page.getByRole('button', { name: 'Back to block' }).click();
await wait(2500);

await page.getByRole('button', { name: /Checkout →/ }).click();
await wait(900);
await page.getByPlaceholder('Max Mustermann').pressSequentially('Max Mustermann', { delay: 45 });
await page.getByPlaceholder('max@example.com').pressSequentially('max@example.com', { delay: 45 });
await wait(500);
await page.getByRole('button', { name: /Continue to payment/ }).click();
await wait(2200);
await page.getByRole('button', { name: /^Pay / }).click();
await page.waitForSelector('text=Back to the arena', { timeout: 15000 });
await wait(3500);
await page.getByRole('button', { name: 'Back to the arena' }).click();
await wait(1500);
await page.keyboard.press('Escape');
await wait(4500);

// A Bundesliga fixture: different prices and availability.
await page.locator('.match select').selectOption({ index: 1 });
await wait(4500);

const video = page.video();
await context.close();
await browser.close();
console.log('video', await video.path());
