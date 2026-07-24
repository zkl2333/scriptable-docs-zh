---
title: "TextField"
description: "警告框中的文本字段。"
source: https://docs.scriptable.app/textfield/
upstreamLastModified: 2024-11-27
upstreamHash: 3c37a53a05bab46019f8b11e1c584c087a51039dc64be2c423df256dbea539c6
translationStatus: draft
---

警告框中的文本字段。

使用文本字段自定义输入文本的外观。

你不需要直接创建此类型的实例，而应使用 Alert 上的 `addTextField()` 和 `addSecureTextField()` 向警告框中添加文本字段。

## text

文本字段中的文本。

```js
text: string
```

---

## placeholder

文本字段为空时显示的占位符。

```js
placeholder: string
```

---

## isSecure

设置为 true 时隐藏输入的文本。

默认值为 false。

```js
isSecure: bool
```

---

## textColor

文本的颜色。

```js
textColor: Color
```

---

## font

文本的字体。

```js
font: Font
```

---

## -setDefaultKeyboard

使用默认键盘输入文本。

```js
setDefaultKeyboard()
```

---

## -setNumberPadKeyboard

使用突出显示数字 0 到 9 的键盘。

```js
setNumberPadKeyboard()
```

---

## -setDecimalPadKeyboard

使用带有小数点的数字键盘输入文本。

```js
setDecimalPadKeyboard()
```

---

## -setNumbersAndPunctuationKeyboard

使用带有标点符号的数字键盘输入文本。

```js
setNumbersAndPunctuationKeyboard()
```

---

## -setPhonePadKeyboard

使用突出显示数字 0 到 9 以及 * 和 # 字符的键盘。

```js
setPhonePadKeyboard()
```

---

## -setWebSearchKeyboard

使用突出显示空格和句点字符的键盘。

```js
setWebSearchKeyboard()
```

---

## -setEmailAddressKeyboard

使用突出显示 @、句点和空格字符的键盘。

```js
setEmailAddressKeyboard()
```

---

## -setURLKeyboard

使用突出显示句点、斜杠字符和 ".com" 字符串的键盘。

```js
setURLKeyboard()
```

---

## -setTwitterKeyboard

使用突出显示 @ 和 # 字符的键盘。

```js
setTwitterKeyboard()
```

---

## -leftAlignText

左对齐文本。

```js
leftAlignText()
```

这是默认的文本对齐方式。

---

## -centerAlignText

居中对齐文本。

```js
centerAlignText()
```

---

## -rightAlignText

右对齐文本。

```js
rightAlignText()
```

---
