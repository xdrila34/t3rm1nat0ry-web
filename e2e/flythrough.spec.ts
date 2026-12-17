import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('3D Fly-Through & Interactive Effects Verification', () => {
  test('Desktop 1440px: 3D canvas, full scroll journey, magnetic, spotlight, tilt, modal, zero console errors', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      hasTouch: false,
    });
    const page = await context.newPage();

    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`PAGEERROR: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(`CONSOLE_ERROR: ${msg.text()}`);
      }
    });

    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1600);

    // 1. Verify .js root & mode-3d + WebGL canvas mounted
    const htmlClasses = await page.locator('html').getAttribute('class');
    expect(htmlClasses).toContain('js');
    expect(htmlClasses).toContain('mode-3d');

    const canvasBox = await page.locator('[data-testid="flythrough-canvas-container"] canvas').boundingBox();
    expect(canvasBox).not.toBeNull();
    expect(canvasBox!.width).toBeGreaterThanOrEqual(1400);
    expect(canvasBox!.height).toBeGreaterThanOrEqual(850);

    // Verify no horizontal overflow on desktop
    const hasHorizScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizScroll).toBe(false);

    // 2. Test Hero visible immediately
    await expect(page.locator('#home h1')).toBeVisible();

    // 3. Test Magnetic button & Cursor Spotlight on desktop pointer move
    const ctaBox = await page.locator('#home button:has-text("See My Work")').boundingBox();
    expect(ctaBox).not.toBeNull();
    await page.mouse.move(ctaBox!.x + ctaBox!.width / 2 + 24, ctaBox!.y + ctaBox!.height / 2 + 10);
    await page.waitForTimeout(300);

    const mxVal = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--mx').trim()
    );
    expect(mxVal).toContain('px');

    const magneticTransform = await page
      .locator('#home button:has-text("See My Work")')
      .evaluate((el) => (el as HTMLElement).style.transform);
    expect(magneticTransform).toContain('translate3d');

    // 4. Test journey stations across full scroll range
    const stationLabels: Array<[string, string]> = [
      ['home', 'Home'],
      ['philosophy', 'Philosophy'],
      ['services', 'Services'],
      ['portfolio', 'Portfolio'],
      ['faq', 'FAQ'],
      ['about', 'About'],
      ['contact', 'Contact'],
    ];
    for (const [id, label] of stationLabels) {
      await page
        .locator(`nav[aria-label="Journey stations"] button[aria-label="Jump to ${label}"]`)
        .click();

      // Wait until smooth scroll and central camera damping settle cleanly on station
      await page.waitForFunction(
        (sid) => {
          const el = document.querySelector(`#${sid} > div`);
          return el ? parseFloat(getComputedStyle(el).opacity) >= 0.92 : false;
        },
        id,
        { timeout: 5000 }
      );
    }

    // Verify camera reached end of scroll range cleanly
    const finalProgress = await page.evaluate(
      () => window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    );
    expect(finalProgress).toBeGreaterThan(0.85);

    // Verify Contact form fields work cleanly
    await page.fill('#contact-name', 'TestStreamer');
    await page.fill('#contact-info', 'test@example.com');
    await page.fill('#contact-message', 'Looking for a full Twitch kit.');
    await expect(page.locator('#contact-name')).toHaveValue('TestStreamer');

    // 5. Jump back to Services and verify TiltCard 3D rotation
    await page.locator('header nav button:has-text("Services")').click();
    await page.waitForFunction(
      () => {
        const el = document.querySelector('#services > div');
        return el ? parseFloat(getComputedStyle(el).opacity) >= 0.95 : false;
      },
      undefined,
      { timeout: 5000 }
    );
    const firstServiceCard = page.locator('#services .card-tilt-surface').first();
    const cardBox = await firstServiceCard.boundingBox();
    expect(cardBox).not.toBeNull();
    await page.mouse.move(cardBox!.x + cardBox!.width * 0.85, cardBox!.y + cardBox!.height * 0.2);
    await page.waitForTimeout(300);
    const tiltTransform = await firstServiceCard.evaluate((el) => (el as HTMLElement).style.transform);
    expect(tiltTransform).toContain('rotateX');
    expect(tiltTransform).toContain('rotateY');

    // 6. Jump to Portfolio, switch project, and open TwitchModal
    await page.locator('header nav button:has-text("Portfolio")').click();
    await page.waitForFunction(
      () => {
        const el = document.querySelector('#portfolio > div');
        return el ? parseFloat(getComputedStyle(el).opacity) >= 0.95 : false;
      },
      undefined,
      { timeout: 5000 }
    );
    await page.locator('#portfolio button:has-text("BLAKKGHOST")').click();
    await expect(page.locator('#portfolio h3', { hasText: 'BLAKKGHOST' })).toBeVisible();
    await page.locator('#portfolio button:has-text("View Full Design")').click();
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    await page.locator('[role="dialog"] button[aria-label="Close channel preview"]').click();
    await expect(page.locator('[role="dialog"]')).toBeHidden();

    // 7. Jump to FAQ & toggle pricing question
    await page.locator('header nav button:has-text("FAQ")').click();
    await page.waitForFunction(
      () => {
        const el = document.querySelector('#faq > div');
        return el ? parseFloat(getComputedStyle(el).opacity) >= 0.95 : false;
      },
      undefined,
      { timeout: 5000 }
    );
    await page.locator('#faq button:has-text("What are your prices?")').click();
    await expect(page.locator('#faq strong:has-text("$50")')).toBeVisible();

    // 8. Verify no loaded images failed
    const brokenImgs = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src);
    });
    expect(brokenImgs).toEqual([]);

    expect(errors).toEqual([]);
    await context.close();
  });

  test('Mobile 360px touch: clean layout, no horizontal overflow, magnetic/spotlight disabled', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 360, height: 740 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1400);

    const hasHorizScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizScroll).toBe(false);

    // Cursor spotlight should not mount on touch devices
    await expect(page.locator('.cursor-spotlight')).toHaveCount(0);

    // Scroll to bottom and verify Contact form is reachable
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(900);
    await expect(page.locator('#contact form')).toBeVisible();

    expect(errors).toEqual([]);
    await context.close();
  });

  test('Fallbacks: prefers-reduced-motion & no-WebGL (?mode=2d) show all content in 2D cleanly', async ({
    browser,
  }) => {
    // 1. Reduced Motion test
    const rmContext = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    });
    const rmPage = await rmContext.newPage();
    await rmPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await rmPage.waitForTimeout(600);

    const rmClasses = await rmPage.locator('html').getAttribute('class');
    expect(rmClasses).toContain('mode-2d');
    await expect(rmPage.locator('[data-testid="flythrough-canvas-container"]')).toHaveCount(0);
    await expect(rmPage.locator('.fallback-2d-backdrop')).toBeVisible();

    const aboutOpacity = await rmPage
      .locator('#about > div')
      .evaluate((el) => parseFloat(getComputedStyle(el).opacity));
    expect(aboutOpacity).toBe(1);
    await rmContext.close();

    // 2. No-WebGL 2D fallback mode test
    const noGlContext = await browser.newContext({
      viewport: { width: 1280, height: 800 },
    });
    const noGlPage = await noGlContext.newPage();
    await noGlPage.goto(`${BASE_URL}/?mode=2d`, { waitUntil: 'domcontentloaded' });
    await noGlPage.waitForTimeout(600);

    const noGlClasses = await noGlPage.locator('html').getAttribute('class');
    expect(noGlClasses).toContain('mode-2d');
    await expect(noGlPage.locator('.fallback-2d-backdrop')).toBeVisible();
    await expect(noGlPage.locator('#portfolio')).toBeVisible();
    await expect(noGlPage.locator('#contact')).toBeVisible();
    await noGlContext.close();
  });
});
