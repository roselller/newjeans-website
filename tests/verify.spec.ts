import { test, expect } from '@playwright/test';

const ROUTES = [
  { path: '/', h1: /new\s*jeans/i },
  { path: '/era/new-jeans/', h1: /new jeans/i },
  { path: '/era/ditto-omg/', h1: /ditto/i },
  { path: '/era/zero/', h1: /zero/i },
  { path: '/era/get-up/', h1: /get up/i },
  { path: '/era/a-time-called-you/', h1: /a time called you/i },
  { path: '/era/gods/', h1: /gods/i },
  { path: '/era/my-demon/', h1: /my demon/i },
  { path: '/era/njwmx/', h1: /njwmx/i },
  { path: '/era/how-sweet/', h1: /how sweet/i },
  { path: '/era/supernatural/', h1: /supernatural/i },
  { path: '/pause/', h1: /pause/i },
  { path: '/summer-2026/', h1: /summer/i },
  { path: '/archive/', h1: /archive/i },
];

for (const r of ROUTES) {
  test(`${r.path} renders one h1, a skip link and no horizontal overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(r.path, { waitUntil: 'load' });
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(r.h1);
    await expect(page.locator('a.skip-link, a[href="#main"]').first()).toBeAttached();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

test('wardrobe menu opens, lists every chapter and closes with Escape', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });
  await page.getByRole('button', { name: /wardrobe/i }).click();
  const dialog = page.locator('dialog#wardrobe');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('ol a')).toHaveCount(13);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('unknown routes show the designed 404', async ({ page }) => {
  const res = await page.goto('/no-such-pocket/');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('This pocket is empty.')).toBeVisible();
});

test('reduced motion leaves all content visible', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/', { waitUntil: 'load' });
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll('h1, h2, p')].filter((e) => getComputedStyle(e).visibility === 'hidden').length,
  );
  expect(hidden).toBe(0);
  await ctx.close();
});

test('videos load only on request, in a titled youtube-nocookie frame, and close with Escape', async ({ page }) => {
  const yt: string[] = [];
  page.on('request', (r) => { if (/youtube/.test(r.url())) yt.push(r.url()); });
  await page.goto('/era/get-up/', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  expect(yt).toEqual([]);
  const watch = page.locator('.tl__watch').first();
  await watch.scrollIntoViewIfNeeded();
  await watch.click();
  const frame = page.locator('.tl__frame iframe');
  await expect(frame).toHaveAttribute('src', /youtube-nocookie\.com\/embed\//);
  await expect(frame).toHaveAttribute('title', /Video:/);
  await page.keyboard.press('Escape');
  await expect(page.locator('.tl__frame')).toHaveCount(0);
});

test('every tracklist link row names its track for screen readers', async ({ page }) => {
  await page.goto('/era/zero/', { waitUntil: 'load' });
  const links = page.locator('.tl__l a');
  expect(await links.count()).toBeGreaterThan(0);
  for (const t of await links.allTextContents()) expect(t).toMatch(/opens in a new tab/);
});
