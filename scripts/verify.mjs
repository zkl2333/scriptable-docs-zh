import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractCodeBlocks,
  parseFrontmatter,
  sha256,
} from './lib/content.mjs';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(
  await readFile(resolve(rootDir, 'data/upstream/manifest.json'), 'utf8')
);
const glossary = JSON.parse(
  await readFile(resolve(rootDir, 'glossary/terms.json'), 'utf8')
);
const strict = process.argv.includes('--strict');
const failures = [];
const warnings = [];
let translatedCount = 0;
let pendingCount = 0;

const readOptional = async (filePath) => {
  try {
    return await readFile(filePath, 'utf8');
  } catch {
    return null;
  }
};

const glossarySources = new Set();
for (const entry of glossary.terms) {
  if (!entry.source || !entry.target) failures.push('术语表存在空 source 或 target');
  if (glossarySources.has(entry.source)) failures.push(`术语重复：${entry.source}`);
  glossarySources.add(entry.source);
}

for (const page of manifest.pages) {
  const englishPath = resolve(rootDir, `src/content/docs/en/api/${page.slug}.md`);
  const english = await readOptional(englishPath);
  if (!english) {
    failures.push(`缺少英文快照：${page.slug}`);
    continue;
  }
  const parsedEnglish = parseFrontmatter(english);
  if (parsedEnglish.attributes.upstreamHash !== page.hash) {
    failures.push(`英文 frontmatter 哈希不匹配：${page.slug}`);
  }
  if (sha256(parsedEnglish.body) !== page.hash) {
    failures.push(`英文正文被手工修改：${page.slug}`);
  }

  const chinesePath = resolve(rootDir, `src/content/docs/api/${page.slug}.md`);
  const chinese = await readOptional(chinesePath);
  if (!chinese) {
    const message = `缺少中文翻译：${page.slug}`;
    (strict ? failures : warnings).push(message);
    continue;
  }
  const parsedChinese = parseFrontmatter(chinese);
  const translationStatus = parsedChinese.attributes.translationStatus;
  if (parsedChinese.attributes.source !== page.url) {
    failures.push(`中文来源链接不匹配：${page.slug}`);
  }
  if (parsedChinese.attributes.upstreamHash !== page.hash) {
    const message = `中文翻译已过期：${page.slug}`;
    (strict ? failures : warnings).push(message);
  }
  if (translationStatus === 'pending') {
    pendingCount += 1;
    const message = `中文翻译进行中：${page.slug}`;
    (strict ? failures : warnings).push(message);
    continue;
  }
  if (translationStatus !== 'draft' && translationStatus !== 'reviewed') {
    failures.push(`中文翻译状态无效：${page.slug}`);
    continue;
  }
  translatedCount += 1;
  const englishBlocks = extractCodeBlocks(parsedEnglish.body);
  const chineseBlocks = extractCodeBlocks(parsedChinese.body);
  if (JSON.stringify(englishBlocks) !== JSON.stringify(chineseBlocks)) {
    failures.push(`中文代码块或 API 签名发生变化：${page.slug}`);
  }
}

warnings.slice(0, 12).forEach((warning) => console.warn(`WARN ${warning}`));
if (warnings.length > 12) console.warn(`WARN 另有 ${warnings.length - 12} 条未显示`);
if (failures.length > 0) {
  failures.forEach((failure) => console.error(`ERROR ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Verified ${manifest.pages.length} source pages, ${translatedCount} translations, ${pendingCount} pending, ${glossary.terms.length} glossary terms.`);
}
