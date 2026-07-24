---
title: "Reminder"
description: "管理日历中的提醒事项。"
source: https://docs.scriptable.app/reminder/
upstreamLastModified: 2024-11-27
upstreamHash: 451a89c4dc9fc77a0181b19650865638da3507b1cb4547a5c97f2aec1f0006dc
translationStatus: draft
---

管理日历中的提醒事项。

用于创建、获取和移除日历中的提醒事项。

## identifier

提醒事项的标识符。

_只读。_

```js
identifier: string
```

---

## title

提醒事项的标题。

```js
title: string
```

---

## notes

与提醒事项关联的备注。

```js
notes: string
```

---

## isCompleted

提醒事项是否已完成。

```js
isCompleted: bool
```

---

## isOverdue

提醒事项是否已逾期。

_只读。_

```js
isOverdue: bool
```

---

## priority

提醒事项的优先级。

指定提醒事项的优先级，0 表示未定义优先级，1 为最高优先级，9 为最低优先级。

```js
priority: number
```

---

## dueDate

提醒事项的截止日期。

```js
dueDate: Date
```

---

## dueDateIncludesTime

截止日期是否包含时间。

当为 true 时，对 `dueDate` 属性的赋值将包含时间；当为 false 时，日期的时间部分将被忽略。默认为 true。

```js
dueDateIncludesTime: bool
```

---

## completionDate

提醒事项的完成日期。

_只读。_

```js
completionDate: Date
```

---

## creationDate

提醒事项的创建日期。

_只读。_

```js
creationDate: Date
```

---

## calendar

存储提醒事项的日历。

```js
calendar: Calendar
```

---

## -new Reminder

构造一个提醒事项。

```js
new Reminder()
```

要将提醒事项添加到日历中，你必须调用 save() 函数。

---

## -addRecurrenceRule

添加重复规则。

```js
addRecurrenceRule(recurrenceRule: RecurrenceRule)
```

重复规则指定提醒事项应何时重复。有关创建规则的更多信息，请参阅 RecurrenceRule 文档。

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

保存提醒事项。

```js
save()
```

保存对提醒事项的更改，如果提醒事项是新创建的，则将其插入到日历中。

---

## -remove

从日历中移除提醒事项。

```js
remove()
```

---

## +scheduled

获取提醒事项的日程。

```js
static scheduled(calendars: [Calendar]): Promise<[Reminder]>
```

获取的结果包含今天截止的提醒事项和已逾期的提醒事项。这类似于"提醒事项"应用中"已安排"列表中显示的提醒事项。
出于性能原因，iOS 将获取结果限制在四年时间跨度内的事件。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +all

获取所有提醒事项。

```js
static all(calendars: [Calendar]): Promise<[Reminder]>
```

出于性能原因，iOS 将获取结果限制在四年时间跨度内的事件。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allCompleted

获取所有已完成的提醒事项。

```js
static allCompleted(calendars: [Calendar]): Promise<[Reminder]>
```

出于性能原因，iOS 将获取结果限制在四年时间跨度内的事件。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allIncomplete

获取所有未完成的提醒事项。

```js
static allIncomplete(calendars: [Calendar]): Promise<[Reminder]>
```

出于性能原因，iOS 将获取结果限制在四年时间跨度内的事件。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueToday

获取所有今天截止的提醒事项。

```js
static allDueToday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueToday

获取今天截止的已完成提醒事项。

```js
static completedDueToday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueToday

获取今天截止的未完成提醒事项。

```js
static incompleteDueToday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueTomorrow

获取所有明天截止的提醒事项。

```js
static allDueTomorrow(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueTomorrow

获取明天截止的已完成提醒事项。

```js
static completedDueTomorrow(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueTomorrow

获取明天截止的未完成提醒事项。

```js
static incompleteDueTomorrow(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueYesterday

获取所有昨天截止的提醒事项。

```js
static allDueYesterday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueYesterday

获取昨天截止的已完成提醒事项。

```js
static completedDueYesterday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueYesterday

获取昨天截止的未完成提醒事项。

```js
static incompleteDueYesterday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueThisWeek

获取所有本周截止的提醒事项。

```js
static allDueThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueThisWeek

获取本周截止的已完成提醒事项。

```js
static completedDueThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueThisWeek

获取本周截止的未完成提醒事项。

```js
static incompleteDueThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueNextWeek

获取所有下周截止的提醒事项。

```js
static allDueNextWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueNextWeek

获取下周截止的已完成提醒事项。

```js
static completedDueNextWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueNextWeek

获取下周截止的未完成提醒事项。

```js
static incompleteDueNextWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueLastWeek

获取所有上周截止的提醒事项。

```js
static allDueLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueLastWeek

获取上周截止的已完成提醒事项。

```js
static completedDueLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueLastWeek

获取上周截止的未完成提醒事项。

```js
static incompleteDueLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedToday

获取今天完成的提醒事项。

```js
static completedToday(calendars: [Calendar]): Promise<[Reminder]>
```

请注意，这不考虑截止日期。这将返回你今天完成的所有提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedThisWeek

获取本周完成的提醒事项。

```js
static completedThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

请注意，这不考虑截止日期。这将返回你本周完成的所有提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedLastWeek

获取上周完成的提醒事项。

```js
static completedLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

请注意，这不考虑截止日期。这将返回你上周完成的所有提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +allDueBetween

获取截止的提醒事项。

```js
static allDueBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

获取在开始日期和结束日期构成的时间间隔内截止的提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedDueBetween

获取已完成的提醒事项。

```js
static completedDueBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

获取在开始日期和结束日期构成的时间间隔内截止且已完成的提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +incompleteDueBetween

获取未完成的提醒事项。

```js
static incompleteDueBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

获取在开始日期和结束日期构成的时间间隔内截止且未完成的提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---

## +completedBetween

获取已完成的提醒事项。

```js
static completedBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

获取在开始日期和结束日期构成的时间间隔内完成的提醒事项。

### Parameters

**calendars**
_[Calendar]_
要获取提醒事项的日历。默认为所有日历。

### Return value

_Promise_
完成时提供提醒事项数组的 Promise。

---
