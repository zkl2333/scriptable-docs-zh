---
title: "UITableRow"
description: "UITable 中的行。"
source: https://docs.scriptable.app/uitablerow/
upstreamLastModified: 2024-11-27
upstreamHash: 87541698616caac2981e261f1f6fa338eeffc7c7910cba6549c865763b9647e3
translationStatus: draft
---

UITable 中的行。

行可以添加到 UITable 实例中。行在 UITable 中按添加到表格的顺序垂直显示。行包含单元格，单元格按添加到行中的顺序水平显示。

## cellSpacing

单元格之间的间距。

指定行中单元格之间的水平间距。

```js
cellSpacing: number
```

---

## height

行的高度。

行的高度默认为 44。

```js
height: number
```

---

## isHeader

该行是否为标题。

标题是高亮显示的单元格，帮助用户理解上下文。默认为 false。

```js
isHeader: bool
```

---

## dismissOnSelect

选中行时是否关闭表格。

此属性仅在行可选中时有效，即 `onSelect` 有值时。否则将被忽略。

默认为 true。

```js
dismissOnSelect: bool
```

---

## onSelect

选中行时调用。

在表格呈现时选中行时调用。如果此属性没有值，则该行不可选中。默认为 null。

当表格在 Siri 中呈现时，行无法被点击。

```js
onSelect: fn()
```

---

## backgroundColor

背景颜色。

```js
backgroundColor: Color
```

---

## -new UITableRow

构造一行。

```js
new UITableRow()
```

行在 UITable 中垂直显示。一行包含水平显示的单元格。

---

## -addCell

添加一个单元格。

```js
addCell(cell: UITableCell)
```

向行中添加一个单元格。请注意，单元格按添加到行中的顺序显示。

### Parameters

**cell**
_UITableCell_
要添加到行的单元格。

---

## -addText

添加文本单元格。

```js
addText(title: string, subtitle: string): UITableCell
```

构造一个包含指定字符串的新单元格并将其添加到行中。

### Parameters

**title**
_string_
可选的要在单元格中显示的标题。

**subtitle**
_string_
可选的显示在单元格标题下方的副标题。

### Return value

_UITableCell_
构造的单元格。

---

## -addImage

添加图像单元格。

```js
addImage(image: Image): UITableCell
```

构造一个包含指定图像的新单元格并将其添加到行中。

### Parameters

**image**
_Image_
要在单元格中显示的图像。

### Return value

_UITableCell_
构造的单元格。

---

## -addImageAtURL

添加图像单元格。

```js
addImageAtURL(url: string): UITableCell
```

构造一个加载指定 URL 处图像的新单元格并将其添加到行中。

### Parameters

**url**
_string_
图像的 URL。

### Return value

_UITableCell_
构造的单元格。

---

## -addButton

添加按钮单元格。

```js
addButton(title: string): UITableCell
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
