---
title: "importModule"
description: "导入具有指定名称的模块。"
source: https://docs.scriptable.app/importmodule/
upstreamLastModified: 2024-11-27
upstreamHash: c5986c53baffc4bf38c785c697aa7b9b75c9bed5bd3fb5f393aec5330f640140
translationStatus: draft
---

_导入具有指定名称的模块。_

```js
importModule(name: string)
```

通过指定文件名来导入模块。例如，要导入文件 `foo.js`，调用 `importModule('foo')`。包含文件扩展名是可选的。Scriptable 将按顺序在以下目录中查找模块：

- 相对于导入模块的文件所在目录。

- 如果你启用了 iCloud Drive，则在 iCloud 中的 Scriptable 文件夹中查找。此文件夹可从"文件"应用访问。

- 在 Scriptable 的"应用组"文件夹中查找。该文件夹用户无法访问，但如果你未启用 iCloud Drive，脚本将存储在此文件夹中。

- 在 Scriptable 的本地文件夹中查找。此文件夹可从"文件"应用访问。

你可以指定文件路径而不是文件名，例如 `importModule('/lib/foo')`。如果路径指向目录，Scriptable 将在该目录中查找名为 `index.js` 的文件。

`importModule` 函数返回导入模块的 `module.exports`。

考虑以下文件。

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

`circle.js` 模块导出了函数 `area` 和 `circumference`。

有关模块的更多信息，请参阅 `module` 变量的文档。

## Parameters

**name**
_string_
要导入的模块名称。

---
