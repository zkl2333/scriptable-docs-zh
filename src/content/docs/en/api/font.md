---
title: "Font"
source: https://docs.scriptable.app/font/
upstreamLastModified: 2024-11-27
upstreamHash: e350219eae654760aad2d10c6e7766a34f90d02eff3cf40fe8290dff2da5746c
translationStatus: source
---
Represents a font and text size.

The font can be used to style texts, for example in widgets.

## -new Font

Constructs a new font.

```js
new Font(name: string, size: number)
```

Refer to [iosfonts.com](http://iosfonts.com/) for a list of the fonts that are available in iOS and iPadOS.

### Parameters

**name**
_string_
Name of the font.

**size**
_number_
Size of the font.

---

## +largeTitle

Preferred font for large titles.

```js
static largeTitle(): Font
```

### Return value

_Font_
Preferred font.

---

## +title1

Preferred font for first level hierarchical headings.

```js
static title1(): Font
```

### Return value

_Font_
Preferred font.

---

## +title2

Preferred font for second level hierarchical headings.

```js
static title2(): Font
```

### Return value

_Font_
Preferred font.

---

## +title3

Preferred font for third level hierarchical headings.

```js
static title3(): Font
```

### Return value

_Font_
Preferred font.

---

## +headline

Preferred font for headings.

```js
static headline(): Font
```

### Return value

_Font_
Preferred font.

---

## +subheadline

Preferred font for subheadings.

```js
static subheadline(): Font
```

### Return value

_Font_
Preferred font.

---

## +body

Preferred font for body texts.

```js
static body(): Font
```

### Return value

_Font_
Preferred font.

---

## +callout

Preferred font for callouts.

```js
static callout(): Font
```

### Return value

_Font_
Preferred font.

---

## +footnote

Preferred font for footnotes.

```js
static footnote(): Font
```

### Return value

_Font_
Preferred font.

---

## +caption1

Preferred font for standard captions.

```js
static caption1(): Font
```

### Return value

_Font_
Preferred font.

---

## +caption2

Preferred font for alternate captions.

```js
static caption2(): Font
```

### Return value

_Font_
Preferred font.

---

## +systemFont

Creates a system font.

```js
static systemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +ultraLightSystemFont

Creates an ultra light system font.

```js
static ultraLightSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +thinSystemFont

Creates a thin system font.

```js
static thinSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +lightSystemFont

Creates a light system font.

```js
static lightSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +regularSystemFont

Creates a regular system font.

```js
static regularSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +mediumSystemFont

Creates a medium system font.

```js
static mediumSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +semiboldSystemFont

Creates a semibold system font.

```js
static semiboldSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +boldSystemFont

Creates a bold system font.

```js
static boldSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +heavySystemFont

Creates a heavy system font.

```js
static heavySystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +blackSystemFont

Creates a font with the system appearance with the black weight.

```js
static blackSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +italicSystemFont

Creates an italic system font.

```js
static italicSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +ultraLightMonospacedSystemFont

Creates an ultra light monospaced system font.

```js
static ultraLightMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +thinMonospacedSystemFont

Creates a thin monospaced system font.

```js
static thinMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +lightMonospacedSystemFont

Creates a light monospaced system font.

```js
static lightMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +regularMonospacedSystemFont

Creates a regular monospaced system font.

```js
static regularMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +mediumMonospacedSystemFont

Creates a medium monospaced system font.

```js
static mediumMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +semiboldMonospacedSystemFont

Creates a semibold monospaced system font.

```js
static semiboldMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +boldMonospacedSystemFont

Creates a bold monospaced system font..

```js
static boldMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +heavyMonospacedSystemFont

Creates a heavy monospaced system font.

```js
static heavyMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +blackMonospacedSystemFont

Creates a monospaced system font with the black weight.

```js
static blackMonospacedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +ultraLightRoundedSystemFont

Creates an ultra light and rounded system font.

```js
static ultraLightRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +thinRoundedSystemFont

Creates a thin and rounded system font.

```js
static thinRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +lightRoundedSystemFont

Creates a light and rounded system font.

```js
static lightRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +regularRoundedSystemFont

Creates a regular and rounded system font.

```js
static regularRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +mediumRoundedSystemFont

Creates a medium and rounded system font.

```js
static mediumRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +semiboldRoundedSystemFont

Creates a semibold and rounded system font.

```js
static semiboldRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +boldRoundedSystemFont

Creates a bold and rounded system font.

```js
static boldRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +heavyRoundedSystemFont

Creates a heavy and rounded system font.

```js
static heavyRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---

## +blackRoundedSystemFont

Creates a rounded system font with the black weight.

```js
static blackRoundedSystemFont(size: number): Font
```

### Parameters

**size**
_number_
Size of the text.

### Return value

_Font_
Font.

---
