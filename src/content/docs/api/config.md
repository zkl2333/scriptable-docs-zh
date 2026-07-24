---
title: "config"
description: "脚本运行时的配置。"
source: https://docs.scriptable.app/config/
upstreamLastModified: 2024-11-27
upstreamHash: 91a5bc0228e8159662196f9ec95d9de8e19ed01f5c2b5c0a44639870557ba61f
translationStatus: draft
---

脚本运行时的配置。

包含有关脚本当前运行环境的信息。

## runsInApp

_只读。_

脚本是否在应用中运行。

```js
runsInApp: bool
```

---

## runsInActionExtension

_只读。_

脚本是否在操作扩展中运行。

```js
runsInActionExtension: bool
```

---

## runsWithSiri

_只读。_

脚本是否在 Siri 中运行。

```js
runsWithSiri: bool
```

---

## runsInWidget

_只读。_

脚本是否在组件中运行。

当在主屏幕上的组件中运行时以及在锁定屏幕上的组件中运行时，此值均为 true。

```js
runsInWidget: bool
```

---

## runsInAccessoryWidget

_只读。_

脚本是否在组件中运行。

当在锁屏组件中运行时为 true。这些组件可以显示在锁定屏幕上。锁屏组件仅适用于 iOS 16 及以上版本。

```js
runsInAccessoryWidget: bool
```

---

## runsInNotification

_只读。_

脚本是否在通知中运行。

```js
runsInNotification: bool
```

---

## runsFromHomeScreen

_只读。_

脚本是否从主屏幕运行。你可以从脚本设置中将脚本添加到主屏幕。

```js
runsFromHomeScreen: bool
```

---

## widgetFamily

_只读。_

脚本运行所在组件的尺寸。

可能的值为：`small`、`medium`、`large`、`extraLarge`、`accessoryRectangular`、`accessoryInline`、`accessoryCircular` 和 `null`。当脚本不在组件中运行时，该值为 `null`。

`extraLarge` 仅适用于运行 iPadOS 15 的 iPad。`accessoryRectangular`、`accessoryInline` 和 `accessoryCircular` 仅适用于 iOS 16 及以上版本。

```js
widgetFamily: string
```

---
