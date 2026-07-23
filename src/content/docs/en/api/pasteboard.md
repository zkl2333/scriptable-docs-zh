---
title: "Pasteboard"
source: https://docs.scriptable.app/pasteboard/
upstreamLastModified: 2024-11-27
upstreamHash: 6296be48dee52304d0c0e2b401841db409021f8bad8613c2ff694a66d66dbdd7
translationStatus: source
---
Copy and paste strings or images.

Copy and paste strings and images to and from the pasteboard.

## +copy

Copies a string to the pasteboard.

```js
static copy(string: string)
```

### Parameters

**string**
_string_
The string to copy to the pasteboard.

---

## +paste

Pastes a string from the pasteboard.

```js
static paste(): string
```

### Return value

_string_
String in the pasteboard or null if no string is in the pasteboard.

---

## +copyString

Copies a string to the pasteboard.

```js
static copyString(string: string)
```

### Parameters

**string**
_string_
The string to copy to the pasteboard.

---

## +pasteString

Pastes a string from the pasteboard.

```js
static pasteString(): string
```

### Return value

_string_
String in the pasteboard or null if no string is in the pasteboard.

---

## +copyImage

Copies an image to the pasteboard.

```js
static copyImage(image: Image)
```

### Parameters

**image**
_Image_
The image to copy to the pasteboard.

---

## +pasteImage

Pastes an image from the pasteboard.

```js
static pasteImage(): Image
```

### Return value

_Image_
Image in the pasteboard or null if no image is in the pasteboard.

---
