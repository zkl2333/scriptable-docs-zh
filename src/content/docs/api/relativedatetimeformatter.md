---
title: "RelativeDateTimeFormatter"
description: "创建两个日期之间时间量的文本表示。"
source: https://docs.scriptable.app/relativedatetimeformatter/
upstreamLastModified: 2024-11-27
upstreamHash: b0c5e1766b799ba73a1f1ec926eb399b19aa22f8359406f01be276ad6e16d255
translationStatus: draft
---

创建两个日期之间时间量的文本表示。

相对日期格式化器接受两个日期作为输入，并创建一个文本表示来传达两个日期之间的相对时间，例如"昨天"和"1 周后"。

## locale

格式化时使用的语言环境。

语言环境应使用字符串标识符指定，例如 "en"、"it" 或 "da"。当未设置语言环境时，格式化器将使用设备的当前语言环境。

```js
locale: string
```

---

## -new RelativeDateTimeFormatter

构造一个相对日期和时间格式化器。

```js
new RelativeDateTimeFormatter()
```

格式化器创建两个时间点之间时间的文本表示。

---

## -string

创建一个本地化的字符串，传达两个日期之间的时间量。

```js
string(date: Date, referenceDate: Date): string
```

创建两个日期之间时间量的本地化文本表示。如果两个日期相同，函数将返回"now"。如果参考日期是昨天，函数将返回"yesterday"。其他示例包括"in 10 seconds"、"2 hours ago"、"last week"和"next year"。

### Parameters

**date**
_Date_
要为其创建相对日期和时间的日期。

**referenceDate**
_Date_
`date` 相对于的参考日期。

### Return value

_string_
两个日期之间时间量的文本表示。

---

## -useNamedDateTimeStyle

偏好命名日期和时间。

```js
useNamedDateTimeStyle()
```

使用命名样式时，格式化器尝试为相对时间寻找合适的文本表示，而不是数值表示，例如"now"而不是"in 0 seconds"，"yesterday"而不是"1 day ago"。

当找不到命名表示时，格式化器将回退到使用数值样式。

---

## -useNumericDateTimeStyle

偏好数值日期和时间。

```js
useNumericDateTimeStyle()
```

使用数值样式时，格式化器将始终偏好数值表示而不是命名表示。例如，它将返回"in 0 seconds"而不是"now"，返回"1 day ago"而不是"yesterday"。

---
