---
title: 同步与翻译流程
description: 从官方同步到中文翻译、验证和静态构建的完整流程。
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

该命令为缺失的中文 API 页面创建“翻译中”占位页。占位页包含来源链接、上游哈希和对应英文快照链接，便于后续补充译文。

## 3. 生成翻译队列

```powershell
npm run translate:queue
```

队列优先处理组件开发最常用的 API，例如 `ListWidget`、`WidgetStack`、`WidgetText`、`Color` 和 `DrawContext`。新增或变化的官方页面会自动进入队列。

## 4. 翻译状态

使用 `prompts/translate.md` 作为固定提示词。译文可使用以下状态：

```yaml
translationStatus: draft
```

`draft` 表示已提供中文译文。维护者如需记录额外核对，可选择改为：

```yaml
translationStatus: reviewed
```

`reviewed` 是维护状态标记，不是发布前提。`translationStatus: pending` 表示页面仅为翻译入口；严格校验会将其视为缺少完整中文内容。

## 5. 验证与构建

```powershell
npm run verify
npm run docs:build
```

需要检查覆盖情况时使用 `npm run verify:strict`，它会拒绝缺失或过期的翻译。
