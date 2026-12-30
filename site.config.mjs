// Shared deployment configuration for the site and its helper scripts.
// Primary host: Netlify, served from the domain root
//   https://kehaichen.netlify.app/
// GitHub Pages is kept as an optional mirror at the project subpath below.
// The GitHub Actions workflow sets SITE_BASE/SITE_ORIGIN explicitly for that
// build; local builds and Netlify builds default to the domain root.
const origin = process.env.SITE_ORIGIN || 'https://kehaichen.netlify.app';
const repo = process.env.SITE_REPO || 'personal-website';
const rawBase = process.env.SITE_BASE || '/';
const base = rawBase === '/' ? '/' : rawBase.replace(/\/+$/, '');

export const SITE_ORIGIN = origin;
export const SITE_REPO = repo;
export const SITE_BASE = base;
export const SITE_URL = base === '/' ? `${origin}/` : `${origin}${base}/`;
