---
title: "Reminder"
source: https://docs.scriptable.app/reminder/
upstreamLastModified: 2024-11-27
upstreamHash: 451a89c4dc9fc77a0181b19650865638da3507b1cb4547a5c97f2aec1f0006dc
translationStatus: source
---
Manages reminders in calendars.

Used for creating, fetching and removing reminders from your calendars.

## identifier

Identifier of reminder.

_Read-only._

```js
identifier: string
```

---

## title

Title of reminder.

```js
title: string
```

---

## notes

Notes associated with reminder.

```js
notes: string
```

---

## isCompleted

Whether the reminder is completed.

```js
isCompleted: bool
```

---

## isOverdue

Whether the reminder is overdue.

_Read-only._

```js
isOverdue: bool
```

---

## priority

Priority of reminder.

Specifies the prirority of the reminder with 0 representing an undefined priority, 1 the highest priority, and 9 the lowest priority.

```js
priority: number
```

---

## dueDate

Due date of reminder.

```js
dueDate: Date
```

---

## dueDateIncludesTime

Whether the due date includes a time.

When this is true, assignments to the `dueDate` property will include a time, when this is false, the time component of the date will be ignored. Defaults to true.

```js
dueDateIncludesTime: bool
```

---

## completionDate

Completion date of reminder.

_Read-only._

```js
completionDate: Date
```

---

## creationDate

Creation date of reminder.

_Read-only._

```js
creationDate: Date
```

---

## calendar

Calendar the reminder is stored in.

```js
calendar: Calendar
```

---

## -new Reminder

Constructs a reminder.

```js
new Reminder()
```

In order to add the reminder to your calendar, you must call the save() function.

---

## -addRecurrenceRule

Adds a recurrence rule.

```js
addRecurrenceRule(recurrenceRule: RecurrenceRule)
```

Recurrence rules specify when the reminder should be repeated. See the documentation of RecurrenceRule for more information on creating rules.

### Parameters

**recurrenceRule**
_RecurrenceRule_
Recurrence rule to add to the reminder.

---

## -removeAllRecurrenceRules

Removes all recurrence rules.

```js
removeAllRecurrenceRules()
```

---

## -save

Saves reminder.

```js
save()
```

Saves changes to a reminder, inserting it into the calendar if it is newly created.

---

## -remove

Removes reminder from calendar.

```js
remove()
```

---

## +scheduled

Fetches the schedule of reminders.

```js
static scheduled(calendars: [Calendar]): Promise<[Reminder]>
```

The fetched result contains reminders that are due today and reminders that are overdue. This is similar to the reminders shown in the Reminders apps "Scheduled" list.
For performance reasons iOS limits fetched results to events within a four year timespan.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +all

Fetches all reminders.

```js
static all(calendars: [Calendar]): Promise<[Reminder]>
```

For performance reasons iOS limits fetched results to events within a four year timespan.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allCompleted

Fetches all completed reminders.

```js
static allCompleted(calendars: [Calendar]): Promise<[Reminder]>
```

For performance reasons iOS limits fetched results to events within a four year timespan.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allIncomplete

Fetches all incomplete reminders.

```js
static allIncomplete(calendars: [Calendar]): Promise<[Reminder]>
```

For performance reasons iOS limits fetched results to events within a four year timespan.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueToday

Fetches all reminders due today.

```js
static allDueToday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueToday

Fetches completed reminders due today.

```js
static completedDueToday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueToday

Fetches incomplete reminders due today.

```js
static incompleteDueToday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueTomorrow

Fetches all reminders due tomorrow.

```js
static allDueTomorrow(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueTomorrow

Fetches completed reminders due tomorrow.

```js
static completedDueTomorrow(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueTomorrow

Fetches incomplete reminders due tomorrow.

```js
static incompleteDueTomorrow(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueYesterday

Fetches all reminders due yesterday.

```js
static allDueYesterday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueYesterday

Fetches completed reminders due yesterday.

```js
static completedDueYesterday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueYesterday

Fetches incomplete reminders due yesterday.

```js
static incompleteDueYesterday(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueThisWeek

Fetches all reminders due this week.

```js
static allDueThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueThisWeek

Fetches completed reminders due this week.

```js
static completedDueThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueThisWeek

Fetches incomplete reminders due this week.

```js
static incompleteDueThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueNextWeek

Fetches all reminders due next week.

```js
static allDueNextWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueNextWeek

Fetches completed reminders due next week.

```js
static completedDueNextWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueNextWeek

Fetches incomplete reminders due next week.

```js
static incompleteDueNextWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueLastWeek

Fetches all reminders due last week.

```js
static allDueLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueLastWeek

Fetches completed reminders due last week.

```js
static completedDueLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueLastWeek

Fetches incomplete reminders due last week.

```js
static incompleteDueLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedToday

Fetches reminders completed today.

```js
static completedToday(calendars: [Calendar]): Promise<[Reminder]>
```

Note that this does not take the due date into account. This will return all reminders that you have completed today.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedThisWeek

Fetches reminders completed this week.

```js
static completedThisWeek(calendars: [Calendar]): Promise<[Reminder]>
```

Note that this does not take the due date into account. This will return all reminders that you have completed this week.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedLastWeek

Fetches reminders completed last week.

```js
static completedLastWeek(calendars: [Calendar]): Promise<[Reminder]>
```

Note that this does not take the due date into account. This will return all reminders that you have completed last week.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +allDueBetween

Fetches due reminders.

```js
static allDueBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

Fetches reminders that are due within the time interval constituted by
the start and end dates.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedDueBetween

Fetches completed reminders.

```js
static completedDueBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

Fetches reminders that are completed and that were due within the time interval constituted by the start and end dates.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +incompleteDueBetween

Fetches incomplete reminders.

```js
static incompleteDueBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

Fetches reminders that are incomplete and that were due within the time interval constituted by the start and end dates.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---

## +completedBetween

Fetches completed reminders.

```js
static completedBetween(startDate: Date, endDate: Date, calendars: [Calendar]): Promise<[Reminder]>
```

Fetches reminders that were completed within the time interval constituted by the start and end dates.

### Parameters

**calendars**
_[Calendar]_
Calendars to fetch reminders for. Defaults to all calendars.

### Return value

_Promise_
Promise that provides the reminders when fulfilled.

---
