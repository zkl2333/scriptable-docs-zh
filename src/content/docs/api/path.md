---
title: "Path"
description: "路径描述一个形状。"
source: https://docs.scriptable.app/path/
upstreamLastModified: 2024-11-27
upstreamHash: 1bf5054afee3db814fdc2fc2c3f650c5c863118fa2af47a29e782ee5874b692c
translationStatus: draft
---

路径描述一个形状。

可以使用路径来描述形状。使用 Path 实例创建可以绘制到 DrawContext 中的复杂形状。

## -new Path

构造一个路径。

```js
new Path()
```

使用路径上的方法来创建复杂形状。

---

## -move

移动到一个点。

```js
move(point: Point)
```

移动到指定点，不在当前点和新点之间绘制线条。

### Parameters

**point**
_Point_
要移动到的点。

---

## -addLine

添加一条线到一个点。

```js
addLine(point: Point)
```

从当前点（例如使用 move 方法设置的点）到新点添加一条线。

### Parameters

**point**
_Point_
要添加线条到的点。

---

## -addRect

添加一个矩形。

```js
addRect(rect: Rect)
```

这是一个便捷函数，用于向路径中添加一个矩形，从左下角开始，逆时针绘制线条直到矩形闭合。

### Parameters

**rect**
_Rect_
要添加的矩形。

---

## -addEllipse

添加一个椭圆。

```js
addEllipse(rect: Rect)
```

将包含在提供的矩形内的椭圆添加到路径中。

### Parameters

**rect**
_Rect_
包含椭圆的矩形。

---

## -addRoundedRect

添加一个圆角矩形。

```js
addRoundedRect(rect: Rect, cornerWidth: number, cornerHeight: number)
```

向路径中添加一个圆角矩形。cornerWidth 指定圆角的水平尺寸，cornerHeight 指定圆角的垂直尺寸。

### Parameters

**rect**
_Rect_
要添加的矩形。

**cornerWidth**
_number_
圆角的水平尺寸。

**cornerHeight**
_number_
圆角的垂直尺寸。

---

## -addCurve

添加一条三次曲线到一个点。

```js
addCurve(point: Point, control1: Point, control2: Point)
```

使用指定的终点和控制点向路径中添加一条三次贝塞尔曲线。

### Parameters

**point**
_Point_
曲线的终点。

**control1**
_Point_
曲线的第一个控制点。

**control2**
_Point_
曲线的第二个控制点。

---

## -addQuadCurve

添加一条二次曲线到一个点。

```js
addQuadCurve(point: Point, control: Point)
```

使用指定的控制点向指定终点添加一条二次贝塞尔曲线。

### Parameters

**point**
_Point_
曲线的终点。

**control**
_Point_
曲线的控制点。

---

## -addLines

添加一组线条。

```js
addLines(points: [Point])
```

在点数组之间添加直线。调用此方法等效于使用点数组中的第一个点调用 move 函数，然后对数组中的后续点调用 addLine。

### Parameters

**points**
_[Point]_
要在其间添加线条的点。

---

## -addRects

添加一组矩形。

```js
addRects(rects: [Rect])
```

调用此方法等效于重复调用 addRect。

### Parameters

**rects**
_[Rect]_
要添加的矩形。

---

## -closeSubpath

闭合子路径。

```js
closeSubpath()
```

从当前点到当前子路径的起点添加一条直线。

---
