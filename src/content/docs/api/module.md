---
title: "module"
description: "当前模块。"
source: https://docs.scriptable.app/module/
upstreamLastModified: 2024-11-27
upstreamHash: dc8aa075751c111ece0819e18a96962997b4b968d2888aee06643676e0673d53
translationStatus: draft
---

当前模块。

Scriptable 将每个文件视为一个模块。考虑以下文件。

```js
let circle = importModule('circle')
let r = 2
let area = circle.area(r)
log('Area of circle: ' + area)
```

该文件导入了模块 `circle.js`，其内容如下。

```js
module.exports.area = (r) => {
return Math.PI * Math.pow(r, 2)
}

module.exports.circumference = (r) => {
return 2 * Math.PI * r
}
```

`circle.js` 模块导出了函数 `area` 和 `circumference`。你可以向模块的 `exports` 添加任何函数或对象，使其在模块被 `importModule` 导入时可用。

## filename

包含模块的文件的路径。

_只读。_

这是包含模块的文件的绝对路径。

```js
filename: string
```

---

## exports

导出的函数和模块。

分配给 `exports` 的值在模块被导入时由全局 `importModule` 函数返回。

`exports` 可以是任何类型，但默认情况下它是一个空对象。考虑以下导出 `area` 和 `circumference` 函数的示例。

```js
module.exports.area = (r) => {
return Math.PI * Math.pow(r, 2)
}

module.exports.circumference = (r) => {
return 2 * Math.PI * r
}
```

或者，如果你只需要导出单个函数或对象，可以直接赋值给 `exports` 属性，如下例所示。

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
