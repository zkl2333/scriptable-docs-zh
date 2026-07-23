---
title: "LinearGradient"
source: https://docs.scriptable.app/lineargradient/
upstreamLastModified: 2024-11-27
upstreamHash: 19ce2616d0f6cf2c08f47c67ecd9cd9685fa2d93b622c9d427657457e0351a23
translationStatus: source
---
Linear gradient.

A linear gradient to be used in a widget.

## colors

Colors of the gradient.

The array of colors should include the same amount of elements as the gradients `locations` property.

```js
colors: [Color]
```

---

## locations

Locations of each color.

Each location should be a value in the range of 0 to 1 and indicates the location of each color in the gradients `colors` array.

The array of locations should include the same amount of elements as the gradients `colors` property.

```js
locations: [number]
```

---

## startPoint

Point to start the gradient.

The normalized starting point of the gradient. The `endPoint` and `startPoint` together controls the direction of the gradient. The X and Y component should each range from 0 to 1. Defaults to (0, 1).

```js
startPoint: Point
```

---

## endPoint

Point to end the gradient.

The normalized ending point of the gradient. The `endPoint` and `startPoint` together controls the direction of the gradient. The X and Y component should each range from 0 to 1. Defaults to (0, 1).

```js
endPoint: Point
```

---

## -new LinearGradient

Constructs a linear gradient.

```js
new LinearGradient()
```

---
