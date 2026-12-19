// Build-time prerender: writes one real HTML file per route into dist/.
// Each file has its own title, description, canonical and page markup, so
// Google sees unique pages even before it runs JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const SITE_URL = 'https://discren.vercel.app';

const routes = [
  '/',
  '/about',
  '/capabilities',
  '/work',
  '/process',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
];

const esc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const { render } = await import(pathToFileURL(ssrEntry).href);

function setTag(html, pattern, tag) {
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function buildPage(templateHtml, appHtml, seo, route) {
  let html = templateHtml;
  const title = seo?.title || 'B2B Apparel & Garment Printing in Mumbai | DISCREN';
  const description = seo?.description || '';
  const canonicalPath = seo?.canonicalPath || route;
  const cleanPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_URL}${cleanPath}`;
  const image = seo?.ogImage || '/images/home-hero-image.webp';
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;

  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);

  const meta = (attr, name, content) =>
    `<meta ${attr}="${name}" content="${esc(content)}" />`;

  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, meta('name', 'description', description));
  html = setTag(
    html,
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    meta('name', 'robots', seo?.noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
  );
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, meta('property', 'og:title', title));
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, meta('property', 'og:description', description));
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, meta('property', 'og:url', canonicalUrl));
  html = setTag(html, /<meta property="og:image" content="[^"]*"\s*\/?>/, meta('property', 'og:image', imageUrl));
  html = setTag(html, /<meta property="og:image:alt" content="[^"]*"\s*\/?>/, meta('property', 'og:image:alt', seo?.ogImageAlt || ''));
  html = setTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, meta('name', 'twitter:title', title));
  html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, meta('name', 'twitter:description', description));
  html = setTag(html, /<meta name="twitter:image" content="[^"]*"\s*\/?>/, meta('name', 'twitter:image', imageUrl));

  // One canonical tag per page.
  html = html.replace(/\s*<link rel="canonical"[^>]*>/g, '');
  html = html.replace('</head>', `    <link rel="canonical" href="${esc(canonicalUrl)}" />\n  </head>`);

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

for (const route of routes) {
  const { html: appHtml, seo } = await render(route);
  if (!seo?.title) {
    throw new Error(`No SEO data collected for ${route}. Prerender stopped.`);
  }
  const page = buildPage(template, appHtml, seo, route);
  const outFile =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page);
  console.log(`prerendered ${route} -> ${path.relative(root, outFile)} (${page.length} bytes)`);
}
