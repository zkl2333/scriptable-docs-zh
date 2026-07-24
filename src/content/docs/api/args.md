---
title: "args"
description: "传递给脚本的参数。"
source: https://docs.scriptable.app/args/
upstreamLastModified: 2024-11-27
upstreamHash: de47b83ba225f2fe4d41f7cf55359954ee908adb867b8f0b3f78b285f07628f9
translationStatus: draft
---

传递给脚本的参数。

当脚本从共享表单执行时，参数会传递给脚本。你可以从脚本设置中指定脚本支持的参数类型。

## length

共享表单提供的参数数量。

_只读。_

在版本 1.3 中已弃用。请改用你感兴趣的数据类型数组的 length 属性。

从共享表单传递给脚本的参数数量。

```js
length: number
```

---

## all

共享表单提供的所有参数。

_只读。_

在版本 1.3 中已弃用。请改用你感兴趣的数据类型数组。

共享表单提供的所有参数。

```js
all: [any]
```

---

## plainTexts

共享表单或快捷指令操作提供的纯文本。

_只读。_

从共享表单或快捷指令操作传递给脚本的所有纯文本。

如果你在脚本设置中启用了"文本"作为共享表单输入，则脚本可以从系统中任何共享纯文本的共享表单运行。

```js
plainTexts: [string]
```

---

## urls

共享表单或快捷指令操作提供的 URL。

_只读。_

从共享表单或快捷指令操作传递给脚本的所有 URL。

如果你在脚本设置中启用了"URL"作为共享表单输入，则脚本可以从系统中任何共享 URL 的共享表单运行。

```js
urls: [string]
```

---

## fileURLs

共享表单或快捷指令操作提供的文件 URL。

_只读。_

从共享表单或快捷指令操作传递给脚本的所有文件 URL。

如果你在脚本设置中启用了"文件 URL"作为共享表单输入，则脚本可以从系统中任何共享指向文件的 URL 的共享表单运行。

当从共享表单或快捷指令操作传递大文件时，系统可能因内存限制而终止进程。在这种情况下，你应在脚本设置或快捷指令中启用"在应用中运行"。

```js
fileURLs: [string]
```

---

## images

共享表单或快捷指令操作提供的图像。

_只读。_

从共享表单或快捷指令操作传递给脚本的所有图像。

如果你在脚本设置中启用了"图像"作为共享表单输入，则脚本可以从系统中任何共享图像的共享表单运行。

当从共享表单或快捷指令操作传递大图像时，系统可能因内存限制而终止进程。在这种情况下，你应在脚本设置或快捷指令中启用"在应用中运行"。

```js
images: [Image]
```

---

## queryParameters

来自 URL scheme 的查询参数。

_只读。_

查询参数在通过 URL scheme 运行脚本时提供给脚本。有关更多信息，请参阅 Scriptable 的 URL scheme 文档。

```js
queryParameters: {string: string}
```

---

## siriShortcutArguments

从 Siri 快捷指令传递的参数。

_只读。_

在版本 1.4 中已弃用。请改用 `args.shortcutParameter` 来读取参数，而不是使用 args.shortcutArguments。在 Shortcuts 应用中向快捷指令操作传递输入参数。

在 Scriptable 中创建 Siri 快捷指令时，你可以定义在运行快捷指令时传递给脚本的参数。这使你可以根据一些预定义的参数来区分脚本的行为。

例如，一个检查天气的脚本可能期望一个键为 "city" 的参数。在为该脚本创建 Siri 快捷指令时，应传递包含要检查天气的城市名称的参数值。

```js
siriShortcutArguments: {string: string}
```

---

## shortcutParameter

传递给快捷指令的参数。

_只读。_

在使用 Shortcuts 应用创建快捷指令时，你可以传递一个输入参数，该参数可以在脚本中使用 `args.shortcutParameter` 读取。

该参数可以是任何文本、列表、字典或文件，并将以适当的类型在脚本中暴露。当传递文件时，"运行脚本"操作将尝试以 JSON 或纯文本形式读取文件。如果文件无法作为 JSON 或纯文本读取，则文件的路径将作为输入参数传递。

```js
shortcutParameter: any
```

---

## widgetParameter

传递给组件的参数。

_只读。_

在主屏幕上创建组件时，你可以定义一个参数，该参数可以在脚本中使用 `args.widgetParameter` 读取。

该参数可用于区分多个组件的行为。

```js
widgetParameter: any
```

---

## notification

脚本正在处理的通知。

_只读。_

脚本在其中运行或应用程序从中打开的通知。

通知包含最初安排通知时设置的所有信息，包括 `userInfo` 属性，该属性可用于包含在运行脚本时可能相关的自定义数据。

```js
notification: Notification
```

---
