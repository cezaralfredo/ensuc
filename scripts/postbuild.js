import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://ensuc.com.br';
const distDir = path.resolve('dist');
const publicDir = path.resolve('public');
const srcPagesDir = path.resolve('src/pages');
const srcBlogDir = path.resolve('src/content/blog');

const EXCLUDED_FILES = new Set(['404.html']);

function walkHtmlFiles(dir, baseDir = dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(fullPath, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
      if (!EXCLUDED_FILES.has(relPath)) {
        results.push(relPath);
      }
    }
  }
  return results;
}

function getSourceLastMod(relHtmlPath, fallbackIso) {
  const slug = relHtmlPath.replace(/\.html$/, '');
  const candidates = [
    path.join(srcPagesDir, `${slug}.astro`),
    path.join(srcPagesDir, slug, 'index.astro'),
    path.join(srcBlogDir, `${slug}.md`),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return fs.statSync(candidate).mtime.toISOString();
    }
  }
  return fallbackIso;
}

function toCanonicalUrl(relHtmlPath) {
  if (relHtmlPath === 'index.html') return `${SITE_URL}/`;
  const cleanPath = relHtmlPath
    .replace(/\/index\.html$/, '')
    .replace(/\.html$/, '');
  return `${SITE_URL}/${cleanPath}`;
}

const nowIso = new Date().toISOString();
const htmlFiles = walkHtmlFiles(distDir);

const entries = htmlFiles
  .map((relPath) => ({
    loc: toCanonicalUrl(relPath),
    lastmod: getSourceLastMod(relPath, nowIso),
  }))
  .sort((a, b) => {
    if (a.loc === `${SITE_URL}/`) return -1;
    if (b.loc === `${SITE_URL}/`) return 1;
    const aIsArticle = a.loc.includes('/artigo-');
    const bIsArticle = b.loc.includes('/artigo-');
    if (aIsArticle !== bIsArticle) return aIsArticle ? 1 : -1;
    return a.loc.localeCompare(b.loc);
  });

const urlsetXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(
    (item) =>
      `  <url>\n    <loc>${item.loc}</loc>\n    <lastmod>${item.lastmod}</lastmod>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const sitemapIndexXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  '  <sitemap>',
  `    <loc>${SITE_URL}/sitemap.xml</loc>`,
  `    <lastmod>${nowIso}</lastmod>`,
  '  </sitemap>',
  '</sitemapindex>',
  '',
].join('\n');

const targets = [
  { name: 'sitemap.xml', content: urlsetXml },
  { name: 'sitemap-0.xml', content: urlsetXml },
  { name: 'sitemap-index.xml', content: sitemapIndexXml },
];

for (const { name, content } of targets) {
  fs.writeFileSync(path.join(distDir, name), content, 'utf8');
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, name), content, 'utf8');
  }
}

console.log(`✓ Sitemaps gerados automaticamente com ${entries.length} URLs (dist & public)`);
