---
title: "URLScheme"
description: "管理 Scriptable 的 URL scheme。"
source: https://docs.scriptable.app/urlscheme/
upstreamLastModified: 2024-11-27
upstreamHash: 5faec59602a1ea3187add0e8a7e0ed61b04699c9dbc88ec09cd4f913aa8cecbb
translationStatus: draft
---

管理 Scriptable 的 URL scheme。

使用 URL scheme 启动应用并执行操作，例如运行脚本。
应用遵循 `scriptable://` URL scheme。可以使用 URL scheme 执行以下操作。

**添加脚本**
要添加新脚本，应使用以下 URL scheme：

`scriptable:///add`

**打开脚本**
要打开现有脚本，应使用以下 URL scheme：

`scriptable:///open/Example`

`scriptName` 查询参数是要打开的脚本名称。`scriptName` 必须进行 URL 编码。你还可以选择添加值为 `true` 的 `openSettings` 查询参数，以自动打开脚本设置。

**运行脚本**
要运行现有脚本，应使用以下 URL scheme：

`scriptable:///run/Example`

`scriptName` 查询参数是要运行的脚本名称。`scriptName` 必须进行 URL 编码。

如果将 `openEditor` 设置为 true，脚本将在显示编辑器的情况下运行，而不是直接从脚本列表运行。在需要查看记录到控制台的消息时，打开编辑器运行脚本很有用。

除了 `scriptable://` scheme 之外，你还可以使用通用链接 `open.scriptable.app` 执行上述操作，例如 `https://open.scriptable.app/run/Example`。

## +allParameters

从 URL scheme 调用中获取所有参数。

在版本 1.3 中已弃用。请改用 args.queryParameters。

```js
static allParameters(): {string: string}
```

获取通过调用其 URL scheme 运行此脚本时在 URL 中传递的所有查询参数。

### Return value

_{string: string}_
所有查询参数。

---

## +parameter

从 URL scheme 调用中获取参数。

在版本 1.3 中已弃用。请改用 args.queryParameters。

```js
static parameter(name: string): string
```

获取通过调用其 URL scheme 运行此脚本时在 URL 中传递的查询参数的值。

### Parameters

**name**
_string_
要获取其值的查询参数名称。

### Return value

_string_
查询参数的值。

---

## +forOpeningScript

用于打开脚本的 URL。

```js
static forOpeningScript(): string
```

获取用于打开当前脚本的 URL。当从另一个应用（例如 Safari）向返回的 URL 发出请求时，脚本将被打开。

### Return value

_string_
用于打开脚本的 URL。

---

## +forOpeningScriptSettings

用于打开脚本设置的 URL。

```js
static forOpeningScriptSettings(): string
```

获取用于打开当前脚本设置的 URL。当从另一个应用（例如 Safari）向返回的 URL 发出请求时，当前脚本的设置将被打开。

### Return value

_string_
用于打开脚本设置的 URL。

---

## +forRunningScript

用于运行脚本的 URL。

```js
static forRunningScript(): string
```

获取用于运行当前脚本的 URL。当从另一个应用（例如 Safari）向返回的 URL 发出请求时，当前脚本将运行。

使用 `args.queryParameters` 获取查询参数。

### Return value

_string_
用于运行脚本的 URL。

---
