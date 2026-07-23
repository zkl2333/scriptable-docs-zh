---
title: "Rect"
source: https://docs.scriptable.app/rect/
upstreamLastModified: 2024-11-27
upstreamHash: 85c38f9f57fd0a0b76021c3875a7c321ebbc70c2c2809faaeaf61ceeb8d3ec33
translationStatus: source
---
Structure representing a rectangle.

The structure has a width, height and a coordinate in a two-dimensional coordinate system.

## minX

Minimum X value.

_Read-only._

The smallest x-coordinate in the rectangle.

```js
minX: number
```

---

## minY

Minimum Y value.

_Read-only._

The smallest y-coordinate in the rectangle.

```js
minY: number
```

---

## maxX

Maximum X value.

_Read-only._

The greatest x-coordinate in the rectangle.

```js
maxX: number
```

---

## maxY

Maximum Y value.

_Read-only._

The greatest y-coordinate in the rectangle.

```js
maxY: number
```

---

## x

X value.

The x-coordinate of the rectangle.

```js
x: number
```

---

## y

Y value.

The y-coordinate of the rectangle.

```js
y: number
```

---

## width

Width of rectangle.

The width of the rectangle.

```js
width: number
```

---

## height

Height of rectangle.

The height of the rectangle.

```js
height: number
```

---

## origin

Point that specifies the rectangles origin.

The x- and y-coordinate that specifies the rectangles origin as a Point structure.

```js
origin: Point
```

---

## size

Size of the rectangle.

The width and height of the rectangle as a Size structure.

```js
size: Size
```

---

## -new Rect

Constructs a rectangle.

```js
new Rect(x: number, y: number, width: number, height: number)
```

Constructs a new rectangle placed in a two-dimensional coordinate system.

### Parameters

**x**
_number_
X coordinate.

**y**
_number_
Y coordinate.

**width**
_number_
Width of rectangle.

**height**
_number_
Height of rectangle.

---
