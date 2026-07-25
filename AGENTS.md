# 仓库协作指南

使用中文交流，Windows 环境优先使用 PowerShell 原生命令。

## 仓库目标

本仓库维护 Scriptable 官方 API 文档的结构化快照、中文翻译、术语表和静态文档站。它不是 Scriptable 官方项目。

## 内容边界

- `src/content/docs/en/api/` 中除 `index.md` 外均由 `npm run docs:sync` 自动生成，禁止手工编辑。
- `src/content/docs/api/` 存放中文内容；维护者可自行决定是否进行人工审校。
- 文档站使用 Astro + Starlight；内容页遵循 Starlight frontmatter 和内容集合约定。
- 首页是独立落地页 `src/pages/index.astro`（Tailwind v4，令牌在 `src/styles/landing.css`），不使用 Starlight 模板；文档页样式仍在 `src/styles/custom.css`。
- API 侧边栏由 `scripts/lib/api-sidebar.mjs` 按 `data/translation-status.json` 生成；新页面需要中文副标题时在该文件的分组映射中补充。
- 类名、属性名、方法名、参数、返回值和代码块必须与上游保持一致。
- AI 可以优化段落结构、示例说明和交叉链接，但不得擅自改变 API 语义或兼容性说明。
- 未确认官方文档再分发授权前，不要公开发布完整镜像。

## 验证

```powershell
npm run check
npm run docs:build
```

`npm run check` 会先执行 `verify:lock`（即 `npm ci --dry-run`）校验 lock 完整性。`package.json` 中的 `optionalDependencies`（@emnapi/core、@emnapi/runtime）是为绕过 npm 在 Windows 上漏写 wasm32 可选包依赖条目的 bug（npm/cli#4828）而显式声明的，不要删除。

中文文档新增或更新后，执行 `npm run verify:strict` 检查签名、翻译覆盖率与上游更新状态。
