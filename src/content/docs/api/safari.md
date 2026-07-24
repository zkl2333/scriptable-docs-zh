---
title: "Safari"
description: "呈现一个网站。"
source: https://docs.scriptable.app/safari/
upstreamLastModified: 2024-11-27
upstreamHash: f45adc6708679b57a64d1c229df9ebade2396cd4c1c67f804693d6dc467325e1
translationStatus: draft
---

呈现一个网站。

在应用内呈现网站，或离开应用并打开 Safari 应用来呈现网站。

## +openInApp

在应用内呈现网站。

```js
static openInApp(url: string, fullscreen: bool): Promise
```

在不离开应用的情况下呈现网站。

### Parameters

**url**
_string_
要呈现的网站 URL。

**fullscreen**
_bool_
可选。设置为 true 以全屏显示网页视图。仅在应用内使用时有效。默认为 true。

---

## +open

呈现一个网站。

```js
static open(url: string)
```

在 Safari 应用中呈现网站，因此会离开当前应用。

### Parameters

**url**
_string_
要呈现的网站 URL。

---
