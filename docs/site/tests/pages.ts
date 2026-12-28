import { expect, type Page } from '@playwright/test';

export const routes = [
  { path: '/pluginbench/', label: 'Home', heading: 'Compare the guidance you give coding agents.' },
  { path: '/pluginbench/running-evaluations/', label: 'Evaluation details', heading: 'Evaluation details' },
  { path: '/pluginbench/config-reference/', label: 'Configuration reference', heading: 'Configuration reference' },
  { path: '/pluginbench/metrics/', label: 'Metrics glossary', heading: 'Metrics glossary' },
  { path: '/pluginbench/reproduce/', label: 'Reproduce an evaluation', heading: 'Reproduce an evaluation' },
  { path: '/pluginbench/measurement-spec/', label: 'Measurement specification', heading: 'Measurement specification' },
];

export const expectNoOverflow = async (page: Page) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
};

/** Astro removes `ssr` when it starts an island, and the library drops its no-JavaScript menu once React has drawn the frame. */
export const expectHydrated = async (page: Page) => {
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await expect(page.locator('.fg-site-rail__menu')).toHaveCount(0);
};
