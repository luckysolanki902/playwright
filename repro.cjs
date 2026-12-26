const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent('<input>');
    const input = page.locator('input');
    await input.focus();
    page.on('console', message => console.log(message.text()));
    await page.evaluate(() => {
      document.addEventListener('keydown', event => console.log(event.key, event.shiftKey));
    });
    await assert.rejects(page.keyboard.press('Shift+NotARealKey'), /Unknown key/);
    await page.keyboard.press('KeyA');
    assert.equal(await input.inputValue(), 'a');
  } finally {
    await browser.close();
  }
})();
