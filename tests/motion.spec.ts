// tests/motion.spec.ts
import { test, expect } from '@playwright/test';

// Butterfly should move over time when motion is allowed
test('butterfly moves', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto('http://127.0.0.1:8080/');
	await page.waitForSelector('#butterfly');
	await page.waitForFunction(() => document.querySelector('#butterfly')?.getAttribute('data-animated') === '1');
	await page.waitForFunction(() => Number(document.querySelector('#butterfly')?.getAttribute('data-tick') || '0') > 5);
	const res = await page.evaluate(async () => {
		const b = document.querySelector('#butterfly') as HTMLElement | null;
		if (!b) return { error: 'No existe #butterfly' } as const;
		const animatedAttr = b.getAttribute('data-animated');
		if (animatedAttr !== '1') return { error: 'Animación no activa' } as const;
		const t0 = getComputedStyle(b).transform;
		// sample over ~1.5s to catch at least one keyframe
		await new Promise(r => setTimeout(r, 500));
		const t1 = getComputedStyle(b).transform;
		await new Promise(r => setTimeout(r, 700));
		const t2 = getComputedStyle(b).transform;
		const moved = (t0 !== t1) || (t1 !== t2) || (t0 !== t2);
		return { moved, samples: [t0, t1, t2] };
	});
	expect(res.error ?? null).toBeNull();
	expect(res.moved).toBe(true);
});
