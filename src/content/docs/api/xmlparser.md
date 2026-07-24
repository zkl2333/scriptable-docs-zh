---
title: "XMLParser"
description: "事件驱动的 XML 解析器。"
source: https://docs.scriptable.app/xmlparser/
upstreamLastModified: 2024-11-27
upstreamHash: daca221f37232534a56479948dce9150073daacee349bc3797dab02a5c0721cb
translationStatus: draft
---

事件驱动的 XML 解析器。

XMLParser 是一个事件驱动的 XML 解析器，在遇到要解析的元素时调用提供的回调函数。它本身不做任何解析。

## didStartDocument

解析器开始解析文档时调用的函数。

```js
didStartDocument: fn()
```

---

## didEndDocument

解析器结束解析文档时调用的函数。

当解析器调用该函数时，它已成功完成文档的解析。

```js
didEndDocument: fn()
```

---

## didStartElement

开始解析元素时调用的函数。

当解析器遇到元素的开始标签时调用。该函数接受元素名称作为参数，以及包含与元素关联的所有属性的键值对。

使用此函数更新你的状态并准备接收元素的字符。在此函数被调用后，解析器将调用 foundCharacters 回调函数，传递元素的全部或部分字符。

```js
didStartElement: fn(string, {string: string})
```

---

## didEndElement

结束解析元素时调用的函数。

当解析器遇到元素的结束标签时调用。该函数接受元素名称作为参数。

```js
didEndElement: fn()
```

---

## foundCharacters

解析器找到元素字符时调用的函数。

每当解析器找到当前元素的字符时，都会使用一个字符串调用此函数。对于单个元素，此函数可能被调用多次。

```js
foundCharacters: fn()
```

---

## parseErrorOccurred

解析器遇到错误时调用的函数。

当解析器遇到阻止其继续解析的致命错误时，解析器将调用此函数。当函数被调用时，解析停止。

```js
parseErrorOccurred: fn()
```

---

## string

要解析的 XML 字符串。

```js
string: string
```

---

## -new XMLParser

构造一个 XMLParser。

```js
new XMLParser(string: string)
```

构造一个事件驱动的 XML 解析器。它本身不做任何解析，因此在开始解析之前必须设置回调函数。

### Parameters

**string**
_string_
要解析的 XML 字符串。

---

## -parse

开始解析。

```js
parse(): bool
```

在调用此函数之前，你应确保解析器已正确配置，即必要的回调函数应已设置。

### Return value

_bool_
是否成功开始解析。

---
