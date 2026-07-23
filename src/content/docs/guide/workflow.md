---
title: 同步与翻译流程
description: 从官方同步到中文审校、验证和静态构建的完整流程。
---

# 同步与翻译流程

这个仓库把“获取官方内容”“中文翻译”和“解释增强”拆成独立阶段，避免 AI 改写 API 本身。

## 1. 同步官方正文

```powershell
npm run docs:sync
```

同步脚本读取官方 `sitemap.xml`，抓取每个页面的正文区域，转换为 Markdown，并记录正文哈希。生成的 `src/content/docs/en/api/` 禁止手工修改。

## 2. 建立中文入口

```powershell
npm run translate:init
```

该命令为缺失的中文 API 页面创建“翻译中”占位页。占位页包含来源链接、上游哈希和对应英文快照链接，但不包含未审校的 API 正文。

## 3. 生成翻译队列

```powershell
npm run translate:queue
```

队列优先处理组件开发最常用的 API，例如 `ListWidget`、`WidgetStack`、`WidgetText`、`Color` 和 `DrawContext`。新增或变化的官方页面会自动进入队列。

## 4. AI 初译与人工审校

使用 `prompts/translate.md` 作为固定提示词。AI 初稿使用：

```yaml
translationStatus: draft
```

人工核对默认值、限制、代码块和术语后，才能改为：

```yaml
translationStatus: reviewed
```

`translationStatus: pending` 表示页面仅为翻译入口，常规校验会将其统计为待翻译，严格校验会阻止其作为完整中文译本发布。

## 5. 验证与构建

```powershell
npm run verify
npm run docs:build
```

准备公开发布时使用 `npm run verify:strict`，它会拒绝缺失或过期的翻译。
