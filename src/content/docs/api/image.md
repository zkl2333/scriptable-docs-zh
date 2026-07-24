---
title: "Image"
description: "管理图像数据。"
source: https://docs.scriptable.app/image/
upstreamLastModified: 2024-11-27
upstreamHash: c90ba24baa39b4677c4c717b4be4a5863066299cafc2495bc4aa8d528af102cb
translationStatus: draft
---

管理图像数据。

Image 对象包含图像数据。Scriptable 中处理图像的 API（无论是将图像作为输入还是返回图像）都将使用此 Image 类型。

## size

图像的像素尺寸。

_只读。_

```js
size: Size
```

---

## +fromFile

从文件创建图像。

```js
static fromFile(filePath: string): Image
```

从指定的文件路径加载图像。如果无法读取图像，该函数将返回 null。

### Parameters

**filePath**
_string_
要从中读取图像的文件路径。

### Return value

_Image_
读取的图像；如果无法读取图像，则返回 null。

---

## +fromData

从原始数据创建图像。

```js
static fromData(data: Data): Image
```

从原始数据加载图像。如果无法读取图像，该函数将返回 null。

### Parameters

**data**
_Data_
要从中读取图像的数据。

### Return value

_Image_
读取的图像；如果无法读取图像，则返回 null。

---
