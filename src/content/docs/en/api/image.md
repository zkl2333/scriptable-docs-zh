---
title: "Image"
source: https://docs.scriptable.app/image/
upstreamLastModified: 2024-11-27
upstreamHash: c90ba24baa39b4677c4c717b4be4a5863066299cafc2495bc4aa8d528af102cb
translationStatus: source
---
Manages image data.

Images objects contains image data. APIs in Scriptable that work with images, either by taking an image as input or returning an image, will use this the Image type.

## size

Size of the image in pixels.

_Read-only._

```js
size: Size
```

---

## +fromFile

Creates an image from file.

```js
static fromFile(filePath: string): Image
```

Loads an image from the specified file path. If the image could not be read, the function will return null.

### Parameters

**filePath**
_string_
File path to read image from.

### Return value

_Image_
The read image or null if the image could not be read.

---

## +fromData

Creates an image from raw data.

```js
static fromData(data: Data): Image
```

Loads an image from the raw data. If the image could not be read, the function will return null.

### Parameters

**data**
_Data_
Data to read image from.

### Return value

_Image_
The read image or null if the image could not be read.

---
