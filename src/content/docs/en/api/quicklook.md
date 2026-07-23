---
title: "QuickLook"
source: https://docs.scriptable.app/quicklook/
upstreamLastModified: 2024-11-27
upstreamHash: 473038fb14ae30f58ebdd9340a1d35d0d5153390aaffaa6f0f0e0137a2052130
translationStatus: source
---
Presents an item.

Use the quick look to present a file, an image or text string. The quick look will try to choose the best suited presentation of the item.

## +present

Presents the item.

```js
static present(item: any, fullscreen: bool): Promise
```

Chooses the best suited presentation of the item and performs
the presentation if possible.

### Parameters

**item**
_any_
Item to be present.

**fullscreen**
_bool_
Optional. Set to true to present the item in fullscreen. This only has an effect when used within the app. Defaults to false.

### Return value

_Promise_
Promise that is fulfilled when the quick look is dismissed.

---
