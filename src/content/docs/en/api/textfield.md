---
title: "TextField"
source: https://docs.scriptable.app/textfield/
upstreamLastModified: 2024-11-27
upstreamHash: 3c37a53a05bab46019f8b11e1c584c087a51039dc64be2c423df256dbea539c6
translationStatus: source
---
Text field in an alert.

Use the text field to customize the appearance of the text entered into it.

You do not create create instances of this. Instead you should add a text field to an Alert using the `addTextField()` and `addSecureTextField()` on the alert.

## text

Text in the text field.

```js
text: string
```

---

## placeholder

Placeholder shown in the text field while it is empty.

```js
placeholder: string
```

---

## isSecure

Hides the text that is entered when set to true.

The default value is false.

```js
isSecure: bool
```

---

## textColor

Color of the text.

```js
textColor: Color
```

---

## font

Font of the text.

```js
font: Font
```

---

## -setDefaultKeyboard

Use the default keyboard for entering text.

```js
setDefaultKeyboard()
```

---

## -setNumberPadKeyboard

Use a keyboard that prominently features the numbers 0 through 9.

```js
setNumberPadKeyboard()
```

---

## -setDecimalPadKeyboard

Use a numeric keyboard with a decimal point for entering text.

```js
setDecimalPadKeyboard()
```

---

## -setNumbersAndPunctuationKeyboard

Use a numeric keyboard with punctuation for entering text.

```js
setNumbersAndPunctuationKeyboard()
```

---

## -setPhonePadKeyboard

Use a keyboard that prominently feaetures the numbers 0 through 9 and the * and # characters.

```js
setPhonePadKeyboard()
```

---

## -setWebSearchKeyboard

Use a keyboard that prominently features the space and period characters.

```js
setWebSearchKeyboard()
```

---

## -setEmailAddressKeyboard

Use a keyboard that prominently features the @, period and space characters.

```js
setEmailAddressKeyboard()
```

---

## -setURLKeyboard

Use a keyboard that prominently faetures the period and slash characters and the ".com" string.

```js
setURLKeyboard()
```

---

## -setTwitterKeyboard

Use a keyboard that prominently features the @ and # characters.

```js
setTwitterKeyboard()
```

---

## -leftAlignText

Left aligns the text.

```js
leftAlignText()
```

This is the default text alignment.

---

## -centerAlignText

Center aligns the text.

```js
centerAlignText()
```

---

## -rightAlignText

Right aligns the text.

```js
rightAlignText()
```

---
