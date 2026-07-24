---
title: "DrawContext"
description: "用于绘制图片的上下文。"
source: https://docs.scriptable.app/drawcontext/
upstreamLastModified: 2024-11-27
upstreamHash: 011d0e0f3f3de055d6252d5d5bd83833777d89a8095d127716d3a2d2eed70dbb
translationStatus: draft
---

用于绘制图片的上下文。

DrawContext 实例是一个画布，你可以在上面使用形状、文本和其他图片来绘制图像。你必须通过设置 size 属性来指定画布的大小。在开始绘制之后、结束绘制之前的任何时候，你都可以调用 getImage() 来获取绘图的图像对象。

## size

画布的大小。

指定你正在绘制的画布的大小。getImage() 返回的图像将具有此精确大小，除非 respectScreenScale 为 true。

```js
size: Size
```

---

## respectScreenScale

启用以遵循屏幕的缩放比例。

设备具有屏幕缩放比例，用于在逻辑坐标空间和设备坐标空间之间进行转换。例如，Retina 屏幕的屏幕缩放比例为 2 或 3，意味着逻辑坐标空间中的一个点由四个或九个像素表示。遵循屏幕缩放比例会将画布的指定大小乘以屏幕缩放比例。例如，当屏幕缩放比例为 3 的 Retina 屏幕渲染时，200x200 大小的画布将变为 600x600。

当禁用遵循屏幕缩放比例时，你可能会发现图像看起来模糊，因为你指定的大小在屏幕上渲染时会被拉伸。默认值为 false。

```js
respectScreenScale: bool
```

---

## opaque

确定上下文是否不透明。

启用后，你的图像将被渲染为不透明。默认值为 true。

```js
opaque: bool
```

---

## -new DrawContext

构造一个用于绘制的画布。

```js
new DrawContext()
```

构造一个新的画布，用于在其上绘制图像、形状和文本。

---

## -getImage

获取图像。

```js
getImage(): Image
```

调用此方法以获取你已绘制到上下文中的图像。

### Return value

_Image_
绘制到上下文中的图像。

---

## -drawImageInRect

在指定的矩形中绘制图像。

```js
drawImageInRect(image: Image, rect: Rect)
```

在矩形中绘制图像。图像将被缩放以适应矩形。

### Parameters

**image**
_Image_
要绘制的图像。

**rect**
_Rect_
在其中绘制图像的矩形。

---

## -drawImageAtPoint

在指定的点绘制图像。

```js
drawImageAtPoint(image: Image, point: Point)
```

在指定点绘制图像。图像的左上角将绘制在指定点处。

### Parameters

**image**
_Image_
要绘制的图像。

**point**
_Point_
绘制图像左上角的点。

---

## -setFillColor

设置填充颜色。

```js
setFillColor(color: Color)
```

设置执行填充操作时要使用的填充颜色。之后执行的任何填充操作都将使用指定颜色填充，直到再次调用 setFillColor。

### Parameters

**color**
_Color_
要为填充设置的颜色。

---

## -setStrokeColor

设置描边颜色。

```js
setStrokeColor(color: Color)
```

设置执行描边操作时要使用的描边颜色。之后执行的任何描边操作都将使用指定颜色描边，直到再次调用 setStrokeColor。

### Parameters

**color**
_Color_
要为描边设置的颜色。

---

## -setLineWidth

设置描边的线条宽度。

```js
setLineWidth(width: number)
```

设置执行描边操作时要使用的线条宽度。

### Parameters

**width**
_number_
用于描边的线条宽度。

---

## -fill

填充矩形。

```js
fill(rect: Rect)
```

使用调用 setFillColor 时设置的颜色填充矩形。

### Parameters

**rect**
_Rect_
要填充的矩形。

---

## -fillRect

填充矩形。

```js
fillRect(rect: Rect)
```

使用调用 setFillColor 时设置的颜色填充矩形。

### Parameters

**rect**
_Rect_
要填充的矩形。

---

## -fillEllipse

填充椭圆。

```js
fillEllipse(rect: Rect)
```

使用调用 setFillColor 时设置的颜色填充适合指定矩形的椭圆。

### Parameters

**rect**
_Rect_
包含要填充椭圆的矩形。

---

## -stroke

描边矩形。

```js
stroke(rect: Rect)
```

使用调用 setStrokeColor 时设置的颜色围绕矩形绘制一条线。线条将具有调用 setLineWidth 时设置的宽度。

### Parameters

**rect**
_Rect_
要描边的矩形。

---

## -strokeRect

描边矩形。

```js
strokeRect(rect: Rect)
```

使用调用 setStrokeColor 时设置的颜色围绕矩形绘制一条线。线条将具有调用 setLineWidth 时设置的宽度。

### Parameters

**rect**
_Rect_
要描边的矩形。

---

## -strokeEllipse

描边椭圆。

```js
strokeEllipse(rect: Rect)
```

围绕适合指定矩形的椭圆绘制一条线。线条将具有调用 setStrokeColor 时设置的颜色和调用 setLineWidth 时设置的宽度。

### Parameters

**rect**
_Rect_
包含要描边椭圆的矩形。

---

## -addPath

向上下文中添加路径。

```js
addPath(path: Path)
```

向上下文中添加路径后，可以通过调用 strokePath 和 fillPath 对路径进行描边或填充。请注意，只有最近添加的路径会受到 strokePath 和 fillPath 调用的影响。

### Parameters

**path**
_Path_
要添加到上下文的路径。

---

## -strokePath

描边最近添加的路径。

```js
strokePath()
```

使用 setStrokeColor 设置的颜色和 setLineWidth 设置的线条宽度对最近添加到上下文中的路径进行描边。

---

## -fillPath

填充最近添加的路径。

```js
fillPath()
```

使用 setFillColor 设置的颜色填充最近添加到上下文中的路径。

---

## -drawText

在指定位置绘制文本。

```js
drawText(text: string, pos: Point)
```

调用此方法将文本字符串绘制到上下文中。文本的左上角将绘制在指定位置。

### Parameters

**text**
_string_
要绘制的文本。

**pos**
_Point_
绘制文本左上角的位置。

---

## -drawTextInRect

在矩形中绘制文本。

```js
drawTextInRect(text: string, rect: Rect)
```

调用此方法在矩形中绘制文本字符串。在绘制文本之前，通过调用 setTextAlignedLeft、setTextAlignedCenter 或 setTextAlignedRight 来指定文本在矩形内的对齐方式。

### Parameters

**text**
_string_
要绘制的文本。

**rect**
_Rect_
在其中绘制文本的矩形。

---

## -setFontSize

设置绘制文本时使用的字体大小。

在版本 1.5 中已弃用。请改用 setFont() 函数。

```js
setFontSize(size: number)
```

设置在上下文中绘制文本时使用的字体大小。

### Parameters

**size**
_number_
绘制文本时使用的字体大小。

---

## -setFont

设置绘制文本时使用的字体。

```js
setFont(font: Font)
```

设置在上下文中绘制文本时使用的字体。

### Parameters

**font**
_Font_
绘制文本时使用的字体。

---

## -setTextColor

设置绘制文本时使用的文本颜色。

```js
setTextColor(color: Color)
```

设置在上下文中绘制文本字符串时使用的文本颜色。

### Parameters

**color**
_Color_
绘制文本时使用的颜色。

---

## -setTextAlignedLeft

指定文本应左对齐。

```js
setTextAlignedLeft()
```

将文本对齐方式设置为左对齐。在此调用之后绘制的文本将在提供的矩形内左对齐。

---

## -setTextAlignedCenter

指定文本应居中对齐。

```js
setTextAlignedCenter()
```

将文本对齐方式设置为居中。在此调用之后绘制的文本将在提供的矩形内居中对齐。

---

## -setTextAlignedRight

指定文本应右对齐。

```js
setTextAlignedRight()
```

将文本对齐方式设置为右对齐。在此调用之后绘制的文本将在提供的矩形内右对齐。

---
