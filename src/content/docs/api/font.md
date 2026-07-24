---
title: "Font"
description: "表示字体和文本大小。"
source: https://docs.scriptable.app/font/
upstreamLastModified: 2024-11-27
upstreamHash: e350219eae654760aad2d10c6e7766a34f90d02eff3cf40fe8290dff2da5746c
translationStatus: draft
---

表示字体和文本大小。

字体可用于设置文本样式，例如在组件中。

## -new Font

构造新字体。

```js
new Font(name: string, size: number)
```

有关 iOS 和 iPadOS 中可用字体的列表，请参阅 [iosfonts.com](http://iosfonts.com/)。

### Parameters

**name**
_string_
字体名称。

**size**
_number_
字体大小。

---

## +largeTitle

适用于大标题的首选字体。

```js
static largeTitle(): Font
```

### Return value

_Font_
首选字体。

---

## +title1

适用于一级层次标题的首选字体。

```js
static title1(): Font
```

### Return value

_Font_
首选字体。

---

## +title2

适用于二级层次标题的首选字体。

```js
static title2(): Font
```

### Return value

_Font_
首选字体。

---

## +title3

适用于三级层次标题的首选字体。

```js
static title3(): Font
```

### Return value

_Font_
首选字体。

---

## +headline

适用于标题的首选字体。

```js
static headline(): Font
```

### Return value

_Font_
首选字体。

---

## +subheadline

适用于副标题的首选字体。

```js
static subheadline(): Font
```

### Return value

_Font_
首选字体。

---

## +body

适用于正文的首选字体。

```js
static body(): Font
```

### Return value

_Font_
首选字体。

---

## +callout

适用于标注文本的首选字体。

```js
static callout(): Font
```

### Return value

_Font_
首选字体。

---

## +footnote

适用于脚注的首选字体。

```js
static footnote(): Font
```

### Return value

_Font_
首选字体。

---

## +caption1

适用于标准说明文字的首选字体。

```js
static caption1(): Font
```

### Return value

_Font_
首选字体。

---

## +caption2

适用于备用说明文字的首选字体。

```js
static caption2(): Font
```

### Return value

_Font_
首选字体。

---

## +systemFont

创建系统字体。

```js
static systemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +ultraLightSystemFont

创建超轻系统字体。

```js
static ultraLightSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +thinSystemFont

创建纤细系统字体。

```js
static thinSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +lightSystemFont

创建轻量系统字体。

```js
static lightSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +regularSystemFont

创建常规系统字体。

```js
static regularSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +mediumSystemFont

创建中等系统字体。

```js
static mediumSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +semiboldSystemFont

创建半粗系统字体。

```js
static semiboldSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +boldSystemFont

创建粗体系统字体。

```js
static boldSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +heavySystemFont

创建加粗系统字体。

```js
static heavySystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +blackSystemFont

创建具有 black 字重的系统外观字体。

```js
static blackSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +italicSystemFont

创建斜体系统字体。

```js
static italicSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +ultraLightMonospacedSystemFont

创建超轻等宽系统字体。

```js
static ultraLightMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +thinMonospacedSystemFont

创建纤细等宽系统字体。

```js
static thinMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +lightMonospacedSystemFont

创建轻量等宽系统字体。

```js
static lightMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +regularMonospacedSystemFont

创建常规等宽系统字体。

```js
static regularMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +mediumMonospacedSystemFont

创建中等等宽系统字体。

```js
static mediumMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +semiboldMonospacedSystemFont

创建半粗等宽系统字体。

```js
static semiboldMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +boldMonospacedSystemFont

创建粗体等宽系统字体。

```js
static boldMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +heavyMonospacedSystemFont

创建加粗等宽系统字体。

```js
static heavyMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +blackMonospacedSystemFont

创建具有 black 字重的等宽系统字体。

```js
static blackMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +ultraLightRoundedSystemFont

创建超轻圆角系统字体。

```js
static ultraLightRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +thinRoundedSystemFont

创建纤细圆角系统字体。

```js
static thinRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +lightRoundedSystemFont

创建轻量圆角系统字体。

```js
static lightRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +regularRoundedSystemFont

创建常规圆角系统字体。

```js
static regularRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +mediumRoundedSystemFont

创建中等圆角系统字体。

```js
static mediumRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +semiboldRoundedSystemFont

创建半粗圆角系统字体。

```js
static semiboldRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +boldRoundedSystemFont

创建粗体圆角系统字体。

```js
static boldRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +heavyRoundedSystemFont

创建加粗圆角系统字体。

```js
static heavyRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---

## +blackRoundedSystemFont

创建具有 black 字重的圆角系统字体。

```js
static blackRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
文本大小。

### Return value

_Font_
字体。

---
