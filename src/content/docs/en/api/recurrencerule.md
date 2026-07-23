---
title: "RecurrenceRule"
source: https://docs.scriptable.app/recurrencerule/
upstreamLastModified: 2024-11-27
upstreamHash: edb356e82dad949e70665910f1d8bf2f339be483db6c1fd6e24b86f0b8217eda
translationStatus: source
---
Recurrence rule used with reminders and calendar events.

A recurrence rule specifies how often a reminder or a calendar event should repeat.

## +daily

Constructs a daily recurrence rule.

```js
static daily(interval: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every day and a value of 3 specifies that the rule should repeat every third day.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +dailyEndDate

Constructs a daily recurrence rule with an end date.

```js
static dailyEndDate(interval: number, endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every day and a value of 3 specifies that the rule should repeat every third day.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +dailyOccurrenceCount

Constructs a daily recurrence rule with an occurrence count.

```js
static dailyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every day and a value of 3 specifies that the rule should repeat every third day.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +weekly

Constructs a weekly recurrence rule.

```js
static weekly(interval: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every week and a value of 3 specifies that the rule should repeat every third week.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +weeklyEndDate

Constructs a weekly recurrence rule with an end date.

```js
static weeklyEndDate(interval: number, endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every week and a value of 3 specifies that the rule should repeat every third week.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +weeklyOccurrenceCount

Constructs a weekly recurrence rule with an occurrence count.

```js
static weeklyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every week and a value of 3 specifies that the rule should repeat every third week.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +monthly

Constructs a monthly recurrence rule.

```js
static monthly(interval: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every month and a value of 3 specifies that the rule should repeat every third month.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +monthlyEndDate

Constructs a monthly recurrence rule with an end date.

```js
static monthlyEndDate(interval: number, endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every month and a value of 3 specifies that the rule should repeat every third month.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +monthlyOccurrenceCount

Constructs a monthly recurrence rule with an occurrence count.

```js
static monthlyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every month and a value of 3 specifies that the rule should repeat every third month.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +yearly

Constructs a yearly recurrence rule.

```js
static yearly(interval: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every year and a value of 3 specifies that the rule should repeat every third year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +yearlyEndDate

Constructs a yearly recurrence rule with an end date.

```js
static yearlyEndDate(interval: number, endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every year and a value of 3 specifies that the rule should repeat every third year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +yearlyOccurrenceCount

Constructs a yearly recurrence rule with an occurrence count.

```js
static yearlyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every year and a value of 3 specifies that the rule should repeat every third year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexWeekly

Constructs a complex weekly recurrence rule.

```js
static complexWeekly(interval: number, daysOfTheWeek: [number], setPositions: [number]): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every week and a value of 3 specifies that the rule should repeat every third week.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexWeeklyEndDate

Constructs a complex weekly recurrence rule with an end date.

```js
static complexWeeklyEndDate(interval: number, daysOfTheWeek: [number], setPositions: [number], endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every week and a value of 3 specifies that the rule should repeat every third week.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexWeeklyOccurrenceCount

Constructs a complex weekly recurrence rule with an occurrence count.

```js
static complexWeeklyOccurrenceCount(interval: number, daysOfTheWeek: [number], setPositions: [number], occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every week and a value of 3 specifies that the rule should repeat every third week.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexMonthly

Constructs a complex monthly recurrence rule.

```js
static complexMonthly(interval: number, daysOfTheWeek: [number], daysOfTheMonth: [number], setPositions: [number]): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every month and a value of 3 specifies that the rule should repeat every third month.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**daysOfTheMonth**
_[number]_
Days of the month to repeat the rule. Values range from 1 to 31 and from -1 to -31.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexMonthlyEndDate

Constructs a complex monthly recurrence rule with an end date.

```js
static complexMonthlyEndDate(interval: number, daysOfTheWeek: [number], daysOfTheMonth: [number], setPositions: [number], endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every month and a value of 3 specifies that the rule should repeat every third month.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**daysOfTheMonth**
_[number]_
Days of the month to repeat the rule. Values range from 1 to 31 and from -1 to -31.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexMonthlyOccurrenceCount

Constructs a complex monthly recurrence rule with an occurrence count.

```js
static complexMonthlyOccurrenceCount(interval: number, daysOfTheWeek: [number], daysOfTheMonth: [number], setPositions: [number], occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every month and a value of 3 specifies that the rule should repeat every third month.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**daysOfTheMonth**
_[number]_
Days of the month to repeat the rule. Values range from 1 to 31 and from -1 to -31.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexYearly

Constructs a complex yearly recurrence rule.

```js
static complexYearly(interval: number, daysOfTheWeek: [number], monthsOfTheYear: [number], weeksOfTheYear: [number], daysOfTheYear: [number], setPositions: [number]): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every year and a value of 3 specifies that the rule should repeat every third year.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**monthsOfTheYear**
_[number]_
The months of the year to repeat the rule. Values range from 1 to 12.

**weeksOfTheYear**
_[number]_
The weeks of the year to repeat the rule. Values range from 1 to 53 and -1 to -53.

**daysOfTheYear**
_[number]_
The days of the year to repeat the rule. Values range from 1 to 366 and -1 to -366.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexYearlyEndDate

Constructs a complex yearly recurrence rule with an end date.

```js
static complexYearlyEndDate(interval: number, daysOfTheWeek: [number], monthsOfTheYear: [number], weeksOfTheYear: [number], daysOfTheYear: [number], setPositions: [number], endDate: Date): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every year and a value of 3 specifies that the rule should repeat every third week.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**monthsOfTheYear**
_[number]_
The months of the year to repeat the rule. Values range from 1 to 12.

**weeksOfTheYear**
_[number]_
The weeks of the year to repeat the rule. Values range from 1 to 53 and -1 to -53.

**daysOfTheYear**
_[number]_
The days of the year to repeat the rule. Values range from 1 to 366 and -1 to -366.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

**endDate**
_Date_
Date at which the recurrence rule should end.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---

## +complexYearlyOccurrenceCount

Constructs a complex yearly recurrence rule with an occurrence count.

```js
static complexYearlyOccurrenceCount(interval: number, daysOfTheWeek: [number], monthsOfTheYear: [number], weeksOfTheYear: [number], daysOfTheYear: [number], setPositions: [number], occurrenceCount: number): RecurrenceRule
```

The interval should have a value greater than 0 and specifies how often the pattern repeats. For example, an interval of 1 specifies that the rule should repeat every year and a value of 3 specifies that the rule should repeat every third year.

The setPositions filters which recurrences to include in the rule's frequency. For example, a yearly recurrence rule that has a daysOfTheWeek value that specifies Monday through Friday and setPositions contain 2 and -1, occurs only on the second weekday and last weekday of every year.

### Parameters

**interval**
_number_
Interval at which to repeat the rule.

**daysOfTheWeek**
_[number]_
Days of the week to repeat the rule. Values range from 1 to 7, with Sunday being 1.

**monthsOfTheYear**
_[number]_
The months of the year to repeat the rule. Values range from 1 to 12.

**weeksOfTheYear**
_[number]_
The weeks of the year to repeat the rule. Values range from 1 to 53 and -1 to -53.

**daysOfTheYear**
_[number]_
The days of the year to repeat the rule. Values range from 1 to 366 and -1 to -366.

**setPositions**
_[number]_
Filters which recurrences to include in the rule's frequency.

**occurrenceCount**
_number_
Number of times the rule should repeat before it ends.

### Return value

_RecurrenceRule_
Constructed recurrence rule.

---
