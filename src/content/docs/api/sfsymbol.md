---
title: "SFSymbol"
description: "SF Symbol 的表示。"
source: https://docs.scriptable.app/sfsymbol/
upstreamLastModified: 2024-11-27
upstreamHash: d11d7286444427b1170feeced1e4a8cbd88fa22dab3b128d3b80eeccf9ad8285
translationStatus: draft
---

SF Symbol 的表示。

SF Symbol 是 Apple 的可配置图标，旨在与 San Francisco 字体完美搭配。

符号通过其名称引用。你可以在 [Apple 的 macOS 版 SF Symbols 应用](https://developer.apple.com/sf-symbols/)中找到符号名称。也可以在 iOS 上的 [SF Symbols Browser](https://apps.apple.com/us/app/sf-symbols-browser/id1491161336) 和 [San Fransymbols](https://apps.apple.com/us/app/san-fransymbols/id1504761986) 应用中浏览符号名称。

## image

将符号转换为图片。

_只读。_

```js
image: Image
```

---

## +named

构造一个 SF Symbol。

```js
static named(symbolName: string): SFSymbol
```

SF Symbol 是 Apple 的可配置图标，旨在与 San Francisco 字体完美搭配。

符号通过其名称引用。你可以在 [Apple 的 macOS 版 SF Symbols 应用](https://developer.apple.com/sf-symbols/)中找到符号名称。也可以在 iOS 上的 [SF Symbols Browser](https://apps.apple.com/us/app/sf-symbols-browser/id1491161336) 和 [San Fransymbols](https://apps.apple.com/us/app/san-fransymbols/id1504761986) 应用中浏览符号名称。

### Parameters

**symbolName**
_string_
符号的名称。

### Return value

_SFSymbol_
构造的 SF Symbol；如果不存在该名称的符号，则返回 null。

---

## -applyFont

使用指定的字体信息配置符号。

```js
applyFont(font: Font)
```

---

## -applyUltraLightWeight

将符号配置为使用超轻字重。

```js
applyUltraLightWeight()
```

---

## -applyThinWeight

将符号配置为使用纤细字重。

```js
applyThinWeight()
```

---

## -applyLightWeight

将符号配置为使用轻量字重。

```js
applyLightWeight()
```

---

## -applyRegularWeight

将符号配置为使用常规字重。

```js
applyRegularWeight()
```

---

## -applyMediumWeight

将符号配置为使用中等字重。

```js
applyMediumWeight()
```

---

## -applySemiboldWeight

将符号配置为使用半粗字重。

```js
applySemiboldWeight()
```

---

## -applyBoldWeight

将符号配置为使用粗体字重。

```js
applyBoldWeight()
```

---

## -applyHeavyWeight

将符号配置为使用加粗字重。

```js
applyHeavyWeight()
```

---

## -applyBlackWeight

将符号配置为使用 black 字重。

```js
applyBlackWeight()
```

---
