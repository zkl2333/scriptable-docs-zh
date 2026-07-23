---
title: "Script"
source: https://docs.scriptable.app/script/
upstreamLastModified: 2024-11-27
upstreamHash: 53aa20cd2ff862f284efec56fdedae440808c6f7677e1fb2b59d252ba440af39
translationStatus: source
---
Access information about the script.

Allows for accessing information about the script that is currently being run and controlling selected parts of the script execution.

## +name

Name of the script.

```js
static name(): string
```

---

## +complete

Informs the system about script completion.

```js
static complete()
```

Call this function to inform the system that the script has completed running.

When a script is run inside Siri and the Shortcuts app, Scriptable use heuristics to determine if the script has completed. If you find that a script takes too long to complete, you can manually call the `complete` function to stop the execution. Note that this should be done as the very last action the script performs.

When the script is run from a share sheet, the `complete` function will complete execution and dismiss the presented view.

---

## +setShortcutOutput

Sets output when running the script as a shortcut action.

```js
static setShortcutOutput(value: any)
```

Use this function to pass values to other actions in the Shortcuts app. The output can be a text, a number, a boolean, a dictionary or a file path pointing to a file stored in iCloud.

You can also use JavaScript's `return` keyword to output a value to a shortcut.

### Parameters

**value**
_any_
Value to provide as output.

---

## +setWidget

Sets the widget to be displayed.

```js
static setWidget(widget: any)
```

### Parameters

**widget**
_any_
Widget to display.

---
