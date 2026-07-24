---
title: "CalendarEvent"
description: "管理日历中的事件。"
source: https://docs.scriptable.app/calendarevent/
upstreamLastModified: 2024-11-27
upstreamHash: f3d7a4cd789b0e3558f3126935227252690a280159b7eb11dd95553a0db6418c
translationStatus: draft
---

管理日历中的事件。

用于创建、获取和移除日历中的事件。

## identifier

事件的标识符。

_只读。_

```js
identifier: string
```

---

## title

事件的标题。

```js
title: string
```

---

## location

事件的地点。

```js
location: string
```

---

## notes

与事件关联的备注。

```js
notes: string
```

---

## startDate

事件的开始日期。

```js
startDate: Date
```

---

## endDate

事件的结束日期。

```js
endDate: Date
```

---

## isAllDay

事件是否为全天事件。

```js
isAllDay: bool
```

---

## attendees

与事件关联的参与者。

_只读。_

对象数组，格式如下：

```js
{
"isCurrentUser": false,
"name": "John Appleseed",
"status": "accepted",
"type": "person",
"role": "required"
}
```

请注意，该属性是只读的，因为 iOS 未公开用于修改事件参与者的 API。

```js
attendees: [any]
```

---

## availability

事件期间的可用性状态。

指示出于日程安排目的应如何处理事件。支持以下值：

- busy

- free

- tentative

- unavailable

请注意，并非所有日历都支持所有这些可用性状态，有些日历可能根本不支持可用性。使用 `Calendar.supportsAvailability()` 检查日历是否支持特定的可用性状态。

```js
availability: string
```

---

## timeZone

事件的时区。

标识时区的地理政治区域标识符，例如 "Europe/Copenhagen"、"America/New_York" 和 "Asia/Tokyo"。

```js
timeZone: string
```

---

## calendar

存储事件的日历。

```js
calendar: Calendar
```

---

## -new CalendarEvent

构造一个事件。

```js
new CalendarEvent()
```

要将事件添加到日历中，你必须调用 save() 函数。

---

## -addRecurrenceRule

添加重复规则。

```js
addRecurrenceRule(recurrenceRule: RecurrenceRule)
```

重复规则指定事件或提醒事项应何时重复。有关创建规则的更多信息，请参阅 RecurrenceRule 文档。

### Parameters

**recurrenceRule**
_RecurrenceRule_
要添加到提醒事项的重复规则。

---

## -removeAllRecurrenceRules

移除所有重复规则。

```js
removeAllRecurrenceRules()
```

---

## -save

保存事件。

```js
save()
```

保存对事件的更改，如果事件是新创建的，则将其插入到日历中。

---

## -remove

从日历中移除事件。

```js
remove()
```

---

## -presentEdit

显示用于编辑日历事件的视图。

```js
presentEdit(): Promise<CalendarEvent>
```

显示的视图支持编辑事件的各种属性，包括标题、地点、日期、重复规则和提醒。

### Return value

_Promise_
完成时提供更新后事件的 Promise。

---

## +presentCreate

显示用于创建日历事件的视图。

```js
static presentCreate(): Promise<CalendarEvent>
```

显示的视图支持编辑事件的各种属性，包括标题、地点、日期、重复规则和提醒。

### Return value

_Promise_
完成时提供创建事件的 Promise。

---

## +today

今天发生的事件。

```js
static today(calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---

## +tomorrow

明天发生的事件。

```js
static tomorrow(calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---

## +yesterday

昨天发生的事件。

```js
static yesterday(calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---

## +thisWeek

本周发生的事件。

```js
static thisWeek(calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---

## +nextWeek

下周发生的事件。

```js
static nextWeek(calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---

## +lastWeek

上周发生的事件。

```js
static lastWeek(calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---

## +between

在两个日期之间发生的事件。

```js
static between(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[CalendarEvent]>
```

### Parameters

**startDate**
_Date_
获取事件的开始日期。

**endDate**
_Date_
获取事件的结束日期。

**calendars**
_[Calendar]_
要获取事件的日历。默认为所有日历。

### Return value

_Promise_
完成时提供事件数组的 Promise。

---
