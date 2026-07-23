---
title: "ShareSheet"
source: https://docs.scriptable.app/sharesheet/
upstreamLastModified: 2024-11-27
upstreamHash: 1e14a4da8de7a747189590538fc52f2b2f37230e0295a12dd749bd1cdd52c01c
translationStatus: source
---
Offers standard activities to perform on items.

The activity picker presents activities that can be performed on a set of items. For example sending an item via an email or SMS, saving an item to disk or opening
an item in a third party app.
Available activites vary depending on the provided items.

## +present

Presents the activity picker.

```js
static present(activityItems: [any]): Promise<{string: any}>
```

Presents a share sheet with an array of items to share. The activities included in the presented sheet will vary based
on the type of item.

### Parameters

**activityItems**
_[any]_
Items to perform activity on.

### Return value

_Promise_
Promise carrying a value that tells which activity that was performed, if any. The promise is fulfilled when the sheet is dismissed.

---
