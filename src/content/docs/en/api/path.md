---
title: "Path"
source: https://docs.scriptable.app/path/
upstreamLastModified: 2024-11-27
upstreamHash: 1bf5054afee3db814fdc2fc2c3f650c5c863118fa2af47a29e782ee5874b692c
translationStatus: source
---
A path describes a shape.

Shapes can be descriped using a path. Use an instance of Path
to create complex shapes that can be drawn to a DrawContext.

## -new Path

Constructs a path.

```js
new Path()
```

Use the methods on the path to create complex shapes.

---

## -move

Moves to a point.

```js
move(point: Point)
```

Moves to a point without drawing a line between the current
point and the new point.

### Parameters

**point**
_Point_
Point to move to.

---

## -addLine

Adds a line to a point.

```js
addLine(point: Point)
```

Add a line from the current point, e.g. set using the move method,
and to the new point.

### Parameters

**point**
_Point_
Point to add line to.

---

## -addRect

Adds a rectangle.

```js
addRect(rect: Rect)
```

This is a convenience function for adding a rectangle to the path starting from the lower left corner and drawing the lines counter-clockwise until the rectangle is closed.

### Parameters

**rect**
_Rect_
Rectangle to add.

---

## -addEllipse

Adds an ellipse.

```js
addEllipse(rect: Rect)
```

Adds an ellipse incapsulated by the provided rectangle to the path.

### Parameters

**rect**
_Rect_
Rectangle incapsulating the ellipse.

---

## -addRoundedRect

Adds a rounded rectangle.

```js
addRoundedRect(rect: Rect, cornerWidth: number, cornerHeight: number)
```

Adds a rounded rectangle to the path. The corner width specifies the horizontal size of the corner and the corner height specifies the the vertical size of the corner.

### Parameters

**rect**
_Rect_
Rectangle to add.

**cornerWidth**
_number_
Horizontal size of the rounded corner.

**cornerHeight**
_number_
Vertical size of the rounded corner.

---

## -addCurve

Adds a cubic curve to a point.

```js
addCurve(point: Point, control1: Point, control2: Point)
```

Adds a cubic Bezier curve to the path with the specified end point and control points.

### Parameters

**point**
_Point_
End point of the curve.

**control1**
_Point_
First control point of the curve.

**control2**
_Point_
Second control point of the curve.

---

## -addQuadCurve

Adds a quadratic curve to a point.

```js
addQuadCurve(point: Point, control: Point)
```

Adds a quadratic Bezier curve to the specified end point with the specified control point.

### Parameters

**point**
_Point_
End point of the curve.

**control**
_Point_
Control point of the curve.

---

## -addLines

Adds a set of lines.

```js
addLines(points: [Point])
```

Adds straight lines between an array of points. Calling this method is equivalent to calling the move function with the first point in the array of points and then calling addLine on the subsequent points in the array.

### Parameters

**points**
_[Point]_
Points to add lines between.

---

## -addRects

Adds a set of rectangles.

```js
addRects(rects: [Rect])
```

Calling this is equivalent to repeatedly calling addRect.

### Parameters

**rects**
_[Rect]_
Rectangles to add.

---

## -closeSubpath

Closes a sub path.

```js
closeSubpath()
```

Adds a straight line from the current point to the start of the current subpath.

---
