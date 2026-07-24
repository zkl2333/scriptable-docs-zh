---
title: "DatePicker"
description: "显示日期选择器。"
source: https://docs.scriptable.app/datepicker/
upstreamLastModified: 2024-11-27
upstreamHash: cbc329465f287428f0caea8e2ae1173b9cd5c36581099788ee29dbe4f7397bf9
translationStatus: draft
---

显示日期选择器。

使用日期选择器来选择日期。配置日期选择器后，调用 `pickTime()`、`pickDate()`、`pickDateAndTime()` 或 `pickCountDownTimer()`，这些方法将以模态方式呈现日期选择器。`pickTime()`、`pickDate()` 和 `pickDateAndTime()` 方法返回一个携带所选日期的 Promise，而 `pickCountDownTimer()` 方法返回一个携带所选持续时间的 Promise。

日期选择器可以配置为选择带或不带时间的日期、仅选择时间或为计时器选择小时和分钟。

## minimumDate

选择器中可选的最小日期。

最小日期与最大日期一起指定有效的日期范围。如果最小日期大于最大日期，则最小和最大日期将被忽略。在倒计时模式中，这些日期也会被忽略。

```js
minimumDate: Date
```

---

## maximumDate

选择器中可选的最大日期。

最大日期与最小日期一起指定有效的日期范围。如果最小日期大于最大日期，则最小和最大日期将被忽略。在倒计时模式中，这些日期也会被忽略。

```js
maximumDate: Date
```

---

## countdownDuration

日期选择器显示的倒计时持续时间。

使用此属性获取和设置调用 `pickCountDownDuration()` 函数呈现选择器时的倒计时持续时间。默认值为零，最大值为 23:59（86,399 秒）。

```js
countdownDuration: number
```

---

## minuteInterval

日期选择器显示分钟的间隔。

使用此属性设置分钟轮的间隔。默认值和最小值为 1，最大值为 30。

```js
minuteInterval: number
```

---

## initialDate

初始选择的日期。

使用此属性指定使用日期选择器选择日期、时间或两者时的初始日期和时间。如果未指定日期，则初始选择当前日期和时间。

请注意，此属性在日期选择器关闭后不会保留所选日期。`pickTime()`、`pickDate()` 和 `PickDateAndTime()` 返回的 Promise 携带所选日期。

```js
initialDate: Date
```

---

## -new DatePicker

构造一个新的日期选择器。

```js
new DatePicker()
```

使用日期选择器呈现一个用于选择日期的视图。

日期选择器可以配置为选择带或不带时间的日期、仅选择时间或为计时器选择小时和分钟。

---

## -pickTime

呈现显示小时和分钟的日期选择器。

```js
pickTime(): Promise<Date>
```

使用此方法选择时间。日期选择器将显示小时和分钟，并根据设备的语言环境显示 AM/PM 标识。

返回的日期将是当前日期，小时和分钟设置为所选值。使用 `initialDate` 属性设置初始选择的日期。

### Return value

_Promise_
完成时携带所选时间的 Promise。

---

## -pickDate

呈现显示日、月和年的日期选择器。

```js
pickDate(): Promise<Date>
```

使用此方法选择日期。日期选择器将显示日、月和年。使用 `initialDate` 属性设置初始选择的日期。

### Return value

_Promise_
完成时携带所选日期的 Promise。

---

## -pickDateAndTime

呈现显示日期和时间的日期选择器。

```js
pickDateAndTime(): Promise<Date>
```

使用此方法选择日期和时间。日期选择器将显示日、月、年、小时、分钟，并根据设备的语言环境显示 AM/PM 标识。使用 `initialDate` 属性设置初始选择的日期。

### Return value

_Promise_
完成时携带所选日期和时间的 Promise。

---

## -pickCountdownDuration

呈现用于选择倒计时持续时间的日期选择器。

```js
pickCountdownDuration(): Promise<number>
```

使用此方法选择倒计时的持续时间，例如计时器。日期选择器将显示小时和分钟。使用 `countdownDuration` 属性设置初始选择的持续时间。

### Return value

_Promise_
完成时携带所选持续时间的 Promise。

---
