---
title: "Color"
description: "存储包含不透明度的颜色数据。"
source: https://docs.scriptable.app/color/
upstreamLastModified: 2024-11-27
upstreamHash: 2775d909049dc4105fdaade7acc686adb1b7f1b91cb8bc07c172379e7ddf1ba4
translationStatus: draft
---

存储包含不透明度的颜色数据。

可以使用十六进制值（例如 #FF0000）和可选的 alpha 值来创建颜色，也可以使用提供的系统颜色来创建。

## hex

十六进制表示。

_只读。_

```js
hex: string
```

---

## red

颜色中红色的含量。

_只读。_

```js
red: number
```

---

## green

颜色中绿色的含量。

_只读。_

```js
green: number
```

---

## blue

颜色中蓝色的含量。

_只读。_

```js
blue: number
```

---

## alpha

颜色的 alpha 值。

_只读。_

```js
alpha: number
```

---

## +black

构造黑色。

```js
static black(): Color
```

### Return value

_Color_
黑色。

---

## +darkGray

构造深灰色。

```js
static darkGray(): Color
```

### Return value

_Color_
深灰色。

---

## +lightGray

构造浅灰色。

```js
static lightGray(): Color
```

### Return value

_Color_
浅灰色。

---

## +white

构造白色。

```js
static white(): Color
```

### Return value

_Color_
白色。

---

## +gray

构造灰色。

```js
static gray(): Color
```

### Return value

_Color_
灰色。

---

## +red

构造红色。

```js
static red(): Color
```

### Return value

_Color_
红色。

---

## +green

构造绿色。

```js
static green(): Color
```

### Return value

_Color_
绿色。

---

## +blue

构造蓝色。

```js
static blue(): Color
```

### Return value

_Color_
蓝色。

---

## +cyan

构造青色。

```js
static cyan(): Color
```

### Return value

_Color_
青色。

---

## +yellow

构造黄色。

```js
static yellow(): Color
```

### Return value

_Color_
黄色。

---

## +magenta

构造品红色。

```js
static magenta(): Color
```

### Return value

_Color_
品红色。

---

## +orange

构造橙色。

```js
static orange(): Color
```

### Return value

_Color_
橙色。

---

## +purple

构造紫色。

```js
static purple(): Color
```

### Return value

_Color_
紫色。

---

## +brown

构造棕色。

```js
static brown(): Color
```

### Return value

_Color_
棕色。

---

## +clear

构造透明色。

```js
static clear(): Color
```

### Return value

_Color_
透明色。

---

## -new Color

构造颜色。

```js
new Color(hex: string, alpha: number)
```

使用十六进制值和可选的 alpha 值构造新颜色。十六进制值可以指定 alpha 值，但如果提供了 alpha 值参数，该值将被忽略。有效的十六进制值示例：#ff0000、#00ff0080、#00f 和 #ff。井号是可选的。

### Parameters

**hex**
_string_
十六进制值。

**alpha**
_number_
Alpha 值。

---

## +dynamic

创建动态颜色。

```js
static dynamic(lightColor: Color, darkColor: Color): Color
```

动态颜色会根据系统的外观使用其浅色或深色变体。

动态颜色在与 `DrawContext` 一起使用时不被支持。

### Parameters

**lightColor**
_Color_
在浅色外观下使用的颜色。

**darkColor**
_Color_
在深色外观下使用的颜色。

### Return value

_Color_
动态颜色。

---
