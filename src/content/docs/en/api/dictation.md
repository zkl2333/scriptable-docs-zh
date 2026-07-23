---
title: "Dictation"
source: https://docs.scriptable.app/dictation/
upstreamLastModified: 2024-11-27
upstreamHash: a955a4f4f7929861e39280391c82c95cb854c9f4e3376ebd82c4351ae35edf66
translationStatus: source
---
Presents an interface for dictation.

Presents an interface that lets you dictate a text. You can specify the locale of the text you want to dictate when calling the start() function. Dictation must manually be stopped from the presented interface when you are finished dictating.

## +start

Starts dictation.

```js
static start(locale: string): Promise<string>
```

Presents an interface that shows the dictated string. Press "Done"
when you are done dictating the text.

### Parameters

**locale**
_string_
Optional string identifier that specifies the language to dictate in. E.g. "en" for English, "it" for Italian and "da" for Danish. Defaults to the locale of the device.

### Return value

_Promise_
Promise that provides the dictated text when fulfilled.

---
