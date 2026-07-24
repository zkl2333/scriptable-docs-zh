---
title: "WidgetStack"
description: "组件中显示的堆栈元素。"
source: https://docs.scriptable.app/widgetstack/
upstreamLastModified: 2024-11-27
upstreamHash: 860e99f83408e15aa110cd9cf90c9a532ddd285fb28a65c0d17c1b283978c0ef
translationStatus: draft
---

组件中显示的堆栈元素。

在组件中显示一个堆栈。

## backgroundColor

组件的背景颜色。

```js
backgroundColor: Color
```

---

## backgroundImage

背景图片。

```js
backgroundImage: Image
```

---

## backgroundGradient

背景渐变。

```js
backgroundGradient: LinearGradient
```

---

## spacing

元素之间的间距。

指定堆栈中元素之间的间距。你也可以在组件上使用 `addSpacer()` 函数在元素之间添加间距。默认为 0。

```js
spacing: number
```

---

## size

堆栈的尺寸。

指定堆栈在组件中显示时的尺寸。当某个维度设置为零或更小时，组件将自动决定该维度的长度。两个维度默认均为 0。

```js
size: Size
```

---

## cornerRadius

圆角半径。

圆角的半径。默认为 0。

```js
cornerRadius: number
```

---

## borderWidth

边框宽度。

堆栈周围边框的宽度。默认为 0。

```js
borderWidth: number
```

---

## borderColor

边框颜色。

堆栈周围边框的颜色。默认为黑色。

```js
borderColor: Color
```

---

## url

要打开的 URL。

当文本被点击时，该 URL 将被打开。此功能仅支持中等和大尺寸组件。小尺寸组件只能有一个点击目标，由组件上的 `url` 指定。

```js
url: string
```

---

## -addText

向堆栈中添加文本。

```js
addText(text: string): WidgetText
```

向堆栈中添加一个文本元素。使用返回元素上的属性来设置文本样式。

### Return value

_WidgetText_
文本元素。

---

## -addDate

向组件中添加日期。

```js
addDate(date: Date): WidgetDate
```

向组件中添加一个日期元素。使用返回元素上的属性来设置日期样式。

### Return value

_WidgetDate_
日期元素。

---

## -addImage

向堆栈中添加图片。

```js
addImage(image: Image): WidgetImage
```

向堆栈中添加一个图片元素。使用返回元素上的属性来设置图片样式。

### Return value

_WidgetImage_
图片元素。

---

## -addSpacer

添加间隔。

```js
addSpacer(length: number): WidgetSpacer
```

向堆栈中添加一个间隔。可用于在堆栈中水平偏移内容。

### Parameters

**length**
_number_
间隔的长度。传递 null 可创建具有弹性长度的间隔。

### Return value

_WidgetSpacer_
间隔元素。

---

## -addStack

添加堆栈。

```js
addStack(): WidgetStack
```

向组件中添加一个堆栈。堆栈默认水平排列元素。

### Return value

_WidgetStack_
堆栈元素。

---

## -setPadding

设置内边距。

```js
setPadding(top: number, leading: number, bottom: number, trailing: number)
```

设置堆栈各边的内边距。

### Parameters

**top**
_number_
顶部边缘的内边距。

**leading**
_number_
起始侧边缘的内边距。

**bottom**
_number_
底部边缘的内边距。

**trailing**
_number_
末尾侧边缘的内边距。

---

## -useDefaultPadding

使用默认内边距。

```js
useDefaultPadding()
```

将堆栈配置为使用默认内边距。之前通过 `setPadding()` 定义的任何内边距都将被丢弃。

---

## -topAlignContent

顶部对齐内容。

```js
topAlignContent()
```

指定内容应顶部对齐。这是默认设置。

---

## -centerAlignContent

居中对齐内容。

```js
centerAlignContent()
```

指定内容应居中对齐。

---

## -bottomAlignContent

底部对齐内容。

```js
bottomAlignContent()
```

指定内容应底部对齐。

---

## -layoutHorizontally

水平排列元素。

```js
layoutHorizontally()
```

指定堆栈应水平排列元素。这是默认设置。

---

## -layoutVertically

垂直排列元素。

```js
layoutVertically()
```

指定堆栈应垂直排列元素。

---
