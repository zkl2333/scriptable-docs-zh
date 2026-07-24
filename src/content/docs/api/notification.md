---
title: "Notification"
description: "安排和管理通知。"
source: https://docs.scriptable.app/notification/
upstreamLastModified: 2024-11-27
upstreamHash: 4b1aa4e92c7f08e34f671e7316b4715a8877f4d514489827a7d52be18562c12d
translationStatus: draft
---

安排和管理通知。

通知被安排在未来的某个时间点发送。即使 Scriptable 未运行，通知也可能被发送。

## identifier

通知的标识符。

要重新安排通知，请使用现有通知的标识符。

```js
identifier: string
```

---

## title

通知的标题。

```js
title: string
```

---

## subtitle

通知的副标题。

```js
subtitle: string
```

---

## body

通知的正文。

```js
body: string
```

---

## preferredContentHeight

通知的首选高度。

默认情况下，Scriptable 尝试为你的通知确定适当的高度。如果要覆盖默认行为，可以指定首选内容高度。首选内容高度仅在通知内运行脚本时使用，即当 `scriptName` 不为 null 时。iOS 可能会限制通知的高度，在这种情况下，首选内容高度不保证被遵循。

```js
preferredContentHeight: number
```

---

## badge

应用图标徽章中显示的数字。

当数字为零时，不显示徽章。当数字大于零时，数字显示在应用图标徽章中。将值设置为 null 将保持徽章不变。默认值为 null。

```js
badge: number
```

---

## threadIdentifier

用于分组通知的标识符。

通知在主屏幕和通知中心中按标识符分组。

```js
threadIdentifier: string
```

---

## userInfo

自定义信息。

为通知存储任何自定义信息。当脚本从通知运行时，可以通过 `Notification.opened` 属性访问这些信息。

```js
userInfo: {string: any}
```

---

## sound

通知的声音。

如果你不想要任何声音，设置为 null。如果你想要声音，设置为以下值之一。

- default

- accept

- alert

- complete

- event

- failure

- piano_error

- piano_success

- popup

默认情况下，通知发送时没有声音。

```js
sound: string
```

---

## openURL

点击通知时打开的 URL。

当通知被点击时，Scriptable 应用将打开该 URL。这可以是使用 Scriptable URL scheme 的 URL、其他应用的 URL scheme 或网站 URL。

```js
openURL: string
```

---

## deliveryDate

通知的发送日期。

_只读。_

如果通知已经发送，例如因为它是使用 `Notification.allDelivered()` 获取的，则 deliveryDate 将被填充。否则它将为 null。

此属性无法设置。要为通知指定未来的发送日期，请参阅 `setTriggerDate` 函数。对于重复通知，请参阅 `setDailyTrigger` 和 `setWeeklyTrigger` 函数。

```js
deliveryDate: Date
```

---

## nextTriggerDate

通知的下次触发日期。

_只读。_

下次触发日期是下一条通知将被发送的时间点。

此属性无法设置。要为通知指定未来的发送日期，请参阅 `setTriggerDate` 函数。对于重复通知，请参阅 `setDailyTrigger` 和 `setWeeklyTrigger` 函数。

```js
nextTriggerDate: Date
```

---

## scriptName

在富通知中运行的脚本名称。

当通知被用力按压或长按时，Scriptable 可以在通知内运行脚本而无需打开应用。将 `scriptName` 设置为现有脚本的名称，即可在通知内运行它。

```js
scriptName: string
```

---

## actions

添加到通知的操作。

_只读。_

对象数组，格式如下：

```js
{
"title": "Open Website",
"url": "https://scriptable.app"
}
```

要添加通知操作，请使用 `Notification.addAction`。

```js
actions: {string: string}
```

---

## +current

脚本正在其中运行的通知。

在版本 1.3 中已弃用。请改用 args.notification。

```js
static current(): Notification
```

脚本在其中运行或应用从中打开的通知。

通知包含最初安排通知时设置的所有信息，包括 `userInfo` 属性，该属性可用于包含在运行脚本时可能相关的自定义数据。

### Return value

_Notification_
脚本正在其中运行的通知。

---

## -new Notification

构造一个通知。

```js
new Notification()
```

---

## -schedule

安排通知。

```js
schedule(): Promise
```

构造新通知后，必须对其进行安排，否则不会发送。如果修改了现有通知，也必须重新安排以使更改生效。

### Return value

_Promise_
通知安排完成后变为已完成状态的 Promise。

---

## -remove

移除通知。

```js
remove(): Promise
```

移除通知的所有未来触发。

### Return value

_Promise_
通知移除后变为已完成状态的 Promise。

---

## -setTriggerDate

设置通知在指定日期和时间触发。

```js
setTriggerDate(date: Date)
```

### Parameters

**date**
_Date_
触发通知的日期和时间。

---

## -setDailyTrigger

设置通知每日触发。

```js
setDailyTrigger(hour: number, minute: number, repeats: bool)
```

设置通知在一天中的特定时间触发。当通知重复时，它将在未来的所有日子里在同一时间发送。如果通知不重复，它将在下一次到达指定时间时发送。

### Parameters

**hour**
_number_
触发通知的小时数。

**minute**
_number_
触发通知的分钟数。

**repeats**
_bool_
如果为 true，通知将在每天的指定时间发送，否则仅发送一次。默认为 false。

---

## -setWeeklyTrigger

设置通知每周触发。

```js
setWeeklyTrigger(weekday: number, hour: number, minute: number, repeats: bool)
```

设置通知在一周中的特定日期和该日期的特定时间触发。当通知重复时，它将在未来的所有日子里在同一时间发送。如果通知不重复，它将在下一次到达指定时间时发送。

### Parameters

**weekday**
_number_
触发通知的星期几。

**hour**
_number_
触发通知的小时数。

**minute**
_number_
触发通知的分钟数。

**repeats**
_bool_
如果为 true，通知将在指定时间的每一天发送，否则仅发送一次。默认为 false。

---

## -addAction

添加操作按钮。

```js
addAction(title: string, url: string, destructive: bool)
```

操作在通知中显示为按钮。当屏幕空间不受限时，系统最多显示 10 个操作。当空间受限时，系统最多显示两个操作。

### Parameters

**title**
_string_
操作的标题。

**url**
_string_
选择操作时要打开的 URL。

**destructive**
_bool_
可选。如果设置为 true，按钮将以特殊高亮显示，表明它执行破坏性任务。默认为 false。

---

## +allPending

所有待处理的通知。

```js
static allPending(): Promise<[Notification]>
```

获取所有已从 Scriptable 安排并等待发送的通知。

### Return value

_Promise_
完成时携带所有待处理通知的 Promise。

---

## +allDelivered

通知中心中显示的已发送通知。

```js
static allDelivered(): Promise<[Notification]>
```

获取所有已从 Scriptable 安排且仍显示在 iOS 通知中心的通知。

### Return value

_Promise_
完成时携带所有已发送通知的 Promise。

---

## +removeAllPending

移除所有待处理的通知。

```js
static removeAllPending(): Promise
```

移除所有已从 Scriptable 安排并等待发送的通知。

请谨慎使用。这将移除所有脚本中安排的所有通知，且操作不可撤销。

### Return value

_Promise_
通知移除后变为已完成状态的 Promise。

---

## +removeAllDelivered

移除所有已发送的通知。

```js
static removeAllDelivered(): Promise
```

移除所有已从 Scriptable 安排且仍显示在 iOS 通知中心的通知。

### Return value

_Promise_
通知移除后变为已完成状态的 Promise。

---

## +removePending

移除待处理的通知。

```js
static removePending(identifiers: [string]): Promise
```

移除具有指定标识符的通知。仅当通知是待处理的（即已安排并等待发送）时才会被移除。要移除已发送的通知，请参阅 `Notification.removeDelivered()`。

### Return value

_Promise_
通知移除后变为已完成状态的 Promise。

---

## +removeDelivered

移除已发送的通知。

```js
static removeDelivered(identifiers: [string]): Promise
```

移除具有指定标识符的通知。仅当通知已发送时才会被移除。要移除待处理的通知，请参阅 `Notification.removePending()`。

### Return value

_Promise_
通知移除后变为已完成状态的 Promise。

---

## +resetCurrent

重置当前通知。

```js
static resetCurrent()
```

将 `args.notification` 有效设置为 null。

当从 Scriptable 安排的通知被点击以打开应用或在应用打开时，`args.notification` 将具有值，直到 Scriptable 退出。你可以使用 `Notification.resetCurrent` 手动重置该值。

---
