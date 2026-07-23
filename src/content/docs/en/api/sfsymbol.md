---
title: "SFSymbol"
source: https://docs.scriptable.app/sfsymbol/
upstreamLastModified: 2024-11-27
upstreamHash: d11d7286444427b1170feeced1e4a8cbd88fa22dab3b128d3b80eeccf9ad8285
translationStatus: source
---
Representation of a SF symbol.

SF symbols are Apple's configurable icons that are designed to look great with the San Francisco font.

Symbols are referenced by their name. You can find the symbol names in [Apple's SF Symbols app for macOS](https://developer.apple.com/sf-symbols/). You can also browse symbol names in the [SF Symbols Browser](https://apps.apple.com/us/app/sf-symbols-browser/id1491161336) and [San Fransymbols](https://apps.apple.com/us/app/san-fransymbols/id1504761986) apps for iOS.

## image

Convert the symbol to an image.

_Read-only._

```js
image: Image
```

---

## +named

Constructs a SF symbol.

```js
static named(symbolName: string): SFSymbol
```

SF symbols are Apple's configurable icons that are designed to look great with the San Francisco font.

Symbols are referenced by their name. You can find the symbol names in [Apple's SF Symbols app for macOS](https://developer.apple.com/sf-symbols/). You can also browse symbol names in the [SF Symbols Browser](https://apps.apple.com/us/app/sf-symbols-browser/id1491161336) and [San Fransymbols](https://apps.apple.com/us/app/san-fransymbols/id1504761986) apps for iOS.

### Parameters

**symbolName**
_string_
Name of the symbol.

### Return value

_SFSymbol_
Constructed SF symbol or null if no symbol with the name exists.

---

## -applyFont

Configures the symbol with the specified font information.

```js
applyFont(font: Font)
```

---

## -applyUltraLightWeight

Configures the symbol to use an ultra light weight.

```js
applyUltraLightWeight()
```

---

## -applyThinWeight

Configures the symbol to use an thin weight.

```js
applyThinWeight()
```

---

## -applyLightWeight

Configures the symbol to use an light weight.

```js
applyLightWeight()
```

---

## -applyRegularWeight

Configures the symbol to use an regular weight.

```js
applyRegularWeight()
```

---

## -applyMediumWeight

Configures the symbol to use an medium weight.

```js
applyMediumWeight()
```

---

## -applySemiboldWeight

Configures the symbol to use an semibold weight.

```js
applySemiboldWeight()
```

---

## -applyBoldWeight

Configures the symbol to use an bold weight.

```js
applyBoldWeight()
```

---

## -applyHeavyWeight

Configures the symbol to use an heavy weight.

```js
applyHeavyWeight()
```

---

## -applyBlackWeight

Configures the symbol to use an black weight.

```js
applyBlackWeight()
```

---
