---
title: "Location"
description: "获取你的位置。"
source: https://docs.scriptable.app/location/
upstreamLastModified: 2024-11-27
upstreamHash: 06581ab659aaeb573f73f40221080a55fd480ec28071e2f6362868201ad2d49b
translationStatus: draft
---

获取你的位置。

使用 GPS、WiFi 和蜂窝网络硬件来确定你的位置。首次使用此 API 时，应用将提示你授权访问位置信息。如果你不授权访问，应用将无法获取你的位置。你之后可以在系统设置中更改此权限。

## +current

获取你的位置。

```js
static current(): Promise<{string: number}>
```

你的位置通过 GPS、WiFi 和蜂窝网络硬件获取。Promise 携带的对象包含纬度、经度和海拔高度，以及以米为单位的水平和垂直精度。

### Return value

_Promise_
提供包含位置信息的对象的 Promise。

---

## +setAccuracyToBest

使用最佳精度。这是默认设置。

```js
static setAccuracyToBest()
```

当你希望在获取位置时达到尽可能最佳的精度时设置此项。这是默认精度。

---

## +setAccuracyToTenMeters

将精度设置为十米以内。

```js
static setAccuracyToTenMeters()
```

---

## +setAccuracyToHundredMeters

将精度设置为百米以内。

```js
static setAccuracyToHundredMeters()
```

---

## +setAccuracyToKilometer

将精度设置为一公里以内。

```js
static setAccuracyToKilometer()
```

---

## +setAccuracyToThreeKilometers

将精度设置为三公里以内。

```js
static setAccuracyToThreeKilometers()
```

---

## +reverseGeocode

对位置执行反向地理编码。

```js
static reverseGeocode(latitude: number, longitude: number, locale: string): [{string: any}]
```

反向地理编码请求获取有关当前位置的信息。数据由 Apple 的地理编码服务提供。

### Parameters

**latitude**
_number_
要获取信息的坐标纬度。

**longitude**
_number_
要获取信息的坐标经度。

**locale**
_string_
可选。获取信息时使用的首选语言环境。如果为 null，则使用设备的默认语言环境。

### Return value

_[{string: any}]_
解析后携带有关地址的所有可用信息的数组。

---
