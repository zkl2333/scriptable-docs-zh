---
title: "WidgetStack"
source: https://docs.scriptable.app/widgetstack/
upstreamLastModified: 2024-11-27
upstreamHash: 860e99f83408e15aa110cd9cf90c9a532ddd285fb28a65c0d17c1b283978c0ef
translationStatus: source
---
Stack element shown in widget.

Shows a stack in the widget.

## backgroundColor

Background color of the widget.

```js
backgroundColor: Color
```

---

## backgroundImage

Background image.

```js
backgroundImage: Image
```

---

## backgroundGradient

Background gradient.

```js
backgroundGradient: LinearGradient
```

---

## spacing

Spacing between elements.

Specifies the spacing between elements in the stack. You can also use the `addSpacer()` function on the widget to add spacing between elements. Defaults to 0.

```js
spacing: number
```

---

## size

Size of the stack.

Specifies the size of the stack when shown in a widget. When a dimension is set to zero or less, the widget will automatically decide a length for that dimension. Both dimensions default to 0.

```js
size: Size
```

---

## cornerRadius

Radius of the corners.

Radius of the rounded corners. Defaults to 0.

```js
cornerRadius: number
```

---

## borderWidth

Border width.

Width of the border around the stack. Defaults to 0.

```js
borderWidth: number
```

---

## borderColor

Border color.

Color of the border around the stack. Defaults to black.

```js
borderColor: Color
```

---

## url

URL to open.

The URL will be opened when the text is tapped. This is only supported in medium and large widgets. Small widgets can only have a single tap target, which is specified by the `url` on the widget.

```js
url: string
```

---

## -addText

Add text to the stack.

```js
addText(text: string): WidgetText
```

Adds a text element to the stack. Use the properties on the returned element to style the text.

### Return value

_WidgetText_
Text element.

---

## -addDate

Add date to the widget.

```js
addDate(date: Date): WidgetDate
```

Adds a date element to the widget. Use the properties on the returned element to style the date.

### Return value

_WidgetDate_
Date element.

---

## -addImage

Add image to the stack.

```js
addImage(image: Image): WidgetImage
```

Adds an image element to the stack. Use the properties on the returned element to style the image.

### Return value

_WidgetImage_
Image element.

---

## -addSpacer

Add spacer.

```js
addSpacer(length: number): WidgetSpacer
```

Adds a spacer to the stack. This can be used to offset the content horizontally in the stack.

### Parameters

**length**
_number_
Length of the spacer. Pass null to create a spacer with a flexible length.

### Return value

_WidgetSpacer_
Spacer element.

---

## -addStack

Add stack.

```js
addStack(): WidgetStack
```

Adds a stack to the widget. Stacks layout elements horizontally by default.

### Return value

_WidgetStack_
Stack element.

---

## -setPadding

Set padding.

```js
setPadding(top: number, leading: number, bottom: number, trailing: number)
```

Sets the padding on each side of the stack.

### Parameters

**top**
_number_
Padding on the top edge.

**leading**
_number_
Padding on the leading edge.

**bottom**
_number_
Padding on the bottom edge.

**trailing**
_number_
Padding on the trailing edge.

---

## -useDefaultPadding

Use the default padding.

```js
useDefaultPadding()
```

Configure the stack to use the default padding. Any padding previously defined with `setPadding()` will be discarded.

---

## -topAlignContent

Top aligns the content.

```js
topAlignContent()
```

Specifies that content should be top aligned. This is the default.

---

## -centerAlignContent

Center aligns the content.

```js
centerAlignContent()
```

Specifies that content should be center aligned.

---

## -bottomAlignContent

Bottom aligns the content.

```js
bottomAlignContent()
```

Specifies that content should be bottom aligned.

---

## -layoutHorizontally

Layout elements horizontally.

```js
layoutHorizontally()
```

Specifies that the stack should layout elements horizontally. This is the default.

---

## -layoutVertically

Layout elements vertically.

```js
layoutVertically()
```

Specifies that the stack should layout elements vertically.

---
