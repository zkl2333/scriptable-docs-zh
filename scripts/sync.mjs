import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractDocument, parseFrontmatter, parseSitemap } from './lib/content.mjs';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = resolve(rootDir, 'src/content/docs');
const englishDir = resolve(contentDir, 'en/api');
const chineseDir = resolve(contentDir, 'api');
const dataDir = resolve(rootDir, 'data');
const upstreamDir = resolve(dataDir, 'upstream');
const baseURL = 'https://docs.scriptable.app/';
const sitemapURL = new URL('sitemap.xml', baseURL);
const concurrency = 6;

const fetchText = async (url) => {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'scriptable-docs-zh-sync/0.1' },
  });
  if (!response.ok) throw new Error(`${url} 返回 HTTP ${response.status}`);
  return response.text();
};

const slugFromURL = (url) => {
  const pathname = new URL(url).pathname.replace(/^\/+|\/+$/g, '');
  return pathname || 'overview';
};

const mapConcurrent = async (items, mapper) => {
  const results = new Array(items.length);
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await mapper(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
};

const readOptional = async (filePath) => {
  try {
    return await readFile(filePath, 'utf8');
  } catch {
    return null;
  }
};

const pageFrontmatter = (page) => [
  '---',
  `title: "${page.title.replaceAll('"', '\\"')}"`,
  `source: ${page.url}`,
  `upstreamLastModified: ${page.lastModified}`,
  `upstreamHash: ${page.hash}`,
  'translationStatus: source',
  '---',
  '',
].join('\n');

await mkdir(englishDir, { recursive: true });
await mkdir(chineseDir, { recursive: true });
await mkdir(upstreamDir, { recursive: true });

const sitemap = await fetchText(sitemapURL);
const sitemapPages = parseSitemap(sitemap);
if (sitemapPages.length === 0) throw new Error('官方 sitemap 没有可同步页面');

const pages = await mapConcurrent(sitemapPages, async (page) => {
  const document = extractDocument(await fetchText(page.url), page.url);
  return { ...page, ...document, slug: slugFromURL(page.url) };
});
pages.sort((left, right) => left.slug.localeCompare(right.slug, 'en'));

const expectedFiles = new Set();
for (const page of pages) {
  const fileName = `${page.slug}.md`;
  expectedFiles.add(fileName);
  await writeFile(
    resolve(englishDir, fileName),
    `${pageFrontmatter(page)}${page.markdown}\n`,
    'utf8'
  );
}

for (const fileName of await readdir(englishDir)) {
  if (fileName.endsWith('.md') && fileName !== 'index.md' && !expectedFiles.has(fileName)) {
    await unlink(resolve(englishDir, fileName));
  }
}

const translationPages = [];
for (const page of pages) {
  const translated = await readOptional(resolve(chineseDir, `${page.slug}.md`));
  const parsed = translated ? parseFrontmatter(translated) : null;
  const status = !parsed
    ? 'missing'
    : parsed.attributes.upstreamHash !== page.hash
      ? 'outdated'
      : parsed.attributes.translationStatus === 'reviewed'
        ? 'current'
        : parsed.attributes.translationStatus === 'draft'
          ? 'draft'
          : 'pending';
  translationPages.push({
    slug: page.slug,
    title: page.title,
    upstreamHash: page.hash,
    status,
  });
}

const manifest = {
  source: baseURL,
  sitemap: sitemapURL.href,
  latestOfficialUpdate: pages.map(({ lastModified }) => lastModified).sort().at(-1),
  pageCount: pages.length,
  pages: pages.map(({ slug, title, url, lastModified, hash }) => ({
    slug,
    title,
    url,
    lastModified,
    hash,
  })),
};
await writeFile(resolve(upstreamDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
await writeFile(
  resolve(dataDir, 'translation-status.json'),
  `${JSON.stringify({
    total: translationPages.length,
    current: translationPages.filter(({ status }) => status === 'current').length,
    draft: translationPages.filter(({ status }) => status === 'draft').length,
    pending: translationPages.filter(({ status }) => status === 'pending').length,
    outdated: translationPages.filter(({ status }) => status === 'outdated').length,
    missing: translationPages.filter(({ status }) => status === 'missing').length,
    pages: translationPages,
  }, null, 2)}\n`,
  'utf8'
);

console.log(`Synced ${pages.length} official pages; ${translationPages.filter(({ status }) => status === 'current').length} translations current.`);
