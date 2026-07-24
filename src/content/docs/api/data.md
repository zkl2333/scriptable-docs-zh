---
title: "Data"
description: "原始数据表示。"
source: https://docs.scriptable.app/data/
upstreamLastModified: 2024-11-27
upstreamHash: 46ba3d47e1a37685712b132c0fdfeb9fcebb1126826a76a4835009419c9fb21d
translationStatus: draft
---

原始数据表示。

字符串、文件和图像的原始数据表示。

## +fromString

从字符串创建数据。

```js
static fromString(string: string): Data
```

提供的字符串被假定为 UTF8 编码。如果字符串不是 UTF8 编码，该函数将返回 null。

### Parameters

**string**
_string_
要从中创建数据的字符串。

### Return value

_Data_
字符串的数据表示。

---

## +fromFile

从文件路径读取数据。

```js
static fromFile(filePath: string): Data
```

读取指定文件路径处文件的原始数据。

### Parameters

**filePath**
_string_
要从中读取数据的文件路径。

### Return value

_Data_
文件的数据表示。

---

## +fromBase64String

从 base64 编码字符串创建数据。

```js
static fromBase64String(base64String: string): Data
```

提供的字符串必须是 base64 编码的，否则该函数将返回 null。

### Parameters

**base64String**
_string_
要从中创建数据的 base64 编码字符串。

### Return value

_Data_
字符串的数据表示。

---

## +fromJPEG

从 JPEG 图像创建数据。

```js
static fromJPEG(image: Image): Data
```

### Parameters

**image**
_Image_
要转换为数据的 JPEG 图像。

### Return value

_Data_
图像的数据表示。

---

## +fromPNG

从 PNG 图像创建数据。

```js
static fromPNG(image: Image): Data
```

### Parameters

**image**
_Image_
要转换为数据的 PNG 图像。

### Return value

_Data_
图像的数据表示。

---

## +fromBytes

从字节数组创建数据。

```js
static fromBytes(bytes: [number]): Data
```

### Parameters

**bytes**
_[number]_
要转换为数据的字节数组。

### Return value

_Data_
从字节创建的数据。

---

## -toRawString

从数据创建字符串。

```js
toRawString(): string
```

数据被假定为表示 UTF8 编码的字符串。如果字符串不是 UTF8 编码的字符串，该函数将返回 null。

### Return value

_string_
数据转换后的字符串。

---

## -toBase64String

创建 base64 编码字符串。

```js
toBase64String(): string
```

从数据创建 base64 编码的字符串。

### Return value

_string_
Base64 编码的字符串。

---

## -getBytes

从数据获取字节。

```js
getBytes(): [number]
```

### Return value

_[number]_
字节数组。

---
