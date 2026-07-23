---
title: "module"
source: https://docs.scriptable.app/module/
upstreamLastModified: 2024-11-27
upstreamHash: dc8aa075751c111ece0819e18a96962997b4b968d2888aee06643676e0673d53
translationStatus: source
---
The current module.

Scriptable treats each file as a module. Consider the following file.

```js
let circle = importModule('circle')
let r = 2
let area = circle.area(r)
log('Area of circle: ' + area)
```

The file imports the module `circle.js` which has the following contents.

```js
module.exports.area = (r) => {
return Math.PI * Math.pow(r, 2)
}

module.exports.circumference = (r) => {
return 2 * Math.PI * r
}
```

The `circle.js` module exports the functions `area` and `circumference`. You can add any function or object to the `exports` of a module to make them available when the module is imported with `importModule`.

## filename

Path to file containing the module.

_Read-only._

This is the absolute path to the file containing the module.

```js
filename: string
```

---

## exports

Exported functions and modules.

Values assigned to `exports` are returned by the global `importModule` function when the module is imported.

`exports` can be of any type but by default it is an empty object. Consider the following example which exports the `area` and `circumference` functions.

```js
module.exports.area = (r) => {
return Math.PI * Math.pow(r, 2)
}

module.exports.circumference = (r) => {
return 2 * Math.PI * r
}
```

Alternatively if you only need to export a single function or object, you can assign directly to the `exports` property as shown in the following examples.

```js
module.exports = (r) => {
return 2 * Math.PI * r
}
```

`module.exports = "My string"`

```js
exports: any
```

---
