#!/usr/bin/env node
/**
 * QA helper: capture real-viewport / full-page screenshots of the built site.
 *
 * Usage:
 *   node scripts/capture-previews.mjs
 *   PREVIEW_URL=http://127.0.0.1:4321 node scripts/capture-previews.mjs
 *
 * Chrome is expected at the standard Windows path, or set CHROME_PATH.
 * The script only writes into .preview/ and never touches source content.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import puppeteer from 'puppeteer-core';
import { SITE_BASE } from '../site.config.mjs';

const CHROME =
  process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.PREVIEW_URL || `http://127.0.0.1:4321${SITE_BASE}`;
const OUT = path.resolve('.preview');

const desktop = { width: 1440, height: 900, dpr: 1, mobile: false, fullPage: true };
const mobile = { width: 390, height: 844, dpr: 2, mobile: true, fullPage: true };

const shots = [
  { name: 'home-hero-desktop', path: '/', ...desktop, fullPage: false },
  { name: 'home-hero-dark', path: '/', ...desktop, fullPage: false, scheme: 'dark' },
  { name: 'home-desktop', path: '/', ...desktop },
  { name: 'home-dark', path: '/', ...desktop, scheme: 'dark' },
  { name: 'home-mobile', path: '/', ...mobile },
  { name: '404-desktop', path: '/404.html', ...desktop },
  { name: '404-dark', path: '/404.html', ...desktop, scheme: 'dark' },
  { name: '404-mobile', path: '/404.html', ...mobile },
  { name: 'research-desktop', path: '/research/', ...desktop },
  { name: 'research-dark', path: '/research/', ...desktop, scheme: 'dark' },
  { name: 'research-mobile', path: '/research/', ...mobile },
  { name: 'project-ferritin-desktop', path: '/research/ferritin-sirna-delivery/', ...desktop },
  { name: 'project-ferritin-dark', path: '/research/ferritin-sirna-delivery/', ...desktop, scheme: 'dark' },
  { name: 'project-ferritin-mobile', path: '/research/ferritin-sirna-delivery/', ...mobile },
  { name: 'notebook-desktop', path: '/notebook/', ...desktop },
  { name: 'notebook-dark', path: '/notebook/', ...desktop, scheme: 'dark' },
  { name: 'notebook-mobile', path: '/notebook/', ...mobile },
  { name: 'note-desktop', path: '/notebook/why-heterochromatin/', ...desktop },
  { name: 'note-dark', path: '/notebook/why-heterochromatin/', ...desktop, scheme: 'dark' },
  { name: 'note-mobile', path: '/notebook/why-heterochromatin/', ...mobile },
  { name: 'cv-desktop', path: '/cv/', ...desktop },
  { name: 'cv-dark', path: '/cv/', ...desktop, scheme: 'dark' },
  { name: 'cv-mobile', path: '/cv/', ...mobile },
  { name: 'home-en-desktop', path: '/en/', ...desktop },
  { name: 'research-en-desktop', path: '/en/research/', ...desktop },
  { name: 'cv-en-desktop', path: '/en/cv/', ...desktop },
  { name: 'note-en-desktop', path: '/en/notebook/why-heterochromatin/', ...desktop },
];

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
  });

  for (const shot of shots) {
    const page = await browser.newPage();
    await page.setViewport({
      width: shot.width,
      height: shot.height,
      deviceScaleFactor: shot.dpr,
      isMobile: shot.mobile,
      hasTouch: shot.mobile,
    });
    await page.emulateMediaFeatures([
      { name: 'prefers-color-scheme', value: shot.scheme || 'light' },
    ]);
    const response = await page.goto(`${BASE}${shot.path}`, {
      waitUntil: 'networkidle0',
      timeout: 60_000,
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.race([
        Promise.all(
          Array.from(document.images).map((image) =>
            image.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  image.addEventListener('load', resolve, { once: true });
                  image.addEventListener('error', resolve, { once: true });
                }),
          ),
        ),
        new Promise((resolve) => setTimeout(resolve, 5000)),
      ]);
    });
    await new Promise((resolve) => setTimeout(resolve, 900));
    const metrics = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
    }));
    await page.screenshot({
      path: path.join(OUT, `${shot.name}.png`),
      fullPage: shot.fullPage,
    });
    const overflow = metrics.scrollWidth > metrics.innerWidth ? '  <-- HORIZONTAL OVERFLOW' : '';
    console.log(
      `${shot.name}: ${response?.status() ?? '?'} ${metrics.innerWidth}w / ${metrics.scrollWidth}sw / ${metrics.scrollHeight}h${overflow}`,
    );
    await page.close();
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
