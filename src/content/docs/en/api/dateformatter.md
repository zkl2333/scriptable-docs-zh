---
title: "DateFormatter"
source: https://docs.scriptable.app/dateformatter/
upstreamLastModified: 2024-11-27
upstreamHash: fa061c9ab5c649f9d7b385dad7ae5dcb16622b91b6b7099b100722ed42d1fa71
translationStatus: source
---
Converts between dates and strings.

The date formatter can convert between dates and their textual representations.

## dateFormat

Date format to be used by the formatter.

Sets a fixed format to be used by the formatter. For example the date "2019-08-26 16:47" can be represented using the format "yyyy-MM-dd HH:mm".

When converting dates to strings, it's advised to use some of the predefined formats for dates and times that can be applied using functions on the formatter, e.g. `useMediumDateStyle()` and `useMediumTimeStyle()`.

Year:

- `y`: Year with no padding. Example: "2019"

- `yy`: Year with two zeros. Adds padding if necessary. Example: "19"

- `yyyy`: Year with a minimum of four digits. Adds padding if necessary. Example: "2019"

Quarter:

- `Q`: Quarter of the year. Example: "4"

- `QQQQ`: Quarter spelled out. Example: "4th quarter"

Month:

- `M`: Numeric month of the year. Example: "1"

- `MM`: Numeric month of the year. Adds padding if necessary. Example: "01"

- `MMM`: Shorthand name of the month. Example: "Jan"

- `MMMM`: Full name of the month. Example: "January"

- `MMMMM`: Narrow name of the month. Example: "J"

Day:

- `d`: Day of the month. Example: "9"

- `dd`: Day of the month. Adds padding if necessary. Example: "09"

- `F`: Day of the week. Example: "3rd Friday in August"

- `E`: Day of the week. Example: "Fri"

- `EEEE`: Full name of the day. Example: "Friday"

- `EEEEE`: Narrow day of the week. Example: "F"

Hour:

- `h`: Hour on a 12-hour clock. Example: "9"

- `hh`: Hour on a 12-hour clock. Adds padding if necessary. Example: "09"

- `H`: Hour on a 24-hour clock. Example: "21"

- `HH`: Hour on a 24-hour clock. Adds padding if necessary. Example: "21"

- `a`: AM/PM for times on a 12-hour clock. Example: "PM"

Minute:

- `m`: Minute. Example: "7"

- `mm`: Minute. Adds padding if necessary. Example: "07"

Second:

- `s`: Seconds. Example: "4"

- `ss`: Seconds. Adds padding if necessary. Example: "04"

- `SSS`: Milliseconds. Example: "384"

Time zone:

- `zzz`: Three letter name of the time zone. Falls back to GMT-08:00 if the name is unknown. Example: "CST"

- `zzzz`: Full name of the time zone. Falls back to GMT-08:00 if the name is unknown. Example: "Central Standard Time"

- `Z`: Time zone in RFC 822 GMT format. Also matches a literal Z for Zulu (UTC) time. Example: "-0600"

- `ZZZZ`: Time zone with abbreviation and offset. Example: "CST-06:00"

- `ZZZZZ`: Time zone in ISO 8601 format. Example: "-06:00"

A great resource for experimenting with date formats is nsdateformatter.com developed by Ben Scheirman.

```js
dateFormat: string
```

---

## locale

Locale to use when formatting.

The locale should be specified using a string identifier, e.g. "en", "it" or "da". When no locale is set, the formatter will use the current locale of the device.

```js
locale: string
```

---

## -new DateFormatter

Constructs a date formatter.

```js
new DateFormatter()
```

To convert between dates and their textual representation, use the `string()` and `date()` functions.

---

## -string

Creates a string from a date.

```js
string(date: Date): string
```

### Parameters

**date**
_Date_
The date to convert to a string.

### Return value

_string_
A textual representation of the date.

---

## -date

Creates a date from a string.

```js
date(str: string): Date
```

Uses the date formatters configuration to parse the string into a date. If the string cannot be parsed with the date foramtters configuration, the function will return null.

### Parameters

**str**
_string_
The string to parse into a date.

### Return value

_Date_
A date representation of the string or null if the string could not be parsed.

---

## -useNoDateStyle

Use no style for the date.

```js
useNoDateStyle()
```

This will remove the date from the formatted string.

---

## -useShortDateStyle

Use a short style for the date.

```js
useShortDateStyle()
```

Dates with a short style are typically numeric only e.g. "08/23/19".

---

## -useMediumDateStyle

Use a medium style for the date.

```js
useMediumDateStyle()
```

Dates with a medium style usually includes abbreviations, e.g. "Aug 23, 2019" or "7:16:42 PM".

---

## -useLongDateStyle

Use a long style for the date.

```js
useLongDateStyle()
```

Dates with a long style usually includes a full text, e.g. "August 23, 2019".

---

## -useFullDateStyle

Use a full style for the date.

```js
useFullDateStyle()
```

Dates with a full style includes all details, e.g. "Friday, August 23, 2019 AD".

---

## -useNoTimeStyle

Use no style for the time.

```js
useNoTimeStyle()
```

This will remove the time from the formatted string.

---

## -useShortTimeStyle

Use a short style for the time.

```js
useShortTimeStyle()
```

Times with a short style are typically numeric only but also includes the period for 12-hour clocks, e.g. "7:17 PM".

---

## -useMediumTimeStyle

Use a short style for the time.

```js
useMediumTimeStyle()
```

Times with a medium style usually includes abbreviations, e.g. "7:16:42 PM".

---

## -useLongTimeStyle

Use a long style for the time.

```js
useLongTimeStyle()
```

Times with a long style usually includes a full text, e.g. "7:16:42 PM PST".

---

## -useFullTimeStyle

Use a full style for the time.

```js
useFullTimeStyle()
```

Times with a full style includes all details, e.g. "7:16:42 PM Pacific Standard Time".

---
