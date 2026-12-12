// Run with playwright-cli run-code --filename after opening the local /examples page.
async (page) => {
  const origin = page.url().split('/').slice(0, 3).join('/');
  if (!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)) {
    throw new Error('Open the local examples preview first.');
  }
  await page.evaluate(() => {
    localStorage.setItem('vui-docs-theme', 'default');
    localStorage.setItem('vui-docs-density', 'comfortable');
  });
  await page.setViewportSize({ width: 1250, height: 1320 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(origin + '/examples');
  const slugs = await page.locator('main a[href^="/examples/"]').evaluateAll(links =>
    [...new Set(links.map(link => link.getAttribute('href').split('/').pop()))]);
  const captures = [];
  for (const slug of slugs) {
    if (!/^[a-z-]+$/.test(slug)) throw new Error('Unexpected example slug');
    await page.goto(origin + '/examples/' + slug);
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    const main = page.locator(`[data-example-page="${slug}"]`);
    await main.waitFor();
    const box = await main.boundingBox();
    const narrow = ['login', 'register', 'forgot-password', 'survey'].includes(slug);
    const width = narrow ? 750 : box.width + 40;
    const top = narrow ? (await main.locator(':scope > div > div:nth-child(2)').boundingBox()).y : box.y;
    await page.screenshot({
      path: `output/playwright/page-previews/${slug}.png`,
      clip: { x: box.x + (box.width - width) / 2, y: top - 20, width, height: Math.min(Math.round(width * 740 / 1120), box.height + 30) },
      animations: 'disabled',
    });
    captures.push(slug);
  }
  await page.goto(origin + '/examples');
  return { captures };
}
