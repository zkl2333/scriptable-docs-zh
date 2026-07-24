---
title: "Pasteboard"
description: "复制和粘贴字符串或图像。"
source: https://docs.scriptable.app/pasteboard/
upstreamLastModified: 2024-11-27
upstreamHash: 6296be48dee52304d0c0e2b401841db409021f8bad8613c2ff694a66d66dbdd7
translationStatus: draft
---

复制和粘贴字符串或图像。

在剪贴板之间复制和粘贴字符串与图像。

## +copy

将字符串复制到剪贴板。

```js
static copy(string: string)
```

### Parameters

**string**
_string_
要复制到剪贴板的字符串。

---

## +paste

从剪贴板粘贴字符串。

```js
static paste(): string
```

### Return value

_string_
剪贴板中的字符串，如果剪贴板中没有字符串则返回 null。

---

## +copyString

将字符串复制到剪贴板。

```js
static copyString(string: string)
```

### Parameters

**string**
_string_
要复制到剪贴板的字符串。

---

## +pasteString

从剪贴板粘贴字符串。

```js
static pasteString(): string
```

### Return value

_string_
剪贴板中的字符串，如果剪贴板中没有字符串则返回 null。

---

## +copyImage

将图像复制到剪贴板。

```js
static copyImage(image: Image)
```

### Parameters

**image**
_Image_
要复制到剪贴板的图像。

---

## +pasteImage

从剪贴板粘贴图像。

```js
static pasteImage(): Image
```

### Return value

_Image_
剪贴板中的图像，如果剪贴板中没有图像则返回 null。

---
