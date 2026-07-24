---
title: "WidgetDate"
description: "组件中显示的日期元素。"
source: https://docs.scriptable.app/widgetdate/
upstreamLastModified: 2024-11-27
upstreamHash: dd368e81da1332cd15a8893c99cb113485a9efd7814b7ab1b91611d45932c172
translationStatus: draft
---

组件中显示的日期元素。

在组件中显示的日期。日期在组件中显示时会定期更新。

你不需要直接创建此元素的实例，而应调用 `ListWidget` 实例上的 `addDate()` 方法。

## date

在组件中显示的日期。

```js
date: Date
```

---

## textColor

文本的颜色。

```js
textColor: Color
```

---

## font

文本的字体和字号。

```js
font: Font
```

---

## textOpacity

文本的不透明度。

文本的不透明度。此值必须在 0 到 1 之间。默认为 1。

```js
textOpacity: number
```

---

## lineLimit

最大行数。

显示的最大行数。当值为 0 或更小时，限制被禁用。默认为 0。

```js
lineLimit: number
```

---

## minimumScaleFactor

文本缩小的最小比例。

设置文本缩小以适应可用空间的最小比例。例如，最小缩放因子为 0.5 的文本允许组件以实际字号的一半大小绘制文本。缩放因子应为 0 到 1（含）之间的分数。默认为 1。

```js
minimumScaleFactor: number
```

---

## shadowColor

阴影的颜色。

设置文本投射阴影的颜色。`shadowRadius` 属性的值必须大于零，此属性才会生效。默认为黑色。

```js
shadowColor: Color
```

---

## shadowRadius

阴影的大小。

设置文本投射阴影的大小。默认为 0。

```js
shadowRadius: number
```

---

## shadowOffset

阴影的偏移。

设置文本投射阴影的偏移量。`shadowRadius` 属性的值必须大于零，此属性才会生效。默认为 (0, 0)。

```js
shadowOffset: Point
```

---

## url

要打开的 URL。

当文本被点击时，该 URL 将被打开。此功能仅支持中等和大尺寸组件。小尺寸组件只能有一个点击目标，由组件上的 `url` 指定。

```js
url: string
```

---

## -leftAlignText

左对齐文本。

```js
leftAlignText()
```

指定文本应左对齐。这是默认设置。

这不影响放置在堆栈中的文本。在堆栈中对齐文本时，请改用间隔。要在水平堆栈中将文本左对齐，应在文本后面放置一个间隔。

---

## -centerAlignText

居中对齐文本。

```js
centerAlignText()
```

指定文本应居中对齐。

这不影响放置在堆栈中的文本。在堆栈中对齐文本时，请改用间隔。要在水平堆栈中将文本居中对齐，应在文本前后各放置一个间隔。

---

## -rightAlignText

右对齐文本。

```js
rightAlignText()
```

指定文本应右对齐。

这不影响放置在堆栈中的文本。在堆栈中对齐文本时，请改用间隔。要在水平堆栈中将文本右对齐，应在文本前面放置一个间隔。

---

## -applyTimeStyle

显示日期的时间部分。

```js
applyTimeStyle()
```

示例输出：
11:23PM

---

## -applyDateStyle

显示完整日期。

```js
applyDateStyle()
```

示例输出：
June 3, 2019

这是默认设置。

---

## -applyRelativeStyle

将日期显示为相对于当前时间的描述。

```js
applyRelativeStyle()
```

示例输出：
2 hours, 23 minutes
1 year, 1 month

---

## -applyOffsetStyle

将日期显示为相对于当前时间的偏移量。

```js
applyOffsetStyle()
```

示例输出：
+2 hours
-3 months

---

## -applyTimerStyle

将日期显示为从当前时间开始计时的计时器。

```js
applyTimerStyle()
```

示例输出：
2:32
36:59:01

---
