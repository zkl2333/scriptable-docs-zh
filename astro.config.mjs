import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { buildApiSidebar } from './scripts/lib/api-sidebar.mjs';

const [githubOwner, githubRepository] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isGitHubUserSite = githubRepository === `${githubOwner}.github.io`;
const site = process.env.SITE_URL ?? (githubOwner ? `https://${githubOwner}.github.io` : undefined);
const base =
  process.env.BASE_PATH ??
  (githubRepository && !isGitHubUserSite ? `/${githubRepository}` : undefined);

export default defineConfig({
  site,
  base,
  // 悬停/触摸时预取站内链接，加快文档页间跳转
  prefetch: { prefetchAll: true },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    starlight({
      title: 'Scriptable 中文文档',
      description: 'Scriptable API 的中文翻译、结构优化与可验证快照',
      favicon: '/mark-light.svg',
      logo: {
        light: './src/assets/mark-light.svg',
        dark: './src/assets/mark-dark.svg',
      },
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
        en: {
          label: 'English snapshot',
          lang: 'en-US',
        },
      },
      lastUpdated: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      customCss: ['./src/styles/custom.css'],
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
      },
      sidebar: [
        {
          label: '项目指南',
          translations: { 'en-US': 'Project guide' },
          items: [
            { slug: 'guide/workflow' },
            { slug: 'guide/translation-policy' },
            { slug: 'guide/legal' },
          ],
        },
        {
          label: 'API 参考',
          translations: { 'en-US': 'API reference' },
          items: buildApiSidebar(),
        },
      ],
    }),
  ],
});
