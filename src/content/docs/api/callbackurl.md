---
title: "CallbackURL"
description: "打开 x-callback-url 请求。"
source: https://docs.scriptable.app/callbackurl/
upstreamLastModified: 2024-11-27
upstreamHash: 006f57b3ce1077b1d3da696b80c9dedd63c247476ae762e33c2e3b814bf58fd5
translationStatus: draft
---

打开 x-callback-url 请求。

打开支持 x-callback-url 的应用并等待目标应用的响应。你可以在 [x-callback-url.com/apps](http://x-callback-url.com/apps/) 找到支持 x-callback-url 的应用列表。

## -new CallbackURL

构造 CallbackURL。

```js
new CallbackURL(baseURL: string)
```

构造一个对象，用于打开 x-callback-url 请求并等待目标应用的响应。

### Parameters

**baseURL**
_string_
请求的基础 URL。通常是类似 my-app://x-callback-url/action 的形式。

---

## -addParameter

添加参数。

```js
addParameter(name: string, value: string)
```

将键/值对作为查询参数追加到基础 URL。名称和值会自动编码。不要添加 x-callback-url 参数（即 x-source、x-success、x-error 和 x-cancel），因为 Scriptable 会添加这些参数。

### Parameters

**name**
_string_
要添加的查询参数名称。

**value**
_string_
要添加的查询参数值。

---

## -open

打开回调 URL。

```js
open(): Promise<{string: string}>
```

打开目标应用并等待目标应用执行操作。返回的 Promise 包含目标应用调用回调时提供的查询参数。如果目标应用中的操作失败或操作被取消，Promise 将被拒绝。如果由于目标应用未调用回调而导致操作超时，Promise 也会被拒绝。

### Return value

_Promise_
目标应用调用回调时提供的查询参数。

---

## -getURL

创建回调 URL。

```js
getURL(): string
```

使用指定的基础 URL 和查询参数创建回调 URL。

### Return value

_string_
配置好的回调 URL。

---
