---
title: "LinearGradient"
description: "线性渐变。"
source: https://docs.scriptable.app/lineargradient/
upstreamLastModified: 2024-11-27
upstreamHash: 19ce2616d0f6cf2c08f47c67ecd9cd9685fa2d93b622c9d427657457e0351a23
translationStatus: draft
---

线性渐变。

用于组件中的线性渐变。

## colors

渐变的颜色。

颜色数组应包含与渐变的 `locations` 属性数量相同的元素。

```js
colors: [Color]
```

---

## locations

每种颜色的位置。

每个位置应为 0 到 1 范围内的值，指示渐变色 `colors` 数组中每种颜色的位置。

位置数组应包含与渐变的 `colors` 属性数量相同的元素。

```js
locations: [number]
```

---

## startPoint

渐变的起点。

渐变的归一化起点。`endPoint` 和 `startPoint` 共同控制渐变的方向。X 和 Y 分量的范围均应为 0 到 1。默认为 (0, 1)。

```js
startPoint: Point
```

---

## endPoint

渐变的终点。

渐变的归一化终点。`endPoint` 和 `startPoint` 共同控制渐变的方向。X 和 Y 分量的范围均应为 0 到 1。默认为 (0, 1)。

```js
endPoint: Point
```

---

## -new LinearGradient

构造一个线性渐变。

```js
new LinearGradient()
```

---
