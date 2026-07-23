---
title: "Safari"
source: https://docs.scriptable.app/safari/
upstreamLastModified: 2024-11-27
upstreamHash: f45adc6708679b57a64d1c229df9ebade2396cd4c1c67f804693d6dc467325e1
translationStatus: source
---
Presents a website.

Presents a website either in-app or by leaving the app an opening the Safari app.

## +openInApp

Presents a website in-app.

```js
static openInApp(url: string, fullscreen: bool): Promise
```

Presents a website without leaving the app.

### Parameters

**url**
_string_
URL of website to present.

**fullscreen**
_bool_
Optional. Set to true to display the web view in fullsceen. This only has an effect when used within the app. Defaults to true.

---

## +open

Presents a website.

```js
static open(url: string)
```

Presents a website in the Safari app, thus leaving the current app.

### Parameters

**url**
_string_
URL of website to present.

---
