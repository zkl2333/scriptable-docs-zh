---
title: "Calendar"
description: "管理提醒事项和事件。"
source: https://docs.scriptable.app/calendar/
upstreamLastModified: 2024-11-27
upstreamHash: 89a039bdf7174bb9e4e999354af4b435202d4e756b1e3a96c478dac0b4b14d12
translationStatus: draft
---

管理提醒事项和事件。

使用 Calendar 类型获取特定的日历。当从特定日历中获取提醒事项或事件，或向日历中插入时，需要将日历与 Reminder 和 CalendarEvent 类型一起使用。如果你从所有日历中获取提醒事项或事件，则在使用 Reminder 或 CalendarEvent 类型执行获取时无需传递日历。

## identifier

日历标识符。

_只读。_

```js
identifier: string
```

---

## title

日历的标题。

```js
title: string
```

---

## isSubscribed

日历是否为订阅日历。

_只读。_

```js
isSubscribed: bool
```

---

## allowsContentModifications

指示是否可以在日历中添加、编辑和删除项目。

_只读。_

```js
allowsContentModifications: bool
```

---

## color

日历的颜色。

```js
color: Color
```

---

## -supportsAvailability

检查日历是否支持可用性状态。

```js
supportsAvailability(availability: string): bool
```

支持以下值：

- busy

- free

- tentative

- unavailable

并非所有日历都支持所有这些可用性状态，有些日历可能根本不支持可用性。使用此函数检查日历是否支持特定的可用性状态。

### Parameters

**availability**
_string_
要检查的可用性状态。

### Return value

_bool_
如果日历支持该可用性状态则为 true，否则为 false。

---

## -save

保存日历。

```js
save()
```

保存对日历的更改。

---

## -remove

移除日历。

```js
remove()
```

日历将被立即移除。此操作不可撤销。

---

## +forReminders

获取用于提醒事项的日历。

```js
static forReminders(): Promise<[Calendar]>
```

一个日历只能存储提醒事项或事件。调用此函数获取所有可以存储提醒事项的日历。

### Return value

_Promise_
完成时提供日历数组的 Promise。

---

## +forEvents

获取用于事件的日历。

```js
static forEvents(): Promise<[Calendar]>
```

一个日历只能存储提醒事项或事件。调用此函数获取所有可以存储事件的日历。

### Return value

_Promise_
完成时提供日历数组的 Promise。

---

## +forRemindersByTitle

获取一个存储提醒事项的日历。

```js
static forRemindersByTitle(title: string): Promise<Calendar>
```

### Parameters

**title**
_string_
日历的标题。

### Return value

_Promise_
完成时提供日历的 Promise。

---

## +forEventsByTitle

获取一个存储事件的日历。

```js
static forEventsByTitle(title: string): Promise<Calendar>
```

### Parameters

**title**
_string_
日历的标题。

### Return value

_Promise_
完成时提供日历的 Promise。

---

## +createForReminders

创建一个存储提醒事项的新日历。

```js
static createForReminders(title: string): Promise<Calendar>
```

这将在"提醒事项"应用中创建一个新的提醒列表。列表会自动保存，因此无需在创建列表后调用 `save()`。

### Return value

_Promise_
完成时提供创建日历的 Promise。

---

## +findOrCreateForReminders

查找或创建存储提醒事项的新日历。

```js
static findOrCreateForReminders(title: string): Promise<Calendar>
```

这将尝试查找指定名称的提醒事项日历。如果未找到日历，则会创建一个新日历，该日历将在"提醒事项"应用中显示为提醒列表。如果找到多个同名日历，将返回第一个。列表会自动保存，因此如果列表被创建，无需调用 `save()`。

### Return value

_Promise_
完成时提供日历的 Promise。

---

## +defaultForReminders

提醒事项的默认日历。

```js
static defaultForReminders(): Promise<Calendar>
```

一个日历只能存储提醒事项或事件。调用此函数获取可以存储提醒事项的默认日历。

### Return value

_Promise_
完成时提供日历的 Promise。

---

## +defaultForEvents

事件的默认日历。

```js
static defaultForEvents(): Promise<Calendar>
```

一个日历只能存储提醒事项或事件。调用此函数获取可以存储事件的默认日历。

### Return value

_Promise_
完成时提供日历的 Promise。

---

## +presentPicker

显示用于选择日历的视图。

```js
static presentPicker(allowMultiple: bool): Promise<[Calendar]>
```

### Parameters

**allowMultiple**
_bool_
是否允许选择多个日历。默认为 false。

### Return value

_Promise_
完成时提供日历数组的 Promise。

---
