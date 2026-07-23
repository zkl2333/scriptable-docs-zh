# 仓库协作指南

使用中文交流，Windows 环境优先使用 PowerShell 原生命令。

## 仓库目标

本仓库维护 Scriptable 官方 API 文档的结构化快照、中文翻译、术语表和静态文档站。它不是 Scriptable 官方项目。

## 内容边界

- `src/content/docs/en/api/` 中除 `index.md` 外均由 `npm run docs:sync` 自动生成，禁止手工编辑。
- `src/content/docs/api/` 存放人工审校后的中文内容。
- 文档站使用 Astro + Starlight；内容页遵循 Starlight frontmatter 和内容集合约定。
- 类名、属性名、方法名、参数、返回值和代码块必须与上游保持一致。
- AI 可以优化段落结构、示例说明和交叉链接，但不得擅自改变 API 语义或兼容性说明。
- 未确认官方文档再分发授权前，不要公开发布完整镜像。

## 验证

```powershell
npm run check
npm run docs:build
```

中文文档新增或更新后，执行 `npm run verify:strict` 检查签名与翻译覆盖率。
