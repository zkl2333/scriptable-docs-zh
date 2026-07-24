---
title: "UITable"
description: "渲染表格。"
source: https://docs.scriptable.app/uitable/
upstreamLastModified: 2024-11-27
upstreamHash: 2147eb46bb84798e2d47a008b2e07df8a87181d598eaa30256668bd3d8a9cd55
translationStatus: draft
---

渲染表格。

表格以结构化方式呈现数据。表格包含行，行又包含单元格。

## showSeparators

是否显示分隔线。

是否在行之间显示分隔线。默认为 false。

```js
showSeparators: bool
```

---

## -new UITable

构造一个表格。

```js
new UITable()
```

使用表格以结构化方式呈现数据。

---

## -addRow

添加一行。

```js
addRow(row: UITableRow)
```

向表格中添加一行。行在表格视图中垂直显示，即从上到下。行按添加顺序渲染。

### Parameters

**row**
_UITableRow_
要添加的行。

---

## -removeRow

移除一行。

```js
removeRow(row: UITableRow)
```

从表格中移除一行。

### Parameters

**row**
_UITableRow_
要移除的行。

---

## -removeAllRows

移除所有行。

```js
removeAllRows()
```

从表格中移除所有行。如果表格正在显示，你必须调用 `reload` 函数才能使更改在视觉上生效。

---

## -reload

重新加载表格。

```js
reload()
```

如果在表格视图显示时添加或移除行，你必须重新加载表格才能使更改生效。

---

## -present

呈现表格。

```js
present(fullscreen: bool): Promise
```

### Parameters

**fullscreen**
_bool_
可选。设置为 true 以全屏呈现表格。仅在应用内使用时有效。默认为 false。

### Return value

_Promise_
表格关闭后变为已完成状态的 Promise。

---
