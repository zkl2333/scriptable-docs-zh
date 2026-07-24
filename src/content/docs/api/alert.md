---
title: "Alert"
description: "显示警告框。"
source: https://docs.scriptable.app/alert/
upstreamLastModified: 2024-11-27
upstreamHash: f43de6c375867cdd839e9cdde63854d3446e52d16863d07599937e6c70bd411c
translationStatus: draft
---

显示警告框。

使用此功能配置以模态方式或表单方式显示的警告框。配置警告框后，调用 presentAlert() 或 presentSheet() 来呈现警告框。这两种呈现方法将返回一个值，该值在完成时携带所选操作的索引。

## title

警告框中显示的标题。通常是一个简短的字符串。

```js
title: string
```

---

## message

警告框中显示的详细消息。

```js
message: string
```

---

## -new Alert

构造一个新的警告框。

```js
new Alert()
```

---

## -addAction

向警告框中添加一个操作。

```js
addAction(title: string)
```

向警告框中添加一个操作按钮。要检查是否选择了某个操作，应使用 presentAlert() 和 presentSheet() 返回的 Promise 解析时提供的第一个参数。

### Parameters

**title**
_string_
操作的标题。

---

## -addDestructiveAction

向警告框中添加一个破坏性操作。

```js
addDestructiveAction(title: string)
```

破坏性操作的标题具有红色文本颜色，表示该操作可能会修改或删除数据。

### Parameters

**title**
_string_
操作的标题。

---

## -addCancelAction

向警告框中添加一个取消操作。

```js
addCancelAction(title: string)
```

向警告框中添加一个取消操作。当选择取消操作时，presentAlert() 或 presentSheet() 提供的索引将始终为 -1。请注意，在 iPad 上运行并使用 presentSheet() 呈现时，该操作不会显示在操作列表中。通过点击表单外部来取消操作。

一个警告框只能包含一个取消操作。尝试添加更多取消操作将移除之前添加的任何取消操作。

### Parameters

**title**
_string_
操作的标题。

---

## -addTextField

添加一个提示用户输入的文本字段。

```js
addTextField(placeholder: string, text: string): TextField
```

向警告框控制器添加一个文本字段，提示用户输入。使用 textFieldValue() 并提供文本字段的索引来检索文本字段的值。文本字段的索引按添加到警告框的顺序分配，从 0 开始。

使用表单呈现时不支持文本字段。

### Parameters

**placeholder**
_string_
可选的占位符，当文本字段为空时显示。

**text**
_string_
可选的文本字段默认值。

### Return value

_TextField_
添加到警告框的文本字段。

---

## -addSecureTextField

添加一个提示用户输入的安全文本字段。

```js
addSecureTextField(placeholder: string, text: string): TextField
```

向警告框控制器添加一个安全文本字段，提示用户输入。输入到安全文本字段中的值将被隐藏为圆点。使用 textFieldValue() 并提供文本字段的索引来检索文本字段的值。文本字段的索引按添加到警告框的顺序分配，从 0 开始。

### Parameters

**placeholder**
_string_
可选的占位符，当文本字段为空时显示。

**text**
_string_
可选的文本字段默认值。

### Return value

_TextField_
添加到警告框的文本字段。

---

## -textFieldValue

检索文本字段的值。

```js
textFieldValue(index: number): string
```

检索使用 addTextField() 或 addSecureTextField() 添加的文本字段的值。文本字段的索引按添加到警告框的顺序分配，从 0 开始。

### Parameters

**index**
_number_
要检索其值的文本字段索引。

### Return value

_string_
指定索引处文本字段的值。

---

## -present

以模态方式呈现警告框。

```js
present(): Promise<number>
```

这是 presentAlert() 的简写。

### Return value

_Promise_
完成时携带所选操作索引的 Promise。

---

## -presentAlert

以模态方式呈现警告框。

```js
presentAlert(): Promise<number>
```

### Return value

_Promise_
完成时携带所选操作索引的 Promise。

---

## -presentSheet

以表单方式呈现警告框。

```js
presentSheet(): Promise<number>
```

### Return value

_Promise_
完成时携带所选操作索引的 Promise。

---
