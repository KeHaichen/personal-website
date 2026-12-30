#!/usr/bin/env node
/**
 * Small behavioural QA pass for the built site.
 *
 * Run with the static preview server already listening:
 *   node scripts/qa.mjs
 *
 * Checks page responses, internal links, image loading, notebook tag filters,
 * the footer copy-email button, language switching, and CV PDF downloads.
 */
import process from 'node:process';
import puppeteer from 'puppeteer-core';
import { SITE_BASE } from '../site.config.mjs';

const CHROME =
  process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.PREVIEW_URL || `http://127.0.0.1:4321${SITE_BASE}`;
const ORIGIN = new URL(BASE).origin;
const BASE_PATH = new URL(BASE).pathname.replace(/\/$/, '');
const SITE_ROOT = `${ORIGIN}${BASE_PATH}`;
const HOME_PATH = BASE_PATH ? `${BASE_PATH}/` : '/';

const checks = [];
function check(name, ok, detail = '') {
  checks.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${detail}` : ''}`);
}

const PAGES = [
  '/',
  '/research/',
  '/research/ferritin-sirna-delivery/',
  '/research/cbass-pnp-saved/',
  '/notebook/',
  '/notebook/why-heterochromatin/',
  '/cv/',
  '/en/',
  '/en/research/',
  '/en/research/ferritin-sirna-delivery/',
  '/en/research/cbass-pnp-saved/',
  '/en/notebook/',
  '/en/notebook/why-heterochromatin/',
  '/en/cv/',
  '/404.html',
];

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const context = browser.defaultBrowserContext();
  await context.overridePermissions(ORIGIN, ['clipboard-read', 'clipboard-write']);

  const internalLinks = new Set();
  const imageIssues = [];
  const portraitRoutes = [];

  for (const route of PAGES) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    const response = await page.goto(`${BASE}${route}`, {
      waitUntil: 'networkidle0',
      timeout: 60_000,
    });
    check(`GET ${route}`, response?.status() === 200, `HTTP ${response?.status() ?? '?'}`);

    const data = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href]'))
        .map((anchor) => anchor.getAttribute('href') || '')
        .filter((href) => href.startsWith('/') && !href.startsWith('//'));
      const images = Array.from(document.images).map((image) => ({
        src: image.getAttribute('src') || '',
        complete: image.complete,
        width: image.naturalWidth,
      }));
      return {
        title: document.title,
        lang: document.documentElement.lang,
        links,
        images,
      };
    });
    data.links.forEach((href) => internalLinks.add(href));
    for (const image of data.images) {
      if (!image.complete || image.width === 0) {
        imageIssues.push(`${route} -> ${image.src}`);
      }
      if (image.src.includes('portrait')) portraitRoutes.push(route);
    }
    await page.close();
  }

  check('all <img> elements load', imageIssues.length === 0, imageIssues.join('; '));
  check(
    'portrait appears only on CV pages',
    portraitRoutes.length === 2 &&
      portraitRoutes.every((route) => route === '/cv/' || route === '/en/cv/'),
    portraitRoutes.join(', ') || 'not found',
  );

  // Internal link and asset responses.
  const broken = [];
  for (const href of [...internalLinks].sort()) {
    try {
      const response = await fetch(`${ORIGIN}${href}`, { redirect: 'manual' });
      if (response.status >= 400) broken.push(`${href} (${response.status})`);
    } catch (error) {
      broken.push(`${href} (${error.message})`);
    }
  }
  check('internal links resolve', broken.length === 0, broken.join('; '));

  // CV PDF downloads.
  for (const pdf of ['/cv/Haichen-Ke-CV-zh.pdf', '/cv/Haichen-Ke-CV-en.pdf']) {
    const response = await fetch(`${SITE_ROOT}${pdf}`);
    const buffer = await response.arrayBuffer();
    const contentType = response.headers.get('content-type') || '';
    check(
      `PDF ${pdf}`,
      response.status === 200 && buffer.byteLength > 100_000 && contentType.includes('pdf'),
      `HTTP ${response.status}, ${buffer.byteLength} bytes, ${contentType}`,
    );
  }

  // Notebook tag filtering.
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`${BASE}/notebook/`, { waitUntil: 'networkidle0' });
    const visibleRows = () =>
      page.$$eval('[data-note-tags]', (rows) =>
        rows.filter((row) => !row.hasAttribute('hidden')).length,
      );
    const emptyVisible = () =>
      page.$eval('[data-filter-empty]', (element) => !element.hasAttribute('hidden'));

    await page.click('[data-filter="learning"]');
    check('tag filter: learning shows empty state', (await visibleRows()) === 0 && (await emptyVisible()));
    await page.click('[data-filter="research"]');
    check('tag filter: research shows the note', (await visibleRows()) === 1 && !(await emptyVisible()));
    await page.click('[data-filter="all"]');
    check('tag filter: all restores the note', (await visibleRows()) === 1 && !(await emptyVisible()));
    await page.close();
  }

  // Copy-email button + clipboard.
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    await page.click('[data-copy-email]');
    await new Promise((resolve) => setTimeout(resolve, 350));
    const label = await page.$eval('[data-copy-label]', (element) => element.textContent || '');
    let clipboard = '';
    try {
      clipboard = await page.evaluate(() => navigator.clipboard.readText());
    } catch {
      clipboard = '';
    }
    check('copy email updates label', label.includes('已复制'), label);
    check('copy email writes clipboard', clipboard === '2742017488@qq.com', clipboard);
    await page.close();
  }

  // Language switch on home.
  {
    const page = await browser.newPage();
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    const href = await page.$eval('a[hreflang="en"]', (anchor) => anchor.getAttribute('href'));
    const expectedEn = `${BASE_PATH}/en/`;
    check(`language switch points to ${expectedEn}`, href === expectedEn, String(href));
    await page.goto(`${BASE}/en/`, { waitUntil: 'networkidle0' });
    const backHref = await page.$eval('a[hreflang="zh-CN"]', (anchor) => anchor.getAttribute('href'));
    check(`language switch returns to ${HOME_PATH}`, backHref === HOME_PATH, String(backHref));
    await page.close();
  }

  // Dark mode: theme tokens and the dark hero artwork.
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
    const dark = await page.evaluate(() => ({
      body: getComputedStyle(document.body).backgroundColor,
      hero: getComputedStyle(document.querySelector('.hero')).backgroundColor,
      heroSrc: document.querySelector('.hero-art')?.currentSrc || '',
      accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
    }));
    check(
      'dark mode switches theme and hero artwork',
      dark.body === 'rgb(14, 15, 16)' &&
        dark.hero === 'rgb(15, 16, 17)' &&
        dark.heroSrc.includes('hero-nucleosome-dark') &&
        dark.accent === '#5cc8bb',
      JSON.stringify(dark),
    );
    await page.close();
  }

  // Mobile layouts stay within the viewport.
  for (const route of ['/', '/research/', '/notebook/', '/cv/', '/notebook/why-heterochromatin/']) {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle0' });
    const metrics = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    check(`no horizontal overflow at 390px ${route}`, metrics.scrollWidth <= metrics.innerWidth, `${metrics.scrollWidth}/${metrics.innerWidth}`);
    await page.close();
  }

  await browser.close();

  const failed = checks.filter((item) => !item.ok);
  console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
  if (failed.length) {
    console.error('Failed checks:');
    for (const item of failed) console.error(`- ${item.name}: ${item.detail}`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
