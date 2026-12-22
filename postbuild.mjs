import { copyFileSync, writeFileSync } from 'node:fs';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = (process.env.VITE_SITE_URL || (host ? `https://${host}` : '')).replace(/\/$/, '');
const paths = ['/', '/shop', '/about', '/contact', '/delivery', '/privacy', '/terms'];

copyFileSync('og.jpg', 'dist/og.jpg');
if (base) {
  const urls = paths.map((p) => `<url><loc>${base}${p}</loc></url>`).join('');
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
}
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`);
