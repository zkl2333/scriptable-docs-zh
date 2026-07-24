---
title: "Device"
description: "提供有关设备的信息。"
source: https://docs.scriptable.app/device/
upstreamLastModified: 2024-11-27
upstreamHash: 56e722fe0277006ce35be5e20de52f8f3709fc4754c267ffb7b48c3f5ed587cf
translationStatus: draft
---

提供有关设备的信息。

读取有关当前设备及其屏幕的信息。

## +name

标识设备的名称。

```js
static name(): string
```

你可以在系统设置中查找和编辑设备名称。

---

## +systemName

操作系统的名称：

```js
static systemName(): string
```

---

## +systemVersion

操作系统的版本。

```js
static systemVersion(): string
```

---

## +model

设备的型号，例如 "iPhone"。

```js
static model(): string
```

---

## +isPhone

设备是否为手机。

```js
static isPhone(): bool
```

你可以使用此属性根据脚本是在手机还是平板上运行来选择行为。

---

## +isPad

设备是否为平板。

```js
static isPad(): bool
```

你可以使用此属性根据脚本是在手机还是平板上运行来选择行为。

---

## +screenSize

屏幕的尺寸。

```js
static screenSize(): Size
```

该值以点为单位测量。有关点与像素之间关系的说明，请参阅 `screenScale()` 方法的文档。该值考虑了设备旋转，因此值会在竖屏和横屏之间变化。

---

## +screenResolution

屏幕的分辨率。

```js
static screenResolution(): Size
```

该值以像素为单位测量。该值不考虑设备旋转。

---

## +screenScale

屏幕的缩放比例。

```js
static screenScale(): number
```

标准分辨率显示器的缩放比例为 1.0，此时屏幕上的一点等于一个像素。Retina 显示器的缩放比例为 2.0 或 3.0，此时屏幕上的一点分别等于四个或九个像素。

---

## +screenBrightness

屏幕亮度的百分比。

```js
static screenBrightness(): number
```

值的范围为 0 到 1。要设置屏幕亮度，请参阅 `setScreenBrightness()` 函数。

---

## +isInPortrait

设备是否处于竖屏模式，且 Home 按钮或 Home 指示条在底部。

```js
static isInPortrait(): bool
```

---

## +isInPortraitUpsideDown

设备是否处于倒置竖屏模式，且 Home 按钮或 Home 指示条在顶部。

```js
static isInPortraitUpsideDown(): bool
```

---

## +isInLandscapeLeft

设备是否处于横屏模式，且 Home 按钮或 Home 指示条在右侧。

```js
static isInLandscapeLeft(): bool
```

---

## +isInLandscapeRight

设备是否处于横屏模式，且 Home 按钮或 Home 指示条在左侧。

```js
static isInLandscapeRight(): bool
```

---

## +isFaceUp

设备是否平放在地面上且屏幕朝上。

```js
static isFaceUp(): bool
```

---

## +isFaceDown

设备是否平放在地面上且屏幕朝下。

```js
static isFaceDown(): bool
```

---

## +batteryLevel

当前电池电量。

```js
static batteryLevel(): number
```

该值为百分比，范围在 0 到 1 之间。

---

## +isDischarging

设备是否未连接电源而正在放电。

```js
static isDischarging(): bool
```

---

## +isCharging

设备是否正在充电。

```js
static isCharging(): bool
```

---

## +isFullyCharged

设备是否已充满电。

```js
static isFullyCharged(): bool
```

---

## +preferredLanguages

首选语言。

```js
static preferredLanguages(): [string]
```

列表根据系统设置中指定的语言偏好排序。

---

## +locale

设备语言环境的标识符。

```js
static locale(): string
```

---

## +language

设备语言的标识符。

```js
static language(): string
```

---

## +isUsingDarkAppearance

设备是否使用深色外观。

```js
static isUsingDarkAppearance(): bool
```

此 API 在组件中不受支持。

---

## +volume

设备音量。

```js
static volume(): number
```

值的范围为 0 到 1。

---

## +setScreenBrightness

设置屏幕亮度。

```js
static setScreenBrightness(percentage: number)
```

值的范围为 0 到 1。要获取屏幕亮度，请参阅 `screenBrightness()` 函数。

### Parameters

**percentage**
_number_
要设置的屏幕亮度百分比。值在 0 到 1 之间。

---
