import { expect, test as base } from '@playwright/test';
import { SITE_PROJECTS } from '@filipgutica/react-ui/site';
import { documents } from '../src/lib/pages';
import { expectHydrated, expectNoOverflow, routes } from './pages';

const test = base.extend<{ cleanPage: void }>({
  cleanPage: [async ({ context, page }, use) => {
    // The header fetches the published project list on every load; serve the installed library's own list so the live one cannot change a test.
    await context.route('https://filipgutica.github.io/react-ui/projects.json', (route) => route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: SITE_PROJECTS,
    }));
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' || (/hydration/i.test(message.text()) && message.type() === 'warning')) errors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.url().startsWith('http://127.0.0.1:4188/') && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    await use();
    expect(errors).toEqual([]);
  }, { auto: true }],
});

for (const width of [320, 390, 720, 801, 1280]) {
  test(`all pages and navigation work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/pluginbench/');
    const contents = page.getByRole('navigation', { name: 'On this page', exact: true });
    const contentsSummary = page.locator('.fg-site-contents__menu > summary');
    for (const route of routes) {
      await expectHydrated(page);
      if (width <= 800) await page.locator('.fg-site-rail__toggle').click();
      const nav = page.getByRole('navigation', { name: 'Documentation', exact: true });
      await expect(nav.getByRole('link')).toHaveText(routes.map(({ label }) => label));
      if (await contentsSummary.isVisible()) await contentsSummary.click();
      const sectionCount = await page.locator('main h2').count();
      await expect(contents).toHaveCount(sectionCount ? 1 : 0);
      await expect(contents.getByRole('link')).toHaveCount(sectionCount);
      await nav.getByRole('link', { name: route.label, exact: true }).click();
      await expect(page).toHaveURL(route.path);
      await expect(page).toHaveTitle(`${route.label} · PluginBench`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.heading);
      await expect(page.getByLabel('Project: PluginBench', { exact: true })).toBeVisible();
      const frame = await page.locator('.fg-site-docs').boundingBox();
      const header = await page.locator('.fg-site-header').boundingBox();
      const main = await page.locator('main').boundingBox();
      expect(header?.width ?? 0).toBeGreaterThan((frame?.width ?? Infinity) * 0.8);
      expect(main?.y ?? 0).toBeGreaterThanOrEqual((header?.y ?? 0) + (header?.height ?? Infinity));
      if (width > 800) {
        const rail = await page.locator('.fg-site-rail').boundingBox();
        expect(main?.x ?? 0).toBeGreaterThanOrEqual((rail?.x ?? 0) + (rail?.width ?? Infinity));
        expect(main?.width ?? 0).toBeGreaterThan(rail?.width ?? Infinity);
      }
      await expectNoOverflow(page);
      for (const region of await page.locator('main .table-scroll').all()) {
        expect(await region.evaluate((element) => element.clientWidth <= innerWidth)).toBe(true);
        // A table that scrolls sideways always has a visible cue above it.
        const scrollsWithoutCue = await region.evaluate((element) => {
          const cue = element.previousElementSibling;
          const cueVisible = cue?.classList.contains('table-cue') && getComputedStyle(cue).display !== 'none';
          return element.scrollWidth > element.clientWidth && !cueVisible;
        });
        expect(scrollsWithoutCue, `${route.path} table under ${await region.getAttribute('aria-labelledby')}`).toBe(false);
        // Row names stay whole: an identifier in a first column never breaks across lines.
        const splitNames = await region.locator('tbody td:first-child code').evaluateAll((codes) => codes
          .filter((code) => !/\s/.test(code.textContent ?? '') && code.getClientRects().length > 1)
          .map((code) => code.textContent));
        if (!await region.evaluate((element) => element.previousElementSibling?.classList.contains('table-cue'))) expect(splitNames).toEqual([]);
      }
    }
    await expectHydrated(page);
    if (width <= 800) {
      await page.locator('.fg-site-rail__toggle').click();
      const drawerNavs = page.getByRole('dialog').getByRole('navigation');
      await expect(drawerNavs).toHaveCount(2);
      await expect(drawerNavs.first()).toHaveAccessibleName('On this page');
      await expect(drawerNavs.last()).toHaveAccessibleName('Documentation');
      // The drawer's title and the page list's heading, and no third copy.
      await expect(page.getByRole('dialog').getByText('Documentation', { exact: true }).filter({ visible: true })).toHaveCount(2);
    } else if (await contentsSummary.isVisible()) {
      await contentsSummary.click();
    }
    const nav = page.getByRole('navigation', { name: 'Documentation', exact: true });
    await expect(nav.locator('[aria-current="page"]')).toHaveText('Measurement specification');
    await contents.getByRole('link', { name: 'Requirements', exact: true }).click();
    await expect(page).toHaveURL(/#requirements$/);
    await expect(page.locator('#requirements')).toBeInViewport();
    if (width <= 800) await expect(page.getByRole('dialog')).toHaveCount(0);
    // On phones the list leaves with the drawer, and reopening it scrolls back to the trigger.
    else await expect(contents.locator('[aria-current="location"]')).toHaveText('Requirements');
  });
}

test('every internal link and heading anchor resolves; document links stay on the site; repository links stay on GitHub', async ({ page }) => {
  const targets = new Map<string, Set<string>>();
  const links: string[] = [];
  for (const route of routes) {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    targets.set(new URL(page.url()).pathname, new Set(await page.locator('[id]').evaluateAll((elements) => elements.map(({ id }) => id))));
    links.push(...await page.locator('a[href]').evaluateAll((elements) => elements.map((element) => new URL(element.getAttribute('href') ?? '', location.href).href)));
  }
  for (const href of links) {
    const url = new URL(href, page.url());
    if (url.origin !== new URL(page.url()).origin) continue;
    expect(targets.has(url.pathname), href).toBe(true);
    if (url.hash) expect(targets.get(url.pathname)?.has(decodeURIComponent(url.hash.slice(1))), href).toBe(true);
  }
  // A published document must never be linked as its GitHub source file.
  const publishedSources = documents.map(({ source }) => `https://github.com/filipgutica/pluginbench/blob/main/${source}`);
  for (const route of routes) {
    await page.goto(route.path);
    const bodyLinks = await page.getByRole('main').locator('a[href]').evaluateAll((elements) => elements.map((element) => (element as HTMLAnchorElement).href));
    for (const href of bodyLinks) expect(publishedSources.some((source) => href.split('#')[0] === source), href).toBe(false);
  }
  const documentLinks = [
    { from: '/pluginbench/running-evaluations/', name: 'Configuration reference', href: '/pluginbench/config-reference/', heading: 'Configuration reference' },
    { from: '/pluginbench/reproduce/', name: 'coding CLI', href: '/pluginbench/running-evaluations/#verified-coding-clis', heading: 'Evaluation details' },
    { from: '/pluginbench/metrics/', name: 'running evaluations', href: '/pluginbench/running-evaluations/#compare-runs', heading: 'Evaluation details' },
  ];
  for (const { from, name, href, heading } of documentLinks) {
    await page.goto(from);
    const link = page.getByRole('main').getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await link.click();
    await expect(page).toHaveURL(new URL(href, page.url()).href);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    const fragment = new URL(href, page.url()).hash.slice(1);
    if (fragment) await expect(page.locator(`[id="${fragment}"]`)).toBeInViewport();
  }
  await page.goto('/pluginbench/running-evaluations/');
  await expect(page.getByRole('link', { name: 'the starter config', exact: true })).toHaveAttribute('href', 'https://github.com/filipgutica/pluginbench/blob/main/src/pluginbench/evaluation.example.yaml');
  await expect(page.getByRole('link', { name: 'Coverage profiles', exact: true })).toHaveAttribute('href', 'https://github.com/filipgutica/pluginbench/blob/main/docs/coverage-profiles/README.md');
  await expect(page.getByRole('link', { name: 'panel manifest', exact: true })).toHaveAttribute('href', 'https://github.com/filipgutica/pluginbench/blob/main/docs/evidence/deepswe-panel-20261109/manifest.json');
});

test('Config reference renders a readable GFM table that scrolls within the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/pluginbench/config-reference/');
  const region = page.getByRole('region', { name: 'Evaluation file', exact: true }).first();
  const table = region.getByRole('table');
  await expect(table.getByRole('columnheader')).toHaveText(['Key path', 'Type', 'Default', 'Required', 'Description']);
  await expect(table.getByRole('cell', { name: 'runner.harness', exact: true })).toBeVisible();
  expect(await region.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
  await region.scrollIntoViewIfNeeded();
  await region.focus();
  await expect(region).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  // The first column stays in view while the rest of the table scrolls under it.
  const regionBox = await region.boundingBox();
  const keyCell = await table.getByRole('cell', { name: 'runner.harness', exact: true }).boundingBox();
  expect(Math.abs((keyCell?.x ?? Infinity) - (regionBox?.x ?? 0))).toBeLessThan(1);
  await expect(page.getByText('Scroll the table sideways to see every column.').first()).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.getByText('Scroll the table sideways to see every column.').first()).toBeHidden();
  await expectNoOverflow(page);
});

test('Home installs from PyPI and copies the command', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/pluginbench/');
  const hero = page.locator('.fg-site-hero');
  await expect(hero.locator('pre')).toHaveText('pipx install pluginbench');
  await expect(hero.getByRole('button', { name: 'Copy code' })).toBeVisible();
  // The command fits without scrolling, at phone or desktop width.
  const scrollsSideways = () => hero.locator('pre').evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(await scrollsSideways()).toBe(false);
  await expect(page.getByRole('main').getByRole('link', { name: 'Full reference', exact: true })).toHaveAttribute('href', 'https://github.com/filipgutica/pluginbench#readme');
  await expectNoOverflow(page);
  await page.setViewportSize({ width: 1280, height: 900 });
  expect(await scrollsSideways()).toBe(false);
});

test('shared project menu, header links, and appearance picker work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/pluginbench/');
  await expect(page.getByRole('navigation', { name: 'Site links' }).getByRole('link')).toHaveText(['GitHub', 'Releases']);
  await expect(page.getByRole('navigation', { name: 'Project links' }).getByRole('link')).toHaveText(['Report an issue', 'Releases']);
  const trigger = page.getByLabel('Project: PluginBench', { exact: true });
  await trigger.click();
  const projects = page.getByRole('navigation', { name: 'Projects', exact: true });
  await expect(projects.getByRole('link')).toHaveText(['annoterm', 'wtree', 'devps', 'PluginBench', 'Workbench', 'Filip Stack', 'UI', 'React UI', 'Design system']);
  await expect(projects.locator('[aria-current="page"]')).toHaveText('PluginBench');
  await page.keyboard.press('Escape');
  await expect(projects).toBeHidden();
  await expect(trigger).toBeFocused();
  const expectTheme = async (theme: 'light' | 'dark') => {
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(page.locator('html')).toHaveCSS('color-scheme', theme);
  };
  await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
  await expectTheme('dark');
  await page.goto('/pluginbench/config-reference/');
  await expectTheme('dark');
  await page.getByRole('button', { name: 'Light theme', exact: true }).click();
  await expectTheme('light');
});

test('Markdown shell commands are command plates: $ on each command, none on continuations, and Copy', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/pluginbench/running-evaluations/');
  // Scrolling and the drawer re-render the frame island; the hydrated blocks must survive both.
  await page.locator('#judging').scrollIntoViewIfNeeded();
  await expectHydrated(page);
  await page.locator('.fg-site-rail__toggle').click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  const block = page.locator('.fg-code-block[data-command]').filter({ hasText: 'pluginbench judge prepare' });
  const prompts = await block.locator('.fg-code-block__line').evaluateAll((lines) => lines.map((line) => getComputedStyle(line, '::before').content.includes('$')));
  expect(prompts).toEqual([true, false, false, true, false, true]);
  await block.getByRole('button', { name: 'Copy code' }).click();
  await expect(block.getByRole('status')).toHaveText('Code copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe([
    'pluginbench judge prepare runs/r3=workflow-r3 runs/r2=workflow-main \\',
    '  --tasks task-a,task-b --exclude holdout-a,holdout-b \\',
    '  --criteria review-standard.md --seed 11 --output judging/r3',
    'pluginbench judge run judging/r3 --judge codex:gpt-6-astra:high \\',
    '  --judge claude:claude-opus-5-5:high --jobs 3',
    'pluginbench judge tally judging/r3',
  ].join('\n'));
});

test('Markdown source samples are library code blocks; JSON gets syntax colours', async ({ page }) => {
  await page.goto('/pluginbench/running-evaluations/');
  await expect(page.locator('[data-code-language="yaml"] > .fg-code-block:not([data-command])')).toHaveCount(6);
  const json = page.locator('[data-code-language="json"] .fg-code-block__pre');
  await expect(json.locator('span[style*="--color-syntax-string"]').first()).toBeVisible();
});

test('code blocks and tables are Tab stops only while they scroll', async ({ page }) => {
  const tabStop = (locator: ReturnType<typeof page.locator>) => locator.evaluate((element) => element.getAttribute('tabindex'));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/pluginbench/reproduce/');
  const shortCommand = page.locator('.fg-code-block__pre').filter({ hasText: 'pluginbench compare runs/testem-vanilla' });
  await expect.poll(() => tabStop(shortCommand)).toBeNull();
  await page.goto('/pluginbench/running-evaluations/');
  const narrowTable = page.getByRole('region', { name: 'Measurements, table 1 of 2', exact: true });
  await expect.poll(() => tabStop(narrowTable)).toBeNull();

  await page.setViewportSize({ width: 390, height: 900 });
  const longCommand = page.locator('.fg-code-block__pre').filter({ hasText: 'pluginbench judge prepare' });
  await expect.poll(() => tabStop(longCommand)).toBe('0');
  await page.goto('/pluginbench/config-reference/');
  await expect.poll(() => tabStop(page.getByRole('region', { name: 'Evaluation file', exact: true }))).toBe('0');
});

test('code blocks keep their height when Copy appears, so deep links do not drift', async ({ page, browser }) => {
  const heights = (target: typeof page) => target.locator('main .fg-code-block').evaluateAll((blocks) => blocks.map((block) => block.getBoundingClientRect().height));
  const staticContext = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4188' });
  const staticPage = await staticContext.newPage();
  await staticPage.goto('/pluginbench/running-evaluations/');
  const before = await heights(staticPage);
  await staticContext.close();
  await page.goto('/pluginbench/running-evaluations/');
  await expect(page.locator('[data-code-language]').getByRole('button', { name: 'Copy code' })).toHaveCount(11);
  expect(await heights(page)).toEqual(before);
});

test('the skip link scrolls back from a deep link to the start of the content', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/pluginbench/running-evaluations/#judging');
  await expectHydrated(page);
  await expect(page.locator('#judging')).toBeInViewport();
  const distanceFromStart = () => page.locator('main').evaluate((main) => Math.abs(main.getBoundingClientRect().top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)));
  expect(await distanceFromStart()).toBeGreaterThan(900);
  await page.getByRole('link', { name: 'Skip to content', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect.poll(distanceFromStart).toBeLessThan(1);
});

test('a deep link opened on a phone stops with its heading at the top of the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/pluginbench/reproduce/#one-public-task-vanilla-only');
  await expectHydrated(page);
  // The scroll glides, so check the place where it settles.
  await page.evaluate(() => new Promise<void>((resolve) => {
    let last = -1;
    let still = 0;
    const check = () => {
      still = scrollY === last ? still + 1 : 0;
      last = scrollY;
      if (scrollY > 0 && still > 20) resolve();
      else requestAnimationFrame(check);
    };
    check();
  }));
  const offset = await page.locator('#one-public-task-vanilla-only').evaluate((heading) => heading.getBoundingClientRect().top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
  expect(Math.abs(offset)).toBeLessThan(2);
});
