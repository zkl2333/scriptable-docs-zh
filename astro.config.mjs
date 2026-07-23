import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Scriptable 中文文档',
      description: 'Scriptable API 的中文翻译、结构优化与可验证快照',
      favicon: '/mark-light.svg',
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
          items: [{ autogenerate: { directory: 'api' } }],
        },
      ],
    }),
  ],
});
