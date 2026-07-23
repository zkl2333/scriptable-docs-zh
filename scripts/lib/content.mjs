import { createHash } from 'node:crypto';

export const decodeEntities = (value) =>
  String(value)
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&para;', '');

export const stripTags = (value) =>
  decodeEntities(String(value).replace(/<[^>]+>/g, ''))
    .replace(/[ \t]+\n/g, '\n')
    .trim();

const normalizeLink = (href, pageURL) => {
  if (!href || href.startsWith('#')) return href;
  try {
    return new URL(decodeEntities(href), pageURL).href;
  } catch {
    return decodeEntities(href);
  }
};

export const articleToMarkdown = (article, pageURL) => {
  const codeBlocks = [];
  let markdown = article
    .replace(/<a\b[^>]*class="[^"]*headerlink[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '')
    .replace(/<div\b[^>]*class="[^"]*codehilite[^"]*"[^>]*>[\s\S]*?<pre[^>]*>([\s\S]*?)<\/pre>[\s\S]*?<\/div>/gi, (_, code) => {
      const token = `@@CODE_BLOCK_${codeBlocks.length}@@`;
      codeBlocks.push(`\n\n\`\`\`js\n${stripTags(code)}\n\`\`\`\n\n`);
      return token;
    })
    .replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, code) => {
      const token = `@@CODE_BLOCK_${codeBlocks.length}@@`;
      codeBlocks.push(`\n\n\`\`\`\n${stripTags(code)}\n\`\`\`\n\n`);
      return token;
    })
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, text) => `\n# ${stripTags(text)}\n`)
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, text) => `\n## ${stripTags(text)}\n`)
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, text) => `\n### ${stripTags(text)}\n`)
    .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, text) => `\n#### ${stripTags(text)}\n`)
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, text) => `\`${stripTags(text).replaceAll('`', '\\`')}\``)
    .replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, text) => `**${stripTags(text)}**`)
    .replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, text) => `_${stripTags(text)}_`)
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
      const label = stripTags(text);
      return label ? `[${label}](${normalizeLink(href, pageURL)})` : '';
    })
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, text) => `\n- ${stripTags(text)}`)
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, text) => `\n\n${stripTags(text)}\n\n`)
    .replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<hr\s*\/?\s*>/gi, '\n\n---\n\n')
    .replace(/<[^>]+>/g, '');

  markdown = decodeEntities(markdown);
  codeBlocks.forEach((block, index) => {
    markdown = markdown.replace(`@@CODE_BLOCK_${index}@@`, block);
  });
  return markdown
    .replace(/^[ \t]+|[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

export const extractDocument = (html, pageURL) => {
  const article = html.match(/<article\b[^>]*class="[^"]*md-content__inner[^"]*"[^>]*>([\s\S]*?)<\/article>/i)?.[1];
  if (!article) throw new Error(`${pageURL} 未找到官方文档正文`);
  const title = stripTags(article.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || pageURL);
  const markdown = articleToMarkdown(article, pageURL).replace(/^# [^\n]+\n+/, '');
  return { title, markdown, hash: sha256(markdown) };
};

export const parseSitemap = (xml) =>
  [...String(xml).matchAll(/<url>[\s\S]*?<loc>(.*?)<\/loc>[\s\S]*?<lastmod>(.*?)<\/lastmod>[\s\S]*?<\/url>/g)]
    .map((match) => ({ url: decodeEntities(match[1]), lastModified: match[2] }));

export const sha256 = (value) =>
  createHash('sha256').update(String(value)).digest('hex');

export const parseFrontmatter = (markdown) => {
  const match = String(markdown).match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return { attributes: {}, body: String(markdown) };
  const attributes = Object.fromEntries(match[1].split('\n').flatMap((line) => {
    const separator = line.indexOf(':');
    if (separator < 0) return [];
    const key = line.slice(0, separator).trim();
    const raw = line.slice(separator + 1).trim();
    const value = raw.replace(/^['"]|['"]$/g, '');
    return [[key, value]];
  }));
  return { attributes, body: String(markdown).slice(match[0].length).trim() };
};

export const extractCodeBlocks = (markdown) =>
  [...String(markdown).matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((match) => match[1].trim());
