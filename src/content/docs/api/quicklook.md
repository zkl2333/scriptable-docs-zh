---
title: "QuickLook"
description: "呈现一个项目。"
source: https://docs.scriptable.app/quicklook/
upstreamLastModified: 2024-11-27
upstreamHash: 473038fb14ae30f58ebdd9340a1d35d0d5153390aaffaa6f0f0e0137a2052130
translationStatus: draft
---

呈现一个项目。

使用快速查看来呈现文件、图像或文本字符串。快速查看将尝试选择最适合该项目的呈现方式。

## +present

呈现项目。

```js
static present(item: any, fullscreen: bool): Promise
```

选择最适合该项目的呈现方式，并在可能的情况下执行呈现。

### Parameters

**item**
_any_
要呈现的项目。

**fullscreen**
_bool_
可选。设置为 true 以全屏呈现项目。仅在应用内使用时有效。默认为 false。

### Return value

_Promise_
快速查看关闭后变为已完成状态的 Promise。

---
