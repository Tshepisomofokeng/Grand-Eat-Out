const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs');
let port;
const server = spawn(process.execPath, ['server.cjs'], { env: { ...process.env, PORT: '0' }, stdio: ['ignore', 'pipe', 'inherit'] });
async function run() {
  await new Promise((resolve, reject) => {
    server.stdout.once('data', data => { port = Number(data.toString().match(/:(\d+)/)[1]); resolve(); });
    server.once('error', reject);
    server.once('exit', code => reject(new Error('Server exited: ' + code)));
  });
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    fs.mkdirSync('test-results', { recursive: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    const url = 'http://127.0.0.1:' + port;
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1100);
    assert.equal(await page.title(), 'Grand Eat Out | Best Food Or Nothing');
    await page.screenshot({ path: 'test-results/hero-desktop.png' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .7) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise(resolve => setTimeout(resolve, 90));
      }
    });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'test-results/review-desktop.png', fullPage: true });
    await page.locator('.gallery-grid').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.locator('.gallery-tile img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await page.waitForTimeout(1100);
    await page.screenshot({ path: 'test-results/gallery-review.png' });
    for (const name of ['About', 'Menu', 'Events', 'Gallery', 'Catering', 'Visit', 'Contact']) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.locator('.desktop-nav').getByRole('link', { name, exact: true }).click();
      await page.waitForFunction(label => document.querySelector('.desktop-nav a[aria-current="location"]')?.textContent === label, name, { timeout: 6000 }).catch(async error => {
        console.log('Navigation mismatch', name, await page.evaluate(() => ({ y: scrollY, current: document.querySelector('.desktop-nav a[aria-current]')?.textContent, hash: location.hash, tops: [...document.querySelectorAll('.desktop-nav a')].map(a => [a.textContent, Math.round(document.querySelector(a.getAttribute('href')).getBoundingClientRect().top)]) })));
        throw error;
      });
      assert.equal(await page.locator('.desktop-nav a[aria-current="location"]').textContent(), name);
    }
    await page.locator('[data-gallery="0"]').click();
    assert.equal(await page.locator('#gallery-dialog').isVisible(), true);
    await page.getByRole('button', { name: 'Next photo' }).click();
    assert.match(await page.locator('#gallery-caption').textContent(), /Drinks/);
    await page.keyboard.press('ArrowLeft');
    await page.getByRole('button', { name: 'Close gallery' }).click();
    assert.equal(await page.locator('.floating-whatsapp').getAttribute('href'), 'https://wa.me/27640382015');
    await page.getByRole('link', { name: 'Explore Our Menu' }).click();
    await page.getByRole('tab', { name: 'Grill & sharing' }).click();
    assert.match(await page.getByRole('tabpanel').textContent(), /Baby back ribs/);
    await page.getByRole('tab', { name: 'Grill & sharing' }).press('ArrowRight');
    assert.match(await page.getByRole('tabpanel').textContent(), /Cold drinks/);
    await page.getByRole('tab', { name: 'Family & burgers' }).click();
    await page.locator('#menu-panel').getByRole('button', { name: /Family Meal/ }).click();
    assert.match(await page.getByRole('dialog').textContent(), /4 bread rolls/);
    assert.match(await page.locator('#item-order').getAttribute('href'), /wa.me\/27640382015/);
    await page.keyboard.press('Escape');
    for (const name of ['Eatery Fridays', 'Grand Sundays', 'themed nights']) {
      await page.getByRole('button', { name: 'Enquire about ' + name, exact: true }).click();
      assert.equal(await page.getByRole('dialog').isVisible(), true);
      await page.getByRole('button', { name: 'Close dialog' }).click();
    }
    for (const name of ['Enquire about catering', 'Venue hire']) {
      await page.getByRole('button', { name }).click();
      const form = page.locator('#enquiry-form');
      await form.getByRole('button', { name: 'Submit demo enquiry' }).click();
      assert.equal(await form.isVisible(), true);
      await form.locator('[name=name]').fill('Alex Mokoena');
      await form.locator('[name=email]').fill('alex@example.com');
      await form.locator('[name=date]').fill('2099-06-01');
      await form.locator('[name=details]').fill('A private gathering for 20.');
      await form.getByRole('button', { name: 'Submit demo enquiry' }).click();
      assert.match(await page.locator('#dialog-status').textContent(), /No message was sent/);
      await page.getByRole('button', { name: 'Close dialog' }).click();
    }
    const contact = page.locator('#contact-form');
    await contact.locator('[name=name]').fill('Alex');
    await contact.locator('[name=email]').fill('alex@example.com');
    await contact.locator('[name=message]').fill('Hello');
    await contact.getByRole('button').click();
    assert.match(await contact.locator('[role=status]').textContent(), /No message was sent/);
    assert.equal(await page.locator('a[href^="tel:"]').count(), 1);
    assert.equal(await page.locator('a[href^="mailto:"]').count(), 1);
    await page.getByRole('link', { name: 'Back to top' }).click();
    for (const width of [1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Overflow at ' + width);
      if (width < 1000) {
        await page.getByRole('button', { name: 'Open navigation' }).click();
        await page.locator('#mobile-nav').getByRole('link', { name: 'Menu', exact: true }).click();
        await page.locator('#mobile-nav').waitFor({ state: 'hidden' });
        assert.equal(await page.locator('#mobile-nav').isHidden(), true);
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'test-results/hero-' + width + '.png' });
      await page.evaluate(async () => {
        const step = innerHeight * .75;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      });
      await page.waitForTimeout(700);
      if (width === 390) await page.screenshot({ path: 'test-results/mobile-full.png', fullPage: true });
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(url);
    assert.equal(await page.locator('.motion-enabled').count(), 0);
    assert.deepEqual(errors, []);
    console.log('Passed navigation, menu, enquiry, contact, responsive and reduced-motion checks.');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.kill());
