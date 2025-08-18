import { test, expect } from '@playwright/test';

test('CLS remains zero and hero stays in place', async ({ page }) => {
	await page.goto('http://127.0.0.1:8080/');
	const before = await page.evaluate(() => document.querySelector('.hero')?.getBoundingClientRect().top ?? null);
	await page.waitForTimeout(1000);
	const after = await page.evaluate(() => document.querySelector('.hero')?.getBoundingClientRect().top ?? null);
	expect(before).not.toBeNull();
	expect(after).not.toBeNull();
	expect(Math.abs((after as number) - (before as number))).toBeLessThan(2);
});

test('approx FPS is sensible (>= 50)', async ({ page }) => {
	await page.goto('http://127.0.0.1:8080/');
	const result = await page.evaluate(async () => {
		const frames = 60;
		const t0 = performance.now();
		for (let i = 0; i < frames; i++) {
			// eslint-disable-next-line no-await-in-loop
			await new Promise(r => requestAnimationFrame(r));
		}
		const t1 = performance.now();
		const fps = Math.round(frames / ((t1 - t0) / 1000));
		return { fps };
	});
	expect(result.fps).toBeGreaterThanOrEqual(50);
});

test('sanity check: DOM + module loaded', async ({ page }) => {
	await page.goto('http://127.0.0.1:8080/');
	const res = await page.evaluate(() => {
		const okScript = !!document.querySelector('script[type="module"][src*="assets/js/main.js"]');
		const okPath = !!document.querySelector('#path');
		const okButterfly = !!document.querySelector('#butterfly');
		const year = (document.getElementById('year')?.textContent) || null;
		return { okScript, okPath, okButterfly, year };
	});
	expect(res.okScript).toBe(true);
	expect(res.okPath).toBe(true);
	expect(res.okButterfly).toBe(true);
});


