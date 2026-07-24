---
title: "Photos"
description: "提供对照片库的访问。"
source: https://docs.scriptable.app/photos/
upstreamLastModified: 2024-11-27
upstreamHash: b9c89d5a260c003d77ce2ba9a3a66ea4b4a4ad8bee12a6f2feef8b3e76b41913
translationStatus: draft
---

提供对照片库的访问。

要读取照片库，你必须授予应用访问照片库的权限。首次使用 API 时，应用将提示授权，但如果你拒绝请求，所有 API 调用都将失败。在这种情况下，你必须从系统设置中启用对照片库的访问。

## +fromLibrary

呈现照片库以供选择图像。

```js
static fromLibrary(): Promise<Image>
```

使用此方法从照片库中选择图像。

### Return value

_Promise_
完成时提供所选图像的 Promise。

---

## +fromCamera

打开摄像头拍摄图像。

```js
static fromCamera(): Promise<Image>
```

使用此方法使用摄像头拍摄新图像。

### Return value

_Promise_
完成时提供拍摄图像的 Promise。

---

## +latestPhoto

获取最新的照片。

```js
static latestPhoto(): Promise<Image>
```

从照片库中读取最新的照片。如果没有可用照片，Promise 将被拒绝。

### Return value

_Promise_
完成时提供照片的 Promise。

---

## +latestPhotos

获取最新的多张照片。

```js
static latestPhotos(count: number): Promise<[Image]>
```

从照片库中读取最新的多张照片。如果没有可用照片，Promise 将被拒绝。

### Parameters

**count**
_number_
要获取的照片数量。

### Return value

_Promise_
完成时提供照片数组的 Promise。

---

## +latestScreenshot

获取最新的屏幕截图。

```js
static latestScreenshot(): Promise<Image>
```

从照片库中读取最新的屏幕截图。如果没有可用屏幕截图，Promise 将被拒绝。

### Return value

_Promise_
完成时提供屏幕截图的 Promise。

---

## +latestScreenshots

获取最新的多张屏幕截图。

```js
static latestScreenshots(count: number): Promise<[Image]>
```

从照片库中读取最新的多张屏幕截图。如果没有可用屏幕截图，Promise 将被拒绝。

### Parameters

**count**
_number_
要获取的屏幕截图数量。

### Return value

_Promise_
完成时提供屏幕截图数组的 Promise。

---

## +removeLatestPhoto

移除最新的照片。

```js
static removeLatestPhoto()
```

在移除照片之前，会显示一个警告提示你确认移除。

---

## +removeLatestPhotos

移除最新的多张照片。

```js
static removeLatestPhotos(count: number)
```

在移除照片之前，会显示一个警告提示你确认移除。

### Parameters

**count**
_number_
要移除的照片数量。

---

## +removeLatestScreenshot

移除最新的屏幕截图。

```js
static removeLatestScreenshot()
```

在移除屏幕截图之前，会显示一个警告提示你确认移除。

---

## +removeLatestScreenshots

移除最新的多张屏幕截图。

```js
static removeLatestScreenshots(count: number)
```

在移除屏幕截图之前，会显示一个警告提示你确认移除。

### Parameters

**count**
_number_
要移除的屏幕截图数量。

---

## +save

保存图像。

```js
static save(image: Image)
```

将图像保存到照片库。

### Parameters

**image**
_Image_
要保存的图像。

---
