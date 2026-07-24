---
title: "Script"
description: "访问有关脚本的信息。"
source: https://docs.scriptable.app/script/
upstreamLastModified: 2024-11-27
upstreamHash: 53aa20cd2ff862f284efec56fdedae440808c6f7677e1fb2b59d252ba440af39
translationStatus: draft
---

访问有关脚本的信息。

允许访问当前正在运行的脚本的信息，并控制脚本执行的选定部分。

## +name

脚本的名称。

```js
static name(): string
```

---

## +complete

通知系统脚本已完成。

```js
static complete()
```

调用此函数以通知系统脚本已完成运行。

当脚本在 Siri 和 Shortcuts 应用中运行时，Scriptable 使用启发式方法确定脚本是否已完成。如果你发现脚本需要太长时间才能完成，可以手动调用 `complete` 函数来停止执行。请注意，这应该作为脚本执行的最后一个操作。

当脚本从共享表单运行时，`complete` 函数将完成执行并关闭呈现的视图。

---

## +setShortcutOutput

将脚本作为快捷指令操作运行时设置输出。

```js
static setShortcutOutput(value: any)
```

使用此函数将值传递给 Shortcuts 应用中的其他操作。输出可以是文本、数字、布尔值、字典或指向存储在 iCloud 中的文件的文件路径。

你也可以使用 JavaScript 的 `return` 关键字向快捷指令输出值。

### Parameters

**value**
_any_
要作为输出提供的值。

---

## +setWidget

设置要显示的组件。

```js
static setWidget(widget: any)
```

### Parameters

**widget**
_any_
要显示的组件。

---
