import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = resolve(rootDir, 'src/content/docs/api');
const manifest = JSON.parse(
  await readFile(resolve(rootDir, 'data/upstream/manifest.json'), 'utf8')
);

const readOptional = async (filePath) => {
  try {
    return await readFile(filePath, 'utf8');
  } catch {
    return null;
  }
};

const escapeYaml = (value) => String(value).replaceAll('"', '\\"');
const placeholder = (page) => `---
title: "${escapeYaml(page.title)}（翻译中）"
description: "${escapeYaml(page.title)} 的中文翻译正在进行中。"
source: ${page.url}
upstreamLastModified: ${page.lastModified}
upstreamHash: ${page.hash}
translationStatus: pending
---

# ${page.title}

> 中文翻译正在进行中。本页尚未完成翻译和人工审校；请先阅读[英文原文快照](../../en/api/${page.slug}/)。
`;

await mkdir(contentDir, { recursive: true });
let created = 0;
let existing = 0;
for (const page of manifest.pages) {
  const target = resolve(contentDir, `${page.slug}.md`);
  if (await readOptional(target)) {
    existing += 1;
    continue;
  }
  await writeFile(target, placeholder(page), 'utf8');
  created += 1;
}

console.log(`Created ${created} translation placeholders; kept ${existing} existing pages.`);
