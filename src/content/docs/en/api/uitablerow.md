---
title: "UITableRow"
source: https://docs.scriptable.app/uitablerow/
upstreamLastModified: 2024-11-27
upstreamHash: 87541698616caac2981e261f1f6fa338eeffc7c7910cba6549c865763b9647e3
translationStatus: source
---
Row in a UITable.

Rows can be added to an instance of UITable. A row is shown vertically
in a UITable in the order they are added to the table. Rows contain cells which are shown horizontally in the order they are added to the row.

## cellSpacing

Spacing between cells.

Specifies the horizontal spacing between cells in the row.

```js
cellSpacing: number
```

---

## height

Height of the row.

The height of the row defaults to 44.

```js
height: number
```

---

## isHeader

Whether the cell is a header.

Headers are highlighted cells that helps users understand context. Defaults to false.

```js
isHeader: bool
```

---

## dismissOnSelect

Whether to dismiss the table when the row is selected.

This property will only have an effect if the row is selectable, i.e. `onSelect` has a value. Otherwise it is ignored.

Defaults to true.

```js
dismissOnSelect: bool
```

---

## onSelect

Called when the row is selected.

Called when the row is selected when the table is presented. If this has no value, the row cannot be selected. Defaults to null.

Rows cannot be tapped when the tables is presented in Siri.

```js
onSelect: fn()
```

---

## backgroundColor

Background color.

```js
backgroundColor: Color
```

---

## -new UITableRow

Constructs a row.

```js
new UITableRow()
```

Rows are shown vertically in a UITable. A row contains cells which are displayed horizontally.

---

## -addCell

Adds a cell.

```js
addCell(cell: UITableCell)
```

Adds a cell to the row. Note that cells are shown in the order they are added to the row.

### Parameters

**cell**
_UITableCell_
Cell to add to the row.

---

## -addText

Adds a text cell.

```js
addText(title: string, subtitle: string): UITableCell
```

Constructs a new cell containing the specified string and adds it to the row.

### Parameters

**title**
_string_
Optional title to show in the cell.

**subtitle**
_string_
Optional subtitle shown below the title in the cell.

### Return value

_UITableCell_
Constructed cell.

---

## -addImage

Adds an image cell.

```js
addImage(image: Image): UITableCell
```

Constructs a new cell containing the specified image and adds it to the row.

### Parameters

**image**
_Image_
Image to show in the cell.

### Return value

_UITableCell_
Cosntructed cell.

---

## -addImageAtURL

Adds an image cell.

```js
addImageAtURL(url: string): UITableCell
```

Constructs a new cell that loads the image at the specified url and adds the cell to the row.

### Parameters

**url**
_string_
URL to image.

### Return value

_UITableCell_
Cosntructed cell.

---

## -addButton

Adds a button cell.

```js
addButton(title: string): UITableCell
```

Constructs a new cell that contains a button. Set the `onTap` property to specify an action to performed when the button is tapped.

### Parameters

**title**
_string_
Title of the button.

### Return value

_UITableCell_
Cosntructed cell.

---
