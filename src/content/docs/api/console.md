---
title: "console"
description: "向日志中添加消息。"
source: https://docs.scriptable.app/console/
upstreamLastModified: 2024-11-27
upstreamHash: 1d893b729dc6996993c03410a70d657ec4ad45183fc2f03ce380ed5e585374bb
translationStatus: draft
---

向日志中添加消息。

控制台可用于在运行脚本时记录信息。日志在调试脚本时可能很有用，例如检查变量的值。

## +log

向控制台记录一条消息。

```js
static log(message: any)
```

消息将具有默认外观。有关记录错误，请参阅 `console.error(message)`。

你也可以使用全局函数 `log(message)`，它是 `console.log` 的简写。

### Parameters

**message**
_any_
要记录到控制台的消息。

---

## +warn

向控制台记录一条警告消息。

```js
static warn(message: any)
```

消息将具有独特的外观。有关记录信息消息，请参阅 `console.log(message)`；有关记录错误，请参阅 `console.error(message)`。

你也可以使用全局函数 `logWarning(message)`，它是 `console.warn` 的简写。

### Parameters

**message**
_any_
要记录到控制台的消息。

---

## +error

向控制台记录一条错误消息。

```js
static error(message: any)
```

消息将具有独特的外观。有关记录信息消息，请参阅 `console.log(message)`；有关记录警告，请参阅 `console.warn(message)`。

你也可以使用全局函数 `logError(message)`，它是 `console.error` 的简写。

### Parameters

**message**
_any_
要记录到控制台的消息。

---

## +logError

向控制台记录一条错误消息。

在版本 1.3 中已弃用。请改用 console.error(message)。

```js
static logError(message: any)
```

消息将具有独特的外观。有关记录信息消息，请参阅 `console.log(message)`；有关记录警告，请参阅 `console.warn(message)`。

你也可以使用全局函数 `logError(message)`，它是 `console.error` 的简写。

### Parameters

**message**
_any_
要记录到控制台的消息。

---
