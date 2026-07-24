---
title: "WidgetImage"
description: "组件中显示的图片元素。"
source: https://docs.scriptable.app/widgetimage/
upstreamLastModified: 2024-11-27
upstreamHash: d8e9b1f26609fcb91146d50be02a3be1e62f64bd45f05ef846298e0921781492
translationStatus: draft
---

组件中显示的图片元素。

在组件中显示的图片。你不需要直接创建此元素的实例，而应调用 `ListWidget` 实例上的 `addImage()` 方法。

## image

在组件中显示的图片。

```js
image: Image
```

---

## resizable

图片是否可调整大小。

设置为 true 时，图片可以调整大小。默认为 true。

```js
resizable: bool
```

---

## imageSize

图片在组件中的尺寸。

图片的尺寸。设置为 null 时，图片将以完整尺寸显示。默认为 null。

```js
imageSize: Size
```

---

## imageOpacity

在组件中显示时的不透明度。

图片的不透明度。此值必须在 0 到 1 之间。默认为 1。

```js
imageOpacity: number
```

---

## cornerRadius

圆角半径。

圆角的半径。当 `containerRelativeShape` 设置为 true 时，此属性被忽略。默认为 0。

```js
cornerRadius: number
```

---

## borderWidth

边框宽度。

图片周围边框的宽度。默认为 0。

```js
borderWidth: number
```

---

## borderColor

边框颜色。

图片周围边框的颜色。默认为黑色。

```js
borderColor: Color
```

---

## containerRelativeShape

使图片形状相对于其容器。

为 true 时，图片的圆角将相对于包含它的组件进行圆角化。当此属性为 true 时，`cornerRadius` 的值将被忽略。默认为 false。

```js
containerRelativeShape: bool
```

---

## tintColor

图片的着色颜色。

更改图片的颜色。设置为 `null` 以显示原始图片。默认为 `null`。

```js
tintColor: Color
```

---

## url

要打开的 URL。

当文本被点击时，该 URL 将被打开。此功能仅支持中等和大尺寸组件。小尺寸组件只能有一个点击目标，由组件上的 `url` 指定。

```js
url: string
```

---

## -leftAlignImage

左对齐图片。

```js
leftAlignImage()
```

指定图片应左对齐。这是默认设置。

---

## -centerAlignImage

居中对齐图片。

```js
centerAlignImage()
```

指定图片应居中对齐。

---

## -rightAlignImage

右对齐图片。

```js
rightAlignImage()
```

指定图片应右对齐。

---

## -applyFittingContentMode

使用适应内容模式。

```js
applyFittingContentMode()
```

图片将适应可用空间。此内容模式是默认设置。

---

## -applyFillingContentMode

使用填充内容模式。

```js
applyFillingContentMode()
```

图片将填充可用空间。

---
