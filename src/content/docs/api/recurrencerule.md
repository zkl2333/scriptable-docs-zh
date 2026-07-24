---
title: "RecurrenceRule"
description: "用于提醒事项和日历事件的重复规则。"
source: https://docs.scriptable.app/recurrencerule/
upstreamLastModified: 2024-11-27
upstreamHash: edb356e82dad949e70665910f1d8bf2f339be483db6c1fd6e24b86f0b8217eda
translationStatus: draft
---

用于提醒事项和日历事件的重复规则。

重复规则指定提醒事项或日历事件应多久重复一次。

## +daily

构造每日重复规则。

```js
static daily(interval: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每天重复，间隔为 3 表示规则应每三天重复。

### Parameters

**interval**
_number_
规则重复的间隔。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +dailyEndDate

构造带结束日期的每日重复规则。

```js
static dailyEndDate(interval: number, endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每天重复，间隔为 3 表示规则应每三天重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +dailyOccurrenceCount

构造带发生次数的每日重复规则。

```js
static dailyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每天重复，间隔为 3 表示规则应每三天重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +weekly

构造每周重复规则。

```js
static weekly(interval: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每周重复，间隔为 3 表示规则应每三周重复。

### Parameters

**interval**
_number_
规则重复的间隔。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +weeklyEndDate

构造带结束日期的每周重复规则。

```js
static weeklyEndDate(interval: number, endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每周重复，间隔为 3 表示规则应每三周重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +weeklyOccurrenceCount

构造带发生次数的每周重复规则。

```js
static weeklyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每周重复，间隔为 3 表示规则应每三周重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +monthly

构造每月重复规则。

```js
static monthly(interval: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每月重复，间隔为 3 表示规则应每三个月重复。

### Parameters

**interval**
_number_
规则重复的间隔。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +monthlyEndDate

构造带结束日期的每月重复规则。

```js
static monthlyEndDate(interval: number, endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每月重复，间隔为 3 表示规则应每三个月重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +monthlyOccurrenceCount

构造带发生次数的每月重复规则。

```js
static monthlyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每月重复，间隔为 3 表示规则应每三个月重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +yearly

构造每年重复规则。

```js
static yearly(interval: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每年重复，间隔为 3 表示规则应每三年重复。

### Parameters

**interval**
_number_
规则重复的间隔。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +yearlyEndDate

构造带结束日期的每年重复规则。

```js
static yearlyEndDate(interval: number, endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每年重复，间隔为 3 表示规则应每三年重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +yearlyOccurrenceCount

构造带发生次数的每年重复规则。

```js
static yearlyOccurrenceCount(interval: number, occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每年重复，间隔为 3 表示规则应每三年重复。

### Parameters

**interval**
_number_
规则重复的间隔。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexWeekly

构造复杂每周重复规则。

```js
static complexWeekly(interval: number, daysOfTheWeek: [number], setPositions: [number]): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每周重复，间隔为 3 表示规则应每三周重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexWeeklyEndDate

构造带结束日期的复杂每周重复规则。

```js
static complexWeeklyEndDate(interval: number, daysOfTheWeek: [number], setPositions: [number], endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每周重复，间隔为 3 表示规则应每三周重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexWeeklyOccurrenceCount

构造带发生次数的复杂每周重复规则。

```js
static complexWeeklyOccurrenceCount(interval: number, daysOfTheWeek: [number], setPositions: [number], occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每周重复，间隔为 3 表示规则应每三周重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexMonthly

构造复杂每月重复规则。

```js
static complexMonthly(interval: number, daysOfTheWeek: [number], daysOfTheMonth: [number], setPositions: [number]): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每月重复，间隔为 3 表示规则应每三个月重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**daysOfTheMonth**
_[number]_
规则重复的月份中的日期。值范围为 1 到 31 以及 -1 到 -31。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexMonthlyEndDate

构造带结束日期的复杂每月重复规则。

```js
static complexMonthlyEndDate(interval: number, daysOfTheWeek: [number], daysOfTheMonth: [number], setPositions: [number], endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每月重复，间隔为 3 表示规则应每三个月重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**daysOfTheMonth**
_[number]_
规则重复的月份中的日期。值范围为 1 到 31 以及 -1 到 -31。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexMonthlyOccurrenceCount

构造带发生次数的复杂每月重复规则。

```js
static complexMonthlyOccurrenceCount(interval: number, daysOfTheWeek: [number], daysOfTheMonth: [number], setPositions: [number], occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每月重复，间隔为 3 表示规则应每三个月重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**daysOfTheMonth**
_[number]_
规则重复的月份中的日期。值范围为 1 到 31 以及 -1 到 -31。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexYearly

构造复杂每年重复规则。

```js
static complexYearly(interval: number, daysOfTheWeek: [number], monthsOfTheYear: [number], weeksOfTheYear: [number], daysOfTheYear: [number], setPositions: [number]): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每年重复，间隔为 3 表示规则应每三年重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**monthsOfTheYear**
_[number]_
规则重复的月份。值范围为 1 到 12。

**weeksOfTheYear**
_[number]_
规则重复的周数。值范围为 1 到 53 以及 -1 到 -53。

**daysOfTheYear**
_[number]_
规则重复的年份中的天数。值范围为 1 到 366 以及 -1 到 -366。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexYearlyEndDate

构造带结束日期的复杂每年重复规则。

```js
static complexYearlyEndDate(interval: number, daysOfTheWeek: [number], monthsOfTheYear: [number], weeksOfTheYear: [number], daysOfTheYear: [number], setPositions: [number], endDate: Date): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每年重复，间隔为 3 表示规则应每三年重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**monthsOfTheYear**
_[number]_
规则重复的月份。值范围为 1 到 12。

**weeksOfTheYear**
_[number]_
规则重复的周数。值范围为 1 到 53 以及 -1 到 -53。

**daysOfTheYear**
_[number]_
规则重复的年份中的天数。值范围为 1 到 366 以及 -1 到 -366。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

**endDate**
_Date_
重复规则应结束的日期。

### Return value

_RecurrenceRule_
构造的重复规则。

---

## +complexYearlyOccurrenceCount

构造带发生次数的复杂每年重复规则。

```js
static complexYearlyOccurrenceCount(interval: number, daysOfTheWeek: [number], monthsOfTheYear: [number], weeksOfTheYear: [number], daysOfTheYear: [number], setPositions: [number], occurrenceCount: number): RecurrenceRule
```

间隔值应大于 0，指定模式重复的频率。例如，间隔为 1 表示规则应每年重复，间隔为 3 表示规则应每三年重复。

setPositions 用于筛选包含在规则频率中的重复次数。例如，如果每年重复规则的 daysOfTheWeek 值指定为周一至周五，且 setPositions 包含 2 和 -1，则该规则仅在每年的第二个工作日和最后一个工作日发生。

### Parameters

**interval**
_number_
规则重复的间隔。

**daysOfTheWeek**
_[number]_
规则重复的星期几。值范围为 1 到 7，其中星期日为 1。

**monthsOfTheYear**
_[number]_
规则重复的月份。值范围为 1 到 12。

**weeksOfTheYear**
_[number]_
规则重复的周数。值范围为 1 到 53 以及 -1 到 -53。

**daysOfTheYear**
_[number]_
规则重复的年份中的天数。值范围为 1 到 366 以及 -1 到 -366。

**setPositions**
_[number]_
筛选包含在规则频率中的重复次数。

**occurrenceCount**
_number_
规则结束前应重复的次数。

### Return value

_RecurrenceRule_
构造的重复规则。

---
