# Scriptable 中文文档

面向中文开发者的 Scriptable API 文档工程：从官方站点同步正文，提取稳定的 API 结构，在不改动签名和代码的前提下进行汉化、解释增强与交叉链接整理，并通过 Astro + Starlight 构建双语静态站点。

> 当前仓库默认按私有研究项目使用。Scriptable 官方文档页面带有版权声明，尚未确认公开镜像和翻译再分发授权；公开部署前请先取得权利方许可。

## 工作流

```powershell
npm install
npm run docs:sync
npm run translate:init
npm run translate:queue
npm run verify
npm run dev
```

- `docs:sync`：读取官方 sitemap，清洗全部文档正文并生成英文快照。
- `translate:init`：为尚未建立的中文 API 页面创建“翻译中”占位页，并保留上游哈希和英文原文链接。
- `translate:queue`：根据上游哈希生成待翻译、待更新队列。
- `verify`：核对英文快照、中文 frontmatter、代码块和术语表。
- `verify:strict`：检查全部页面均有中文内容，且没有过期内容。

## 目录

```text
data/upstream/manifest.json   官方页面、更新时间与内容哈希
data/translation-status.json 翻译完成度
src/content/docs/en/api/      自动生成的英文正文（index.md 为手写入口）
src/content/docs/api/         中文 API 占位页与译文
src/content/docs/guide/       项目、翻译与版权指南
src/styles/                   Starlight 主题样式
glossary/terms.json           中英文术语和使用约束
prompts/translate.md          AI 翻译规则
scripts/                      同步、队列和校验脚本
```

## 翻译原则

1. API 标识符、类型签名和代码块原样保留。
2. 先准确翻译，再增加中文解释；增强内容必须标记为“译者说明”。
3. 同一术语全站保持一致，例如 Widget 译为“组件”、Stack 译为“堆栈”。
4. iOS 版本、默认值、限制与警告不可省略。
5. 上游变更后，旧翻译自动标记为 `outdated`，应根据维护者需要决定是否更新。

## GitHub Pages 部署

仓库包含 `.github/workflows/deploy-pages.yml`。推送到 `main` 后，GitHub Actions 会自动校验、构建并部署站点，也可以在 Actions 页面手动运行该工作流。

首次部署前，在仓库的 **Settings → Pages → Build and deployment** 中将 **Source** 设为 **GitHub Actions**。项目站点和 `<用户名>.github.io` 用户站点的路径会根据 `GITHUB_REPOSITORY` 自动配置；自定义域名可通过 `SITE_URL` 和 `BASE_PATH` 环境变量覆盖。

> 发布时请确认官方文档的镜像及翻译再分发授权；可运行 `npm run verify:strict` 检查中文内容完整性与上游更新状态。
