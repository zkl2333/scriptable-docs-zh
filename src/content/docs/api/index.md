---
title: 中文 API 翻译进度
description: Scriptable 中文 API 的翻译顺序、审校规则与当前覆盖范围。
sidebar:
  order: 0
---

# 中文 API 翻译进度

中文 API 页面已建立“翻译中”占位页，并会按照使用频率进入翻译队列。占位页会直接指向对应的英文原文快照，避免将未审校内容当作正式译文。

优先级从组件渲染核心开始：

1. `ListWidget`、`WidgetStack`
2. `WidgetText`、`WidgetDate`、`WidgetImage`
3. `Color`、`Font`、`SFSymbol`
4. `DrawContext`、`Path`、几何类型
5. `Request`、`Keychain`、`FileManager`

每个页面只有在代码块校验通过且人工审校后，才会标记为正式中文译文。
