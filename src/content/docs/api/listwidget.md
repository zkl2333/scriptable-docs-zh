---
title: "ListWidget"
description: "显示元素列表的组件。"
source: https://docs.scriptable.app/listwidget/
upstreamLastModified: 2024-11-27
upstreamHash: 81835fd484c1ba212e463d5baf9b04a41c81f38d5e7fd1c6c4b3dbf5c57ba1af
translationStatus: draft
---

显示元素列表的组件。

一个在组件中显示元素列表的组件。将组件传递给 `Script.setWidget()` 以在主屏幕上显示。

请注意，组件会定期刷新，刷新频率主要由操作系统决定。

另请注意，在组件中运行脚本时存在内存限制。当使用过多内存时，组件会崩溃并且无法正确渲染。

## backgroundColor

组件的背景颜色。

在放置于主屏幕的组件中默认为纯色，在放置于锁定屏幕的组件中默认为透明色。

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

## addAccessoryWidgetBackground

是否使用锁屏组件的自适应背景。

启用后将添加一个自适应背景，根据组件所处环境提供标准外观。默认为 false。

此功能仅适用于 iOS 16 及以上版本。

```js
addAccessoryWidgetBackground: bool
```

---

## spacing

元素之间的间距。

指定组件中元素之间的间距。你也可以在组件上使用 `addSpacer()` 函数在元素之间添加间距。默认为 0。

```js
spacing: number
```

---

## url

要打开的 URL。

当组件被点击时，该 URL 将被打开。这将覆盖组件配置中定义的任何行为。例如，如果组件配置为在交互时运行脚本，但设置了 URL，则 URL 将优先。

```js
url: string
```

---

## refreshAfterDate

组件可刷新的最早日期。

该属性指示组件何时可以再次刷新。在达到该日期之前，组件不会被刷新。不保证组件会在指定的确切日期刷新。

组件的刷新频率部分取决于 iOS/iPadOS。例如，如果设备电量不足或用户很少查看组件，组件可能不会刷新。

当该属性为 `null` 时，将使用默认的刷新间隔。默认为 `null`。

```js
refreshAfterDate: Date
```

---

## -new ListWidget

构造一个新的列表组件。

```js
new ListWidget()
```

一个在组件中显示元素列表的组件。将组件传递给 `Script.setWidget()` 以在主屏幕上显示。

---

## -addText

向组件中添加文本。

```js
addText(text: string): WidgetText
```

向组件中添加一个文本元素。使用返回元素上的属性来设置文本样式。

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

向组件中添加图片。

```js
addImage(image: Image): WidgetImage
```

向组件中添加一个图片元素。使用返回元素上的属性来设置图片样式。

### Return value

_WidgetImage_
图片元素。

---

## -addSpacer

添加间隔。

```js
addSpacer(length: number): WidgetSpacer
```

向组件中添加一个间隔。可用于在组件中垂直偏移内容。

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

设置组件各边的内边距。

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

将组件配置为使用默认内边距。之前通过 `setPadding()` 定义的任何内边距都将被丢弃。

---

## -presentSmall

展示组件的小尺寸预览。

```js
presentSmall(): Promise
```

以小型尺寸展示组件。

主屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---

## -presentMedium

展示组件的中等尺寸预览。

```js
presentMedium(): Promise
```

以中等尺寸展示组件。

主屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---

## -presentLarge

展示组件的大尺寸预览。

```js
presentLarge(): Promise
```

以大尺寸展示组件。

主屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---

## -presentExtraLarge

展示组件的超大尺寸预览。

```js
presentExtraLarge(): Promise
```

以超大尺寸展示组件。

主屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

超大尺寸组件适用于运行 iOS 15 及以上版本的 iPad。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---

## -presentAccessoryInline

展示组件的预览。

```js
presentAccessoryInline(): Promise
```

以锁屏单行尺寸展示组件，适合显示在锁定屏幕的时钟上方。

预览是组件的预估值，并不精确。放置在锁定屏幕上的组件会根据壁纸和锁定屏幕的着色颜色改变外观，因此无法在 Scriptable 中精确预览。

锁定屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

锁屏单行组件适用于运行 iOS 16 及以上版本的 iPhone，可以显示一个图片和一个文本。任何额外的元素在展示时将被过滤掉。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---

## -presentAccessoryCircular

展示组件的预览。

```js
presentAccessoryCircular(): Promise
```

以锁屏圆形尺寸展示组件，适合显示在锁定屏幕的时钟上方。

预览是组件的预估值，并不精确。放置在锁定屏幕上的组件会根据壁纸和锁定屏幕的着色颜色改变外观，因此无法在 Scriptable 中精确预览。

锁定屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

锁屏圆形组件适用于运行 iOS 16 及以上版本的 iPhone。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---

## -presentAccessoryRectangular

展示组件的预览。

```js
presentAccessoryRectangular(): Promise
```

以锁屏矩形尺寸展示组件，适合显示在锁定屏幕的时钟上方。

预览是组件的预估值，并不精确。放置在锁定屏幕上的组件会根据壁纸和锁定屏幕的着色颜色改变外观，因此无法在 Scriptable 中精确预览。

锁定屏幕上的组件会定期更新，因此在开发组件时，你可能希望在应用中预览它。

锁屏矩形组件适用于运行 iOS 16 及以上版本的 iPhone。

### Return value

_Promise_
预览关闭后变为已完成状态的 Promise。

---
