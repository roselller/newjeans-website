import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SHOT_DIR = process.env.SHOT_DIR || path.resolve('test-results/shots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

async function scrollToSectionTop(page: Page, selector: string) {
  await page.evaluate(
    (sel) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 0;
      const top = el.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' as ScrollBehavior });
    },
    selector,
  );
  await page.waitForTimeout(450);
}

const EXPECTED_SPINES = [
  'Attention',
  'Hype Boy',
  'Cookie',
  'Hurt',
  'Ditto',
  'OMG',
  'New Jeans',
  'Super Shy',
  'ETA',
  'Cool With You',
  'Get Up',
  'ASAP',
  'Bubble Gum',
  'How Sweet',
  'Right Now',
  'Supernatural',
];

test('Desktop: full interactive flow, zero 404s, zero overflow, visual captures', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('fonts.googleapis.com') && !res.url().includes('fonts.gstatic.com')) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);

  // 1. Verify no horizontal overflow
  const overflowDesktop = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflowDesktop).toBeLessThanOrEqual(1);

  // 2. Verify right-side vertical Discography Shelf on desktop + all 16 spines >= 44px
  const shelfNav = page.locator('nav[aria-label="Discography shelf"]');
  const navBox = await shelfNav.boundingBox();
  expect(navBox).not.toBeNull();
  expect(navBox!.x).toBeGreaterThan(1150);
  expect(navBox!.height).toBeGreaterThan(700);

  const spines = shelfNav.locator('[role="group"] a');
  await expect(spines).toHaveCount(16);
  for (let i = 0; i < EXPECTED_SPINES.length; i++) {
    const label = await spines.nth(i).getAttribute('aria-label');
    expect(label).toContain(EXPECTED_SPINES[i]);
    const box = await spines.nth(i).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }

  // Screenshot Intro
  await page.screenshot({ path: path.join(SHOT_DIR, '01-intro.png') });

  // Verify Intro chiptune toggle
  const chipBtn = page.locator('#top').getByRole('button', { name: /Play v1 chiptune/i });
  await expect(chipBtn).toHaveAttribute('aria-pressed', 'false');
  await chipBtn.click();
  await page.waitForTimeout(200);
  // Stop audio so nothing lingers
  const stopPill = page.locator('nav button[aria-label^="Stop playing"]');
  if (await stopPill.count()) await stopPill.click();

  // 3. Screenshot Memory Lane Tape 01 (mid-scroll)
  await page.locator('#lane-1').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 420));
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOT_DIR, '02-lane1.png') });

  // 4. Era 1: Wayback v1 silver phone hero + Club ID kiosk + 2022 Phoning collage
  await scrollToSectionTop(page, '#e1');
  await page.screenshot({ path: path.join(SHOT_DIR, '03-era1-hero.png') });

  await scrollToSectionTop(page, '#idcard');
  await page.locator('#idcard').getByRole('radio', { name: 'Hanni' }).click();
  await page.locator('#idcard').getByRole('button', { name: 'Next ID card design' }).click();
  await expect(page.locator('#idcard')).toContainText('HANNI · EDITION 02 / 05');
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOT_DIR, '04-era1-kiosk.png') });

  await scrollToSectionTop(page, '#phoning');
  await page.screenshot({ path: path.join(SHOT_DIR, '03b-era1-phoning.png') });

  // 5. Era 2: Unobstructed snowy desktop, drag window, open Photo Booth & stamp sticker
  await scrollToSectionTop(page, '#e2');
  await page.screenshot({ path: path.join(SHOT_DIR, '05-era2-desktop.png') });

  const dittoWin = page.locator('[data-window-id="ditto"]');
  await expect(dittoWin).toBeVisible();
  const beforeBox = await dittoWin.boundingBox();
  expect(beforeBox).not.toBeNull();
  // Drag title bar right by 60px and down by 30px
  await page.mouse.move(beforeBox!.x + beforeBox!.width / 2, beforeBox!.y + 18);
  await page.mouse.down();
  await page.mouse.move(beforeBox!.x + beforeBox!.width / 2 + 60, beforeBox!.y + 48, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(250);
  const afterBox = await dittoWin.boundingBox();
  expect(afterBox!.x).toBeGreaterThan(beforeBox!.x + 25);

  // Open Photo Booth via the iconic bottom-left sticker-bombed digicam and stamp a sticker
  await page.locator('#e2').getByRole('button', { name: 'Open Photo Booth digital camera' }).click();
  await page.waitForTimeout(300);
  await page.locator('#e2').getByRole('button', { name: 'Add Stickers sticker 1', exact: true }).click();
  await expect(page.locator('[data-pb-sticker]')).toHaveCount(1);
  await page.screenshot({ path: path.join(SHOT_DIR, '05b-era2-photobooth.png') });

  // 6. Era 3: Starry cloud Candy iPhone home + switch apps + Bunnyland card flip
  await scrollToSectionTop(page, '#e3');
  await page.screenshot({ path: path.join(SHOT_DIR, '06-era3-hero.png') });

  await page.locator('#e3').getByRole('button', { name: 'Logo Maker' }).click();
  await expect(page.getByText('Pick a candy heart behind')).toBeVisible();
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOT_DIR, '06b-era3-logomaker.png') });
  await page.locator('#e3').getByRole('button', { name: 'Back to iPhone Home' }).click();
  await page.locator('#e3').getByRole('button', { name: 'Get Rhythm' }).click();
  await expect(page.getByText('6 official newjeans.kr v3 audio loops')).toBeVisible();

  await scrollToSectionTop(page, '#e3 section[aria-label="Powerpuff Girls official collaboration comic"]');
  await page.screenshot({ path: path.join(SHOT_DIR, '06c-era3-comic.png') });

  await page.locator('#e3').getByRole('button', { name: /FLIP ALL 5 CARDS|HIDE ALL CARDS/i }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOT_DIR, '07-era3-bunnyland.png') });

  await page.locator('#e3 [aria-label="Get Up era pasted anime cutouts and scrapbook artifacts"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOT_DIR, '07b-era3-asap-scrapbook.png') });

  // 7. Era 4: Rainbow bubble wall + titanium iPhone hero + Runway member/move switch
  await scrollToSectionTop(page, '#e4');
  await page.screenshot({ path: path.join(SHOT_DIR, '08-era4-hero.png') });
  await page.locator('#e4').getByRole('radio', { name: 'Haerin' }).click();
  await page.locator('#e4').getByRole('radio', { name: '05 Pose' }).click();
  await expect(page.locator('#e4')).toContainText('HAERIN · 05 POSE');

  // 8. Era 5: CRT TV Wall + Studio Pivote scrapbook sheets
  await scrollToSectionTop(page, '#e5');
  await page.screenshot({ path: path.join(SHOT_DIR, '09-era5-crt.png') });
  await page.locator('#e5 [aria-label="Studio Pivote pencil character sheets and Murakami world clippings"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOT_DIR, '09b-era5-pivote-scrapbook.png') });

  // 9. The Pause
  await scrollToSectionTop(page, '#pause');
  await page.screenshot({ path: path.join(SHOT_DIR, '10-pause.png') });

  // 10. Summer of NewJeans 2026
  await scrollToSectionTop(page, '#y2026');
  await page.screenshot({ path: path.join(SHOT_DIR, '11-summer2026.png') });

  // 11. Archive: verify lazy manifests loaded, filter feed, test Lightbox open + Escape close
  await scrollToSectionTop(page, '#archive');
  await page.waitForTimeout(450);
  await expect(page.locator('#archive')).toContainText('1,007');
  await expect(page.locator('#archive')).toContainText('2,668');
  await page.screenshot({ path: path.join(SHOT_DIR, '12-archive.png') });

  // Filter feed to 2026 and click first feed post to open Lightbox
  await page.locator('#archive [aria-label="Filter feed by year"] button', { hasText: '2026' }).click();
  await page.waitForTimeout(250);
  const firstFeedBtn = page.locator('#archive button[aria-label^="Inspect @NewJeans_"]').first();
  await firstFeedBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOT_DIR, '13-lightbox.png') });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  // Assert zero errors / failed local assets
  expect(failedRequests, `Failed requests: ${failedRequests.join('\n')}`).toEqual([]);
  expect(pageErrors, `Page errors: ${pageErrors.join('\n')}`).toEqual([]);
  expect(consoleErrors, `Console errors: ${consoleErrors.join('\n')}`).toEqual([]);
});

test('Mobile (390x844) & Tablet (768x1024): zero overflow & responsive captures', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(600);

  const overflowMobile = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflowMobile).toBeLessThanOrEqual(1);
  await page.screenshot({ path: path.join(SHOT_DIR, '14-mobile-intro.png') });

  await scrollToSectionTop(page, '#e1');
  await page.screenshot({ path: path.join(SHOT_DIR, '15-mobile-era1.png') });

  await scrollToSectionTop(page, '#e2');
  await page.screenshot({ path: path.join(SHOT_DIR, '16-mobile-era2.png') });

  await scrollToSectionTop(page, '#e3');
  await page.screenshot({ path: path.join(SHOT_DIR, '17-mobile-era3.png') });

  await scrollToSectionTop(page, '#e4');
  await page.screenshot({ path: path.join(SHOT_DIR, '18-mobile-era4.png') });

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(300);
  const overflowTablet = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflowTablet).toBeLessThanOrEqual(1);
});

test('Reduced motion preference disables scroll-pan animations cleanly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);
  await expect(page.locator('#lane-1')).toHaveAttribute('data-pan-engine', 'reduced');
});
