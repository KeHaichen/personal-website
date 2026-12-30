#!/usr/bin/env node
/**
 * Export the Chinese and English CV pages as A4 PDFs.
 *
 * Run after `pnpm build`:
 *   pnpm cv:pdf
 *
 * The script serves dist/ on a random localhost port, opens each CV page in
 * headless Chrome, and writes:
 *   public/cv/Haichen-Ke-CV-zh.pdf
 *   public/cv/Haichen-Ke-CV-en.pdf
 *
 * Chrome is expected at the standard Windows path, or set CHROME_PATH.
 */
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import puppeteer from 'puppeteer-core';
import { SITE_BASE } from '../site.config.mjs';

const ROOT = path.resolve('.');
const DIST = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'public', 'cv');
const BASE = SITE_BASE.replace(/\/$/, '');
const CHROME =
  process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

function startStaticServer() {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? '/', 'http://127.0.0.1');
      let relative = decodeURIComponent(url.pathname);
      if (BASE && (relative === BASE || relative.startsWith(`${BASE}/`))) {
        relative = relative.slice(BASE.length) || '/';
      }
      if (relative.endsWith('/')) relative += 'index.html';
      const filePath = path.resolve(DIST, `.${relative}`);
      if (!filePath.startsWith(DIST + path.sep) && filePath !== DIST) {
        response.writeHead(403);
        response.end('Forbidden');
        return;
      }
      const body = await readFile(filePath);
      response.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      response.end(body);
    } catch {
      response.writeHead(404);
      response.end('Not found');
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const { server, port } = await startStaticServer();
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
  });

  try {
    const targets = [
      { page: `${BASE}/cv/`, file: 'Haichen-Ke-CV-zh.pdf' },
      { page: `${BASE}/en/cv/`, file: 'Haichen-Ke-CV-en.pdf' },
    ];

    for (const target of targets) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1200, height: 900, deviceScaleFactor: 1 });
      const response = await page.goto(`http://127.0.0.1:${port}${target.page}`, {
        waitUntil: 'networkidle0',
        timeout: 60_000,
      });
      if (!response || response.status() >= 400) {
        throw new Error(`Failed to load ${target.page}: HTTP ${response?.status() ?? '?'}`);
      }
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images).map((image) =>
            image.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  image.addEventListener('load', resolve, { once: true });
                  image.addEventListener('error', resolve, { once: true });
                }),
          ),
        );
      });
      await new Promise((resolve) => setTimeout(resolve, 700));
      const output = path.join(OUT_DIR, target.file);
      await page.pdf({
        path: output,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        displayHeaderFooter: false,
      });
      console.log(`wrote ${path.relative(ROOT, output)}`);
      await page.close();
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
