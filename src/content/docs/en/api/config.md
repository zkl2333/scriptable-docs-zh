---
title: "config"
source: https://docs.scriptable.app/config/
upstreamLastModified: 2024-11-27
upstreamHash: 91a5bc0228e8159662196f9ec95d9de8e19ed01f5c2b5c0a44639870557ba61f
translationStatus: source
---
Configuration the script runs with.

Contains information about the configuration the script is currently being run under.

## runsInApp

_Read-only._

Whether the script is running in the app.

```js
runsInApp: bool
```

---

## runsInActionExtension

_Read-only._

Whether the script is running in the action extension.

```js
runsInActionExtension: bool
```

---

## runsWithSiri

_Read-only._

Whether the script is running with Siri.

```js
runsWithSiri: bool
```

---

## runsInWidget

_Read-only._

Whether the script is running in a widget.

This is true both when running in a widget on the Home Screen and when running in a widget on the Lock Screen.

```js
runsInWidget: bool
```

---

## runsInAccessoryWidget

_Read-only._

Whether the script is running in a widget.

This is true when running in an accessory widget. These widgets can appear on the Lock Screen. Accessory widgets are only available starting from iOS 16.

```js
runsInAccessoryWidget: bool
```

---

## runsInNotification

_Read-only._

Whether the script is running in a notification.

```js
runsInNotification: bool
```

---

## runsFromHomeScreen

_Read-only._

Whether the script was run from the home screen. You can add a script to the home screen from the script settings.

```js
runsFromHomeScreen: bool
```

---

## widgetFamily

_Read-only._

The size of the widget the script is running in.

Possible values are: `small`, `medium`, `large`, `extraLarge`, `accessoryRectangular`, `accessoryInline`, `accessoryCircular`, and `null`. The value is `null` when the script is not running in a widget.

`extraLarge` is only available on iPads running iPadOS 15. `accessoryRectangular`, `accessoryInline`, and `accessoryCircular` are only available starting from iOS 16.

```js
widgetFamily: string
```

---
