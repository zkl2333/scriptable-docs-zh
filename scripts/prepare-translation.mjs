import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = resolve(rootDir, 'data');
const status = JSON.parse(await readFile(resolve(dataDir, 'translation-status.json'), 'utf8'));
const priorityOrder = [
  'listwidget',
  'widgetstack',
  'widgettext',
  'widgetdate',
  'widgetimage',
  'widgetspacer',
  'color',
  'font',
  'sfsymbol',
  'drawcontext',
  'path',
  'lineargradient',
  'request',
  'keychain',
  'filemanager',
  'script',
  'config',
  'args',
];
const rank = new Map(priorityOrder.map((slug, index) => [slug, index]));
const queue = status.pages
  .filter(({ status: pageStatus }) => pageStatus !== 'current')
  .sort((left, right) => {
    const leftRank = rank.get(left.slug) ?? Number.MAX_SAFE_INTEGER;
    const rightRank = rank.get(right.slug) ?? Number.MAX_SAFE_INTEGER;
    return leftRank - rightRank || left.slug.localeCompare(right.slug, 'en');
  })
  .map((page, index) => ({
    order: index + 1,
    ...page,
    sourceFile: `src/content/docs/en/api/${page.slug}.md`,
    targetFile: `src/content/docs/api/${page.slug}.md`,
  }));

await mkdir(dataDir, { recursive: true });
await writeFile(
  resolve(dataDir, 'translation-queue.json'),
  `${JSON.stringify({ total: queue.length, pages: queue }, null, 2)}\n`,
  'utf8'
);
console.log(`Prepared ${queue.length} translation tasks.`);
