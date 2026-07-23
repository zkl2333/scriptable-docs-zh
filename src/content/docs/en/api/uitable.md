---
title: "UITable"
source: https://docs.scriptable.app/uitable/
upstreamLastModified: 2024-11-27
upstreamHash: 2147eb46bb84798e2d47a008b2e07df8a87181d598eaa30256668bd3d8a9cd55
translationStatus: source
---
Renders a table.

Tables present data in a structured manner. A table contains rows which in turn contains cells.

## showSeparators

Whether to show separators.

Whether to show separators between rows. Defaults to false.

```js
showSeparators: bool
```

---

## -new UITable

Constructs a table.

```js
new UITable()
```

Use a table to present data in a structured manner.

---

## -addRow

Adds a row.

```js
addRow(row: UITableRow)
```

Adds a row to the table. Rows are shown vertically in the table view, i.e. from the top and down. Rows are rendered in the order they are added.

### Parameters

**row**
_UITableRow_
Row to add.

---

## -removeRow

Removes a row.

```js
removeRow(row: UITableRow)
```

Removes a row from the table.

### Parameters

**row**
_UITableRow_
Row to remove.

---

## -removeAllRows

Removes all rows.

```js
removeAllRows()
```

Removes all rows from the table. If the table is presented, you must call the `reload` function in order for the changes to be reflected visually.

---

## -reload

Reloads the table.

```js
reload()
```

If you add or remove rows while a table view is presented, you must reload the table in order for the changes to take effect.

---

## -present

Presents the table.

```js
present(fullscreen: bool): Promise
```

### Parameters

**fullscreen**
_bool_
Optional. Set to true to present the web view in fullscreen. This only has an effect when used within the app. Defaults to false.

### Return value

_Promise_
Promise that is fulfilled when the table is dismissed.

---
