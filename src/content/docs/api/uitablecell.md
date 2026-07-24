---
title: "UITableCell"
description: "UITableRow 中的单元格。"
source: https://docs.scriptable.app/uitablecell/
upstreamLastModified: 2024-11-27
upstreamHash: cf71b06c1404d2a4e529fedb2fce510911cf5be3ccc0e6a23cbff491f0154ed9
translationStatus: draft
---

UITableRow 中的单元格。

单元格在 UITableRow 中水平显示，UITableRow 又在 UITable 中垂直显示。单元格具有内容，例如文本或图像。

## widthWeight

单元格的相对宽度。

宽度权重指定单元格的相对宽度。在计算单元格的绝对宽度时，会考虑所有宽度权重。考虑以下示例。

单元格 A 的宽度权重为 50。
单元格 B 的宽度权重为 100。
单元格 C 的宽度权重为 150。

假设行的绝对宽度为 100。宽度将分配给单元格 A、B 和 C。B 将是 A 的两倍宽，但 C 将比 B 宽 50%，是 A 的三倍宽。

```js
widthWeight: number
```

---

## onTap

按钮被点击时调用。

当表格在 Siri 中呈现时，按钮无法被点击。

```js
onTap: fn()
```

---

## dismissOnTap

按钮被点击时是否关闭表格。

默认为 false。

```js
dismissOnTap: bool
```

---

## titleColor

标题的颜色。

这仅对带有标题的单元格有效。默认颜色为 null，在这种情况下，会根据应用主题和脚本运行的上下文自动选择合适的颜色。

```js
titleColor: Color
```

---

## subtitleColor

副标题的颜色。

这仅对带有副标题的单元格有效。默认颜色为 null，在这种情况下，会根据应用主题和脚本运行的上下文自动选择合适的颜色。

```js
subtitleColor: Color
```

---

## titleFont

标题的字体。

```js
titleFont: Font
```

---

## subtitleFont

副标题的字体。

```js
subtitleFont: Font
```

---

## +text

构造文本单元格。

```js
static text(title: string, subtitle: string): UITableCell
```

构造一个包含文本的新单元格。

### Parameters

**title**
_string_
可选的要在单元格中显示的标题。

**subtitle**
_string_
可选的显示在标题下方的副标题。

### Return value

_UITableCell_
构造的单元格。

---

## +image

构造图像单元格。

```js
static image(image: Image): UITableCell
```

构造一个包含图像的新单元格。

### Parameters

**image**
_Image_
要在单元格中显示的图像。

### Return value

_UITableCell_
构造的单元格。

---

## +imageAtURL

构造图像单元格。

```js
static imageAtURL(url: string): UITableCell
```

构造一个加载指定 URL 处图像的新单元格。

### Parameters

**url**
_string_
图像的 URL。

### Return value

_UITableCell_
构造的单元格。

---

## +button

构造按钮单元格。

```js
static button(title: string): UITableCell
```

构造一个包含按钮的新单元格。设置 `onTap` 属性以指定点击按钮时要执行的操作。

### Parameters

**title**
_string_
按钮的标题。

### Return value

_UITableCell_
构造的单元格。

---

## -leftAligned

左对齐内容。

```js
leftAligned()
```

指定单元格中的内容应左对齐。

---

## -centerAligned

居中对齐内容。

```js
centerAligned()
```

指定单元格中的内容应居中对齐。

---

## -rightAligned

右对齐内容。

```js
rightAligned()
```

指定单元格中的内容应右对齐。

---
