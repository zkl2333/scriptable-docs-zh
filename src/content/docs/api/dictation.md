---
title: "Dictation"
description: "呈现听写界面。"
source: https://docs.scriptable.app/dictation/
upstreamLastModified: 2024-11-27
upstreamHash: a955a4f4f7929861e39280391c82c95cb854c9f4e3376ebd82c4351ae35edf66
translationStatus: draft
---

呈现听写界面。

呈现一个让你可以听写文本的界面。你可以在调用 start() 函数时指定要听写文本的语言环境。听写完成后，必须从呈现的界面中手动停止听写。

## +start

开始听写。

```js
static start(locale: string): Promise<string>
```

呈现一个显示听写字符串的界面。听写完文本后按"完成"。

### Parameters

**locale**
_string_
可选的字符串标识符，指定听写的语言。例如 "en" 表示英语，"it" 表示意大利语，"da" 表示丹麦语。默认为设备的语言环境。

### Return value

_Promise_
完成时提供听写文本的 Promise。

---
