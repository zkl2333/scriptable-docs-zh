---
title: "DateFormatter"
description: "在日期和字符串之间进行转换。"
source: https://docs.scriptable.app/dateformatter/
upstreamLastModified: 2024-11-27
upstreamHash: fa061c9ab5c649f9d7b385dad7ae5dcb16622b91b6b7099b100722ed42d1fa71
translationStatus: draft
---

在日期和字符串之间进行转换。

日期格式化器可以在日期及其文本表示之间进行转换。

## dateFormat

格式化器使用的日期格式。

设置格式化器使用的固定格式。例如，日期 "2019-08-26 16:47" 可以使用格式 "yyyy-MM-dd HH:mm" 表示。

在将日期转换为字符串时，建议使用格式化器上的一些预定义格式（可通过函数应用），例如 `useMediumDateStyle()` 和 `useMediumTimeStyle()`。

年份：

- `y`：年份，无填充。示例："2019"

- `yy`：年份，两位数（不足补零）。示例："19"

- `yyyy`：年份，最少四位数（不足补零）。示例："2019"

季度：

- `Q`：季度。示例："4"

- `QQQQ`：季度全称。示例："4th quarter"

月份：

- `M`：数字月份。示例："1"

- `MM`：数字月份（不足补零）。示例："01"

- `MMM`：月份缩写。示例："Jan"

- `MMMM`：月份全称。示例："January"

- `MMMMM`：月份窄称。示例："J"

日：

- `d`：月份中的第几天。示例："9"

- `dd`：月份中的第几天（不足补零）。示例："09"

- `F`：星期几。示例："3rd Friday in August"

- `E`：星期几缩写。示例："Fri"

- `EEEE`：星期几全称。示例："Friday"

- `EEEEE`：星期几窄称。示例："F"

小时：

- `h`：12 小时制小时。示例："9"

- `hh`：12 小时制小时（不足补零）。示例："09"

- `H`：24 小时制小时。示例："21"

- `HH`：24 小时制小时（不足补零）。示例："21"

- `a`：12 小时制的 AM/PM。示例："PM"

分钟：

- `m`：分钟。示例："7"

- `mm`：分钟（不足补零）。示例："07"

秒：

- `s`：秒。示例："4"

- `ss`：秒（不足补零）。示例："04"

- `SSS`：毫秒。示例："384"

时区：

- `zzz`：时区三字母名称。如果名称未知则回退到 GMT-08:00。示例："CST"

- `zzzz`：时区全称。如果名称未知则回退到 GMT-08:00。示例："Central Standard Time"

- `Z`：RFC 822 GMT 格式的时区。也匹配 Zulu (UTC) 时间的字面 Z。示例："-0600"

- `ZZZZ`：带缩写和偏移的时区。示例："CST-06:00"

- `ZZZZZ`：ISO 8601 格式的时区。示例："-06:00"

由 Ben Scheirman 开发的 nsdateformatter.com 是试验日期格式的优秀资源。

```js
dateFormat: string
```

---

## locale

格式化时使用的语言环境。

语言环境应使用字符串标识符指定，例如 "en"、"it" 或 "da"。当未设置语言环境时，格式化器将使用设备的当前语言环境。

```js
locale: string
```

---

## -new DateFormatter

构造一个日期格式化器。

```js
new DateFormatter()
```

要在日期及其文本表示之间进行转换，请使用 `string()` 和 `date()` 函数。

---

## -string

从日期创建字符串。

```js
string(date: Date): string
```

### Parameters

**date**
_Date_
要转换为字符串的日期。

### Return value

_string_
日期的文本表示。

---

## -date

从字符串创建日期。

```js
date(str: string): Date
```

使用日期格式化器的配置将字符串解析为日期。如果字符串无法使用日期格式化器的配置解析，该函数将返回 null。

### Parameters

**str**
_string_
要解析为日期的字符串。

### Return value

_Date_
字符串的日期表示，如果字符串无法解析则返回 null。

---

## -useNoDateStyle

日期部分不使用任何样式。

```js
useNoDateStyle()
```

这将从格式化的字符串中移除日期部分。

---

## -useShortDateStyle

日期部分使用短样式。

```js
useShortDateStyle()
```

短样式的日期通常仅包含数字，例如 "08/23/19"。

---

## -useMediumDateStyle

日期部分使用中等样式。

```js
useMediumDateStyle()
```

中等样式的日期通常包含缩写，例如 "Aug 23, 2019"。

---

## -useLongDateStyle

日期部分使用长样式。

```js
useLongDateStyle()
```

长样式的日期通常包含完整文本，例如 "August 23, 2019"。

---

## -useFullDateStyle

日期部分使用完整样式。

```js
useFullDateStyle()
```

完整样式的日期包含所有详细信息，例如 "Friday, August 23, 2019 AD"。

---

## -useNoTimeStyle

时间部分不使用任何样式。

```js
useNoTimeStyle()
```

这将从格式化的字符串中移除时间部分。

---

## -useShortTimeStyle

时间部分使用短样式。

```js
useShortTimeStyle()
```

短样式的时间通常仅包含数字，但也包含 12 小时制的时段标识，例如 "7:17 PM"。

---

## -useMediumTimeStyle

时间部分使用中等样式。

```js
useMediumTimeStyle()
```

中等样式的时间通常包含缩写，例如 "7:16:42 PM"。

---

## -useLongTimeStyle

时间部分使用长样式。

```js
useLongTimeStyle()
```

长样式的时间通常包含完整文本，例如 "7:16:42 PM PST"。

---

## -useFullTimeStyle

时间部分使用完整样式。

```js
useFullTimeStyle()
```

完整样式的时间包含所有详细信息，例如 "7:16:42 PM Pacific Standard Time"。

---
