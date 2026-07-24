---
title: "WebView"
description: "呈现网站并在网站上执行 JavaScript。"
source: https://docs.scriptable.app/webview/
upstreamLastModified: 2024-11-27
upstreamHash: d2c7f060de71b5ad38738636b2b217b6ae42c077bd1873c4c6a0c73eba5d6f57
translationStatus: draft
---

呈现网站并在网站上执行 JavaScript。

支持渲染 HTML 以及加载文件并进行渲染。文件可以是多种类型，例如 HTML 文件或图像。

Web 视图还支持在网站上执行 JavaScript。

## shouldAllowRequest

加载请求时调用的函数。

当 Web 视图执行加载资源的请求时，该函数可以确定是否允许该请求。禁止请求可以加快网站加载的速度。

默认情况下允许所有请求。

```js
shouldAllowRequest: fn(Request) -> bool
```

---

## -new WebView

构造 Web 视图。

```js
new WebView()
```

构造一个新的 Web 视图。使用 Web 视图在网站上执行 JavaScript。

---

## +loadHTML

加载 HTML 并渲染它。

```js
static loadHTML(html: string, baseURL: string, preferredSize: Size, fullscreen: bool): Promise
```

### Parameters

**html**
_string_
要加载和渲染的 HTML。

**baseURL**
_string_
可选。用于解析 HTML 中相对 URL 的基础 URL。

**preferredSize**
_Size_
可选。视图的首选尺寸。此尺寸不保证被遵循，仅在脚本在 Siri 或 Shortcuts 应用中运行时使用。

**fullscreen**
_bool_
可选。设置为 true 以全屏呈现 Web 视图。仅在应用内使用时有效。默认为 false。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图关闭后，Promise 将完成。

---

## +loadFile

加载文件并渲染它。

```js
static loadFile(fileURL: string, preferredSize: Size, fullscreen: bool): Promise
```

文件可以是多种类型，包括 HTML 文件和图像。

提供的 HTML 文件可以引用与 HTML 文件位于同一目录中的文件和嵌套目录。

可选的 `preferredSize` 参数会被忽略，除非脚本在 Siri 快捷指令中运行。

如果你在内存受限的环境（例如 Siri 快捷指令）中显示大图像，应使用 WebView 桥接而不是 QuickLook 桥接。技术原因是 Siri 快捷指令和其他应用扩展进程的内存非常有限，加载非常大的图像将导致应用扩展被终止。然而，Web 视图将在不同的进程中运行，这意味着它不受相同内存限制的影响。

### Parameters

**fileURL**
_string_
要加载和渲染的文件的 URL。

**preferredSize**
_Size_
可选。视图的首选尺寸。此尺寸不保证被遵循，仅在脚本在 Siri 或 Shortcuts 应用中运行时使用。

**fullscreen**
_bool_
可选。设置为 true 以全屏呈现 Web 视图。仅在应用内使用时有效。默认为 false。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图关闭后，Promise 将完成。

---

## +loadURL

在 Web 视图中加载 URL 并呈现 Web 视图。

```js
static loadURL(url: string, preferredSize: Size, fullscreen: bool): Promise
```

可选的 `preferredSize` 参数会被忽略，除非脚本在 Siri 快捷指令中运行。

### Parameters

**url**
_string_
要加载到 Web 视图中的 URL。

**preferredSize**
_Size_
可选。视图的首选尺寸。此尺寸不保证被遵循，仅在脚本在 Siri 或 Shortcuts 应用中运行时使用。

**fullscreen**
_bool_
可选。设置为 true 以全屏呈现 Web 视图。仅在应用内使用时有效。默认为 false。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图关闭后，Promise 将完成。

---

## -loadURL

在 Web 视图中加载 URL。

```js
loadURL(url: string): Promise
```

在 Web 视图中加载 URL。返回的 Promise 将在 Web 视图完成加载后完成。

### Parameters

**url**
_string_
要加载到 Web 视图中的 URL。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图完成加载后，Promise 将完成。

---

## -loadRequest

在 Web 视图中加载请求。

```js
loadRequest(request: Request): Promise
```

将请求加载到 Web 视图中时，请求的 HTTP 方法、正文和标头将被遵循。请求的 onRedirect 函数不会被调用。

### Parameters

**request**
_Request_
要加载到 Web 视图中的请求。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图完成加载后，Promise 将完成。

---

## -loadHTML

在 Web 视图中加载 HTML。

```js
loadHTML(html: string, baseURL: string): Promise
```

将 HTML 加载到 Web 视图中。返回的 Promise 将在 Web 视图完成加载后完成。

### Parameters

**html**
_string_
要加载到 Web 视图中的 HTML。

**baseURL**
_string_
可选。用于解析 HTML 中相对 URL 的基础 URL。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图完成加载后，Promise 将完成。

---

## -loadFile

在 Web 视图中加载文件。

```js
loadFile(fileURL: string): Promise
```

文件可以是多种类型，包括 HTML 文件和图像。

提供的 HTML 文件可以引用与 HTML 文件位于同一目录中的文件和嵌套目录。

### Parameters

**fileURL**
_string_
要加载和渲染的文件的 URL。

### Return value

_Promise_
不携带任何值的 Promise。Web 视图完成加载后，Promise 将完成。

---

## -evaluateJavaScript

在 Web 视图中执行 JavaScript。

```js
evaluateJavaScript(javaScript: string, useCallback: bool): Promise<any>
```

在 Web 视图的当前上下文中执行 JavaScript。返回的 Promise 携带执行 JavaScript 的结果。

当向 `useCallback` 参数传递 `false`（默认值）时，执行将在执行 JavaScript 的最后一行后终止。脚本最后一行的值将由 `evaluateJavaScript` 返回的 Promise 携带。

当向 `useCallback` 参数传递 `true` 时，执行仅在全局可用的 `completion` 函数被调用后才完成。传递给该函数的任何值都将由 `evaluateJavaScript` 返回的 Promise 携带。

日志可从执行的 JavaScript 中使用，即传递给全局可用的 `log` 和 `logError` 函数的消息将显示在日志中。

### Parameters

**javaScript**
_string_
要在 Web 视图中执行的 JavaScript。

**useCallback**
_bool_
可选。如果为 true，Web 视图将等待 Web 视图的全局可用 completion 函数被调用后才终止。默认为 false。

### Return value

_Promise_
携带执行 JavaScript 结果的 Promise。

---

## -getHTML

读取并返回已加载网站的 HTML。

```js
getHTML(): Promise<any>
```

### Return value

_Promise_
携带已加载网站 HTML 的 Promise。

---

## -present

呈现 Web 视图。

```js
present(fullscreen: bool): Promise
```

Web 视图以已加载到其中的内容呈现。

### Parameters

**fullscreen**
_bool_
设置为 true 以全屏呈现 Web 视图。默认为 false。

### Return value

_Promise_
呈现的 Web 视图关闭后变为已完成状态的 Promise。Promise 不携带任何值。

---

## -waitForLoad

等待 Web 视图加载。

```js
waitForLoad(): Promise<any>
```

返回的 Promise 将在 Web 视图完成加载后变为已完成状态。如果加载失败，Promise 将以错误状态完成。
请谨慎使用。如果 Web 视图没有在加载新页面或不会加载新页面，返回的 Promise 将永远不会完成。存在此限制是因为，在 Web 视图中执行 JavaScript 导致新页面加载的情况下，Scriptable 无法确定 Web 视图是否即将加载页面。

通常，此方法应仅在从 `evaluateJavaScript` 导致加载新页面时使用。在其他情况下，例如使用 `loadURL` 加载 URL 时，返回的 Promise 将在页面加载完成后变为已完成状态。

### Return value

_Promise_
Web 视图完成当前活动加载后变为已完成状态的 Promise。

---
