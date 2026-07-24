---
title: "Rect"
description: "表示一个矩形的结构。"
source: https://docs.scriptable.app/rect/
upstreamLastModified: 2024-11-27
upstreamHash: 85c38f9f57fd0a0b76021c3875a7c321ebbc70c2c2809faaeaf61ceeb8d3ec33
translationStatus: draft
---

表示一个矩形的结构。

该结构具有宽度、高度以及二维坐标系中的一个坐标。

## minX

最小 X 值。

_只读。_

矩形中最小的 x 坐标。

```js
minX: number
```

---

## minY

最小 Y 值。

_只读。_

矩形中最小的 y 坐标。

```js
minY: number
```

---

## maxX

最大 X 值。

_只读。_

矩形中最大的 x 坐标。

```js
maxX: number
```

---

## maxY

最大 Y 值。

_只读。_

矩形中最大的 y 坐标。

```js
maxY: number
```

---

## x

X 值。

矩形的 x 坐标。

```js
x: number
```

---

## y

Y 值。

矩形的 y 坐标。

```js
y: number
```

---

## width

矩形的宽度。

矩形的宽度。

```js
width: number
```

---

## height

矩形的高度。

矩形的高度。

```js
height: number
```

---

## origin

指定矩形原点的点。

以 Point 结构指定矩形原点的 x 和 y 坐标。

```js
origin: Point
```

---

## size

矩形的尺寸。

以 Size 结构表示矩形的宽度和高度。

```js
size: Size
```

---

## -new Rect

构造一个矩形。

```js
new Rect(x: number, y: number, width: number, height: number)
```

构造一个放置在二维坐标系中的新矩形。

### Parameters

**x**
_number_
X 坐标。

**y**
_number_
Y 坐标。

**width**
_number_
矩形的宽度。

**height**
_number_
矩形的高度。

---
