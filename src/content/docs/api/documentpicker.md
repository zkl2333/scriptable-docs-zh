---
title: "DocumentPicker"
description: "呈现文档选择器。"
source: https://docs.scriptable.app/documentpicker/
upstreamLastModified: 2024-11-27
upstreamHash: 1897a6a06cef2c3cc75c92433337b1017dfeb0c7ca0ccac626be900b4a291616
translationStatus: draft
---

呈现文档选择器。

使用此功能呈现一个选择器，允许从"文件"应用打开文档或将文档导出到"文件"应用。
打开文档时，选择器将提示你选择一个或多个文档，之后你将获得文档的路径。使用 FileManager 读取这些文件的内容。
导出文档时，选择器将要求你选择存储文档的目标位置。

## +open

打开文档。

```js
static open(types: [string]): Promise<[string]>
```

呈现一个文档选择器，用于从"文件"应用中打开文档。由用户指定可以打开哪些类型的文件。类型使用 UTI 指定，例如 "public.plain-text" 或 "public.image"。如果要打开任何文件类型的文件，请参阅 `openFile` 函数；如果要打开文件夹，请参阅 `openFolder` 函数。

返回的 Promise 完成时将提供所选文档的路径。使用 FileManager 实例读取文件的内容。

### Parameters

**types**
_[string]_
要选择的文件类型。使用 UTI 指定。默认为所有文件。

### Return value

_Promise_
完成时提供所选文档路径的 Promise。

---

## +openFile

打开任意文件类型的文件。

```js
static openFile(): Promise<string>
```

呈现一个文档选择器，用于从"文件"应用中打开文件。文档选择器将允许选择任何文件。

返回的 Promise 完成时将提供所选文件的路径。

### Return value

_Promise_
完成时提供所选文件路径的 Promise。

---

## +openFolder

打开文件夹。

```js
static openFolder(): Promise<string>
```

呈现一个文档选择器，用于从"文件"应用中打开文件夹。

返回的 Promise 完成时将提供所选文件夹的路径。

### Return value

_Promise_
完成时提供所选文件夹路径的 Promise。

---

## +export

将文件导出为文档。

```js
static export(path: string): Promise<[string]>
```

将文件导出为文档。呈现一个选择器，提示选择导出文档的目标位置。

### Parameters

**path**
_string_
要导出的文件路径。

### Return value

_Promise_
完成时提供所选文件目标路径的 Promise。

---

## +exportString

将字符串导出为文档。

```js
static exportString(content: string, name: string): Promise<[string]>
```

将字符串导出为新文件。可以选择指定文件名。呈现一个选择器，提示选择导出文档的目标位置。

### Parameters

**content**
_string_
要导出的文档内容。

**name**
_string_
可选的导出文档名称。

### Return value

_Promise_
完成时提供所选目标路径的 Promise。

---

## +exportImage

导出图像。

```js
static exportImage(image: Image, name: string): Promise<[string]>
```

将图像导出为新文件。可以选择指定文件名。呈现一个选择器，提示选择导出文档的目标位置。

### Parameters

**image**
_Image_
要导出的图像。

**name**
_string_
可选的导出图像名称。

### Return value

_Promise_
完成时提供所选目标路径的 Promise。

---

## +exportData

导出数据。

```js
static exportData(data: Data, name: string): Promise<[string]>
```

将数据导出为新文件。可以选择指定文件名。呈现一个选择器，提示选择导出文档的目标位置。

### Parameters

**data**
_Data_
要导出的数据。

**name**
_string_
可选的导出文件名称。

### Return value

_Promise_
完成时提供所选目标路径的 Promise。

---
